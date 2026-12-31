---
title: "A minimal export for duplicate notifications"
description: "Build and test a case-local, allowlisted notification export with synthetic data."
category: "AI Workflows / Privacy"
tags: ["pii", "redaction", "dlp", "gpt-codex"]
---

# A minimal export for duplicate notifications

Run the following with Python 3. It deliberately accepts one small schema. Each call builds a fresh map. The output contains only an ordinal, a known event type and a recipient token. Unknown fields disappear even if they contain nested values.

```python
import json

def summarize(events):
    recipients = {}
    result = []
    for index, event in enumerate(events, start=1):
        address = event.get("recipient")
        kind = event.get("kind")
        if not isinstance(address, str) or not address.strip():
            raise ValueError(f"missing recipient at row {index}")
        if kind not in ("queued", "sent", "failed"):
            raise ValueError(f"unexpected event at row {index}")
        token = recipients.setdefault(address, f"recipient-{len(recipients)+1}")
        result.append({"sequence": index, "kind": kind, "recipient": token})
    return result

fixture = [
    {"recipient": "a@example.invalid", "kind": "queued", "log": "CANARY"},
    {"recipient": "b@example.invalid", "kind": "sent"},
    {"recipient": "a@example.invalid", "kind": "sent", "meta": {"id": "CANARY"}},
]
wire = json.dumps(summarize(fixture))
assert "CANARY" not in wire and "example.invalid" not in wire
assert [r["recipient"] for r in json.loads(wire)] == [
    "recipient-1", "recipient-2", "recipient-1"
]
print(wire)
```

Exact string equality defines a recipient here. If the service uses a canonical mailbox ID, group by that approved field instead. Avoid collapsing addresses by stripping punctuation or aliases without knowing how the provider routes them.

Try an invalid event type containing a synthetic marker. The function should stop and the error should identify only the row. Check the application's exception logger separately because it may capture local variables.
