---
title: "vLLM serving and smoke checks"
description: "Launch a local vLLM 0.36.0 server, check health and model routing, and exercise chat generation before benchmarking."
category: "LLM Serving & Throughput"
tags: ["vllm", "openai-api", "gpu", "kv-cache", "benchmarking"]
---

# vLLM serving and smoke checks

## Start a local chat server

Run on a supported host with vLLM 0.36.0 installed. This example uses a small instruct checkpoint and one device. It leaves the CUDA or ROCm KV cache on its default sizing path.

```sh
vllm serve Qwen/Qwen2.5-0.5B-Instruct \
  --host 127.0.0.1 --port 8000 \
  --served-model-name local-chat --max-model-len 4096
```

For a repeatable deployment, set `--revision` to the model commit you validated and pin a separate tokenizer revision if using a different tokenizer. See the [0.36.0 serve flags](https://docs.vllm.ai/en/v0.36.0/cli/serve/).

## Check that the server can generate

Save the example as `smoke_chat.py` and run `python smoke_chat.py`. Set `VLLM_MODEL` for another alias or `VLLM_BASE_URL` for another server origin, without a trailing `/v1`. If the server uses API-key auth, supply `VLLM_API_KEY` through the environment. Use HTTPS for a remote authenticated endpoint.

```python
import http.client
import json
import os
from urllib.parse import urlsplit


def call(connection, path, key="", payload=None):
    headers = {"Authorization": f"Bearer {key}"} if key else {}
    if payload is None:
        connection.request("GET", path, headers=headers)
    else:
        headers["Content-Type"] = "application/json"
        connection.request("POST", path, json.dumps(payload), headers)

    response = connection.getresponse()
    if response.status != 200:
        raise SystemExit(f"{path} returned HTTP {response.status}")
    return response.read()


def main():
    origin = urlsplit(os.getenv("VLLM_BASE_URL", "http://127.0.0.1:8000"))
    if (origin.scheme not in ("http", "https") or not origin.hostname
            or origin.path not in ("", "/") or origin.query or origin.fragment
            or origin.username is not None):
        raise SystemExit("VLLM_BASE_URL must be a server origin such as http://127.0.0.1:8000")

    model = os.getenv("VLLM_MODEL", "local-chat")
    key = os.getenv("VLLM_API_KEY", "")
    connection_type = (
        http.client.HTTPSConnection if origin.scheme == "https" else http.client.HTTPConnection
    )
    connection = connection_type(origin.hostname, origin.port, timeout=30)
    try:
        call(connection, "/health")
        models = json.loads(call(connection, "/v1/models", key))
        if model not in {entry["id"] for entry in models["data"]}:
            raise SystemExit(f"Expected model {model!r} is not listed by /v1/models")

        reply = json.loads(call(connection, "/v1/chat/completions", key, {
            "model": model,
            "messages": [{"role": "user", "content": "In one sentence, what is rain?"}],
            "temperature": 0,
            "max_tokens": 32,
        }))
        content = reply["choices"][0]["message"]["content"]
        if not isinstance(content, str) or not content.strip():
            raise SystemExit("Chat response had no text content")
    except (OSError, http.client.HTTPException, ValueError, KeyError, IndexError, TypeError) as error:
        raise SystemExit(f"vLLM smoke check failed ({type(error).__name__})") from None
    finally:
        connection.close()

    print(f"Health, model alias, and chat generation verified for {model}")


if __name__ == "__main__":
    main()
```

This check is for plain-text chat. Use the corresponding embedding, multimodal, or streaming request if that is what the client actually needs. Keep the generation probe out of high-frequency health polling.

## Measure a baseline

Use this synthetic benchmark to check the local setup. Use the actual checkpoint for tokenization and its advertised alias for requests. For a capacity decision, repeat with representative prompt lengths, output lengths, and arrival rates on a staging server.

```sh
vllm bench serve --backend openai-chat --endpoint /v1/chat/completions \
  --base-url http://127.0.0.1:8000 --model Qwen/Qwen2.5-0.5B-Instruct \
  --served-model-name local-chat --dataset-name random \
  --random-input-len 256 --random-output-len 64 --num-prompts 40 \
  --request-rate 2 --max-concurrency 8
```

Compare the achieved request rate and failed requests together with tail latency. Warm both configurations in the same way and note whether traffic shares prefixes. [Benchmark CLI](https://docs.vllm.ai/en/v0.36.0/cli/bench/serve/)

## Read the result

The probe expects an ordinary text reply. For a reasoning model, inspect the finish reason and token budget before treating empty content as a server failure. For a tool-calling workload, use a harmless test tool and verify its name and parsed arguments in the returned tool calls. Keep tool execution disabled during this check.
