---
title: "Transformers inference diagnostics"
description: "Diagnose prompt, tokenizer, generation, and device-placement failures."
category: "Hub Models & Fine-Tuning"
tags: ["transformers", "gemini", "chat-template", "oom", "hub", "trainer"]
---

# Compare one known request

- **The model echoes the prompt.** Check whether the caller decoded the whole decoder-only output, including the original input IDs.
- **Role markers show up as text.** Compare the rendered template, tokenizer revision, and special tokens. Check whether a second tokenization pass added another beginning-of-sequence token.
- **Outputs end abruptly.** Record the prompt token count, configured context, output token budget, and last generated IDs. Verify stop conditions with the same generation settings.
- **Memory spikes with longer prompts.** Compare weight load with prefill and decode memory at the same batch size. Check generated length and cache dtype before changing the model.
- **The first item works but a batch differs.** Inspect padding side and attention masks and compare single-item and batched results under the same deterministic settings.
