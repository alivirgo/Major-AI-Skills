---
title: "Transformers tokenizer preflight"
description: "Verify a local chat template before allocating model weights."
category: "Hub Models & Fine-Tuning"
tags: ["transformers", "huggingface", "trainer", "chat-template", "gpt-codex", "safetensors"]
---

# Check a chat template before generation

Use a local snapshot containing the tokenizer files from the instruct checkpoint the deployment will use. Install Transformers 5.27.1 and Jinja2 in the same environment. The check runs without model weights or a GPU.

~~~python
import argparse

from transformers import AutoTokenizer

parser = argparse.ArgumentParser()
parser.add_argument("snapshot")
args = parser.parse_args()
tokenizer = AutoTokenizer.from_pretrained(
    args.snapshot, local_files_only=True, trust_remote_code=False
)

messages = [{"role": "user", "content": "Summarize the fixture in one sentence."}]
rendered = tokenizer.apply_chat_template(
    messages, tokenize=False, add_generation_prompt=True
)
token_ids = tokenizer.apply_chat_template(
    messages, tokenize=True, add_generation_prompt=True, return_dict=True
)["input_ids"]
assert token_ids == tokenizer(rendered, add_special_tokens=False)["input_ids"]
print(rendered)
print(f"Prompt tokens: {len(token_ids)}")
~~~

Compare the rendered suffix with the checkpoint's expected chat syntax. Some templates intentionally ignore `add_generation_prompt`. Use a synthetic prompt for inspection. Save the tokenizer snapshot revision alongside the output so the token count can be reproduced.
