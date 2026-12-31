---
name: hubspot
description: "Query and synchronize HubSpot CRM records, pipelines, and labeled associations."
category: enterprise
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["hubspot", "crm", "workflows", "marketing", "api", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# HubSpot

Use the stable 2026-09 API paths for new CRM work where the versioned reference lists them. Version placement varies by API family. Keep existing supported endpoints pinned until their replacements are tested. [Fall 2026 developer update](https://developers.hubspot.com/changelog/fall-2026-spotlight)

## Resolve the CRM schema
Confirm the account, object type, property internal names, and unique key. Resolve pipeline and stage IDs together. Fetch association labels and type IDs in the intended direction. A contact-to-company label ID need not work for company-to-contact.

## Sync with a repeatable key
Use a unique property for upserts where supported. Pass pagination cursors unchanged. Read by known ID after a write since CRM search can lag. Keep association updates separate from object updates so a retry can repair only the failed part. Respect rate limits and report individual failures in batch responses.

## Verify
Use a test account with two similar records and a labeled association. Upsert twice against the same key, then read back one record and the correct directed association. Confirm unrelated stage and owner fields stayed intact.
