---
name: elasticsearch
description: "Design Elasticsearch mappings and search queries, troubleshoot indexing and shards, and migrate versioned indices through aliases."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["elasticsearch", "opensearch", "search", "ilm", "reindex", "bulk", "mappings", "security", "backpressure"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Elasticsearch

Use **Elasticsearch 9.6.0** as the current reference. Record the deployment type and the version returned by `GET /` before choosing features or settings. Elastic Cloud Serverless and versioned clusters have different operational controls. [9.6 release notes](https://www.elastic.co/docs/release-notes/elasticsearch#elasticsearch-960)

- Design mappings from the fields used in queries and aggregations. Use `text` for analyzed search, `keyword` for exact matching and aggregations, and explicit types for dates and numbers. Inspect the target's effective mappings and template priority before changing ingest. For a type change, create a new index with the desired mapping and reindex into it.
- For an index migration, create the destination and its mappings first. Reindex copies documents from the source and can miss subsequent writes. Pause writes, dual-write with reconciliation, or replay a change log before switching aliases. Check counts, failure entries, representative queries, and writes through the new alias. Coordinate replay before routing writes back after a cutover.
- For bulk indexing, send NDJSON with a terminal newline. Inspect item statuses even on HTTP 200. Retry transient failures at item scope with stable IDs when the operation permits replay. Keep permanent mapping or version conflicts visible.
- When the symptom is read-after-write timing, check refresh behavior and the alias the reader actually uses. Use `refresh=wait_for` for a bounded test that needs visibility immediately after ingest.

[Reindex API](https://www.elastic.co/docs/api/elasticsearch/operation/operation-reindex) · [Disposable mapping and search example](gpt.md)
