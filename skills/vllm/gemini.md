---
title: "vLLM serving diagnostics"
description: "Distinguish GPU startup failures, KV-cache pressure, and API request problems using vLLM 0.36.0 logs and metrics."
category: "LLM Serving & Throughput"
tags: ["vllm", "oom", "nccl", "preemption", "ttft"]
---

# vLLM serving diagnostics

Get the first relevant worker error, the vLLM and accelerator versions, and the flags that affect memory or scheduling. For latency, compare logs and metrics over the same request window. A GPU memory snapshot by itself cannot tell whether the pressure came from weights, graph capture, or the KV cache.

| Signal | Next check |
| --- | --- |
| OOM before the model loads | Check weight residency, dtype or quantization support, actual devices assigned to the worker, and other processes' GPU allocations. A shorter request limit only helps if context or cache is the constraint. |
| OOM during warmup or graph capture | Compare peak memory during warmup with the worker log. Check capture shapes and scheduled batch sizes. Test eager mode on a staging replica to isolate graph memory and measure its performance cost. |
| Context-length error at startup | Read the supported and requested lengths and the reported KV capacity. Check whether the model limit or the available cache caused the rejection. |
| Preemptions rise and tail latency worsens | Compare the rate of `vllm:num_preemptions` with `vllm:kv_cache_usage_perc`, waiting requests, and the length mix. Try a lower admitted concurrency or context limit in staging when cache pressure is sustained. |
| Slow first token with steady decode | Compare queue time and prefill time. Check long prompts and arrival bursts before tuning `--max-num-batched-tokens`. Watch inter-token latency separately after the change. |
| Tensor-parallel startup stalls | Check rank logs, visible devices, shared memory, and transport from inside the worker. Compare single-device startup when the checkpoint fits. |
| Health is green but chat fails | Check HTTP status, the alias in `/v1/models`, the chat template, and the request's content format. A 401, a model lookup failure, and a context-too-long error require different fixes. |

Use redacted logs. Keep Hub and API tokens, private prompts, and authorization headers out of shared captures. [0.36.0 production metrics](https://docs.vllm.ai/en/v0.36.0/usage/metrics/) · [Troubleshooting](https://docs.vllm.ai/en/v0.36.0/usage/troubleshooting/)

## Isolate a regression

Replay one fixed redacted request through ingress and directly against the same replica from a trusted host. If only the proxied stream stalls, check response buffering and idle timeouts. If both stall, compare request arrival, queue time, and first-token time on that replica. Save the exact model revision and rendered token count with the timing sample.
