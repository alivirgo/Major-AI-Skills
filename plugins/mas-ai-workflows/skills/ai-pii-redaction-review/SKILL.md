---
name: ai-pii-redaction-review
description: "Review prompts, retrieval results, tool calls, logs and attachments for personal data. Minimize each payload, preserve necessary relationships and check the final export."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-09-11"
tags: ["ai-workflows", "privacy", "pii", "redaction", "gdpr", "hipaa", "dlp", "pseudonymization"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Redact an AI payload before sharing it

Start with the question the recipient needs to answer. A support engineer investigating duplicate notifications may need to know that two events reached the same mailbox. They rarely need the mailbox address. A model classifying an error may need only the event type and error code.

Identify the intended destination and the data classes it may receive. Work on a local copy within the approved environment. If a field's purpose or permission is unclear, leave it out of the candidate export and flag the decision. Keep the original available to its authorized owner.

## Trace one record to its destinations

| Where to look | What to check |
| --- | --- |
| Prompt assembly | System examples, quoted history, user text, retrieval chunks and citation URLs |
| Tool calls | Arguments, returned records, nested JSON, error bodies and retry queues |
| Debugging and evaluation | Trace attributes, exception text, recorded requests, eval snapshots and cached responses |
| Attachments | Captions, filenames, hidden text, thumbnails, image metadata and visible identifiers |

Start with an allowlist of necessary fields. Drop credentials, signed URLs and unrelated fields before processing free text. If a credential appears in an artifact already shared, tell its owner which location needs remediation without repeating the value. Keep trace capture off the raw path when testing the redactor.

## Preserve the relationship the task needs

For the duplicate-notification example, replace repeated recipients with the same case-local token and distinct recipients with different tokens. Preserve event order. Use elapsed time if exact dates are unnecessary. Check whether location, role, age or a rare event still single someone out in combination.

Use the [structured fixture](gpt.md) for a narrow schema. For free text, combine local detection with a review in the relevant language. Check whether any configured recognizer sends input elsewhere. Record detector version, language model and rules when comparing results. [Presidio analyzer and limitations](https://microsoft.github.io/presidio/)

## Inspect the actual outgoing artifact

Serialize and reopen the export. Check for known synthetic markers in raw and decoded fields, including URL escapes and nested JSON. Review any [rendered attachments](gemini.md). If the export format cannot be inspected, identify that gap and withhold the affected item. Keep any necessary mapping in the original trust boundary and scope it to one case. Never substitute raw identities into untrusted generated text automatically.

Return the minimized artifact, the categories removed, the checks performed and any unresolved risks. For example, “Three delivery events retained. Two recipient tokens. Headers and free text removed. The attached screenshot is excluded pending review.”
