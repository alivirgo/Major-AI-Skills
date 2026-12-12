---
name: vllm
description: "Deploy and tune vLLM OpenAI-compatible servers. Verify model aliases and chat requests, size the KV cache, and diagnose latency, preemption, or worker startup failures."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-09-13"
tags: ["vllm", "llm-inference", "paged-attention", "continuous-batching", "tensor-parallel", "openai-api", "kv-cache"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# vLLM

Use **vLLM 0.35.0** as the current reference. Pin the deployment image or wheel and the model revision. Record the accelerator, driver, model and tokenizer, chat template, and quantization alongside the server settings. Use the supported Linux environment for the chosen backend. On Windows, check GPU visibility from inside WSL before treating the host's GPU listing as proof that the server can use it. [Release notes](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) · [GPU installation](https://docs.vllm.ai/en/v0.35.0/getting_started/installation/gpu/)

## Start with the model and its request contract

- Serve a known instruct checkpoint for text chat. Confirm its tokenizer has a compatible chat template. When migrating endpoints, compare the template and generation defaults as well as the model weights.
- Pick a stable `--served-model-name` for clients. Check `/health`, find the exact alias in `/v1/models`, then send a small request to the endpoint the application uses. A listing confirms that routing can resolve the alias. A successful generation also exercises the request, tokenizer, and engine.
- Keep the service on a private interface or behind the deployment's authenticated ingress. vLLM's built-in API key covers selected routes. Apply ingress access controls to the service and keep metrics and operational endpoints private. Use the Hub token for gated model downloads and a separate API credential for callers. [API reference](https://docs.vllm.ai/en/v0.35.0/serving/online_serving/openai_compatible_server/) · [API key coverage](https://docs.vllm.ai/en/v0.35.0/usage/security/)

## Size for the workload

On CUDA and ROCm, the default extensible KV cache measures free memory after warmup and graph capture. Start with `--gpu-memory-utilization` unset on a dedicated GPU. Set a cap when you need headroom for processes or buffers that can allocate later, or for the CPU and OS on unified-memory hardware. Other backends and estimate-based fallback modes have different sizing behavior. Check the startup log before reusing a cap from an older deployment. [0.35.0 optimization guide](https://docs.vllm.ai/en/v0.35.0/configuration/optimization/)

- Set `--max-model-len` for the supported total sequence length, including the prompt and generated tokens. This bounds admitted lengths. Estimate the capacity of the shared KV cache from the startup log and a realistic mix of simultaneous requests.
- Choose tensor parallelism when the weights or workload need more than one device. Confirm device visibility and interconnect behavior in the worker's environment. For containers, size shared memory according to the isolation model and deployment guide. Test with one device first when the model fits.
- Compare a representative load at the same request rate, prompt and output lengths, and prefix-cache reuse. Record tail time to first token, inter-token latency, and achieved throughput. Change one scheduler parameter at a time. Broad increases in admission or token budgets can improve one of these metrics while degrading another.

See [serving and smoke checks](gpt.md) for a launch command, an HTTP probe, and a benchmark. Use [diagnostics](gemini.md) to distinguish memory, scheduling, and request failures.
