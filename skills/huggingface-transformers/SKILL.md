---
name: huggingface-transformers
description: "Load and evaluate Hugging Face Transformers models, verify tokenizer and chat-template behavior, and debug inference, generation, and memory issues."
category: scientific
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["huggingface", "transformers", "tokenizer", "chat-template", "trainer", "safetensors", "pipeline"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Hugging Face Transformers

Use **Transformers 5.27.1** as the current reference. Record the package and backend versions, model revision, tokenizer or processor revision, precision, and resolved device placement. Start with the model card and confirm the task and architecture before picking a pipeline or Auto class. [Release notes](https://github.com/huggingface/transformers/releases/tag/v5.27.1)

- For text chat, inspect the tokenizer's chat template with a short known conversation and verify where the assistant response begins. If you render the template to text before tokenizing, disable added special tokens on the second pass when the template already supplies them.
- Use the matching processor for multimodal models. Check input sizes, modality order, and expected keys before blaming generation. For decoder-only models, strip the input token prefix when a caller needs only newly generated text.
- Set output limits with `max_new_tokens`. To compare two configurations, keep the rendered prompt, sampling settings, stopping conditions, and model revision fixed. Inspect actual token IDs when a stop token or prompt marker is wrong.
- Choose precision and quantization for the installed backend and hardware. Separate weight residency from sequence- and batch-dependent KV memory. Check offload placement before moving a model again after `device_map` dispatch.
- Test Transformers major-version upgrades on a small fixture before migrating training or serving. Compare effective tokenizer output, generation settings, and the model's device and dtype. Enable remote model code only after reviewing the pinned source when the checkpoint requires it.

[Chat templating](https://huggingface.co/docs/transformers/chat_templating) · [Tokenizer smoke test](gpt.md)
