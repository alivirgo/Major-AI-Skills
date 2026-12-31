---
name: notion
description: "Query Notion data sources and edit pages and blocks through a versioned integration."
category: knowledge
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["notion", "notion-api", "databases", "blocks", "integrations", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Notion

Use Notion-Version 2026-03-11 for new API integrations. Pin the header and SDK separately. [Versioning](https://developers.notion.com/reference/versioning)

## Resolve the database and source
Retrieve the database container, choose the intended entry in data_sources, then query that ID with POST /v1/data_sources/{id}/query. A database can contain more than one source. Match the expected schema before writing. Page properties belong to the data source, while content lives in the page's blocks. A 404 can mean the parent was never shared with the integration.

## Read and update
Follow next_cursor until has_more is false. Preserve any filter or sort across requests. Read a page before changing it and send only the relevant properties. Use the right serializer for title, select, relation, or other property types. Walk nested block children explicitly. Reuse an existing user-approved external key to detect a replay. If page creation times out, look up that key before trying again. Honor Retry-After on 429 responses.

## Check the result
Exercise a database with two sources and a view filter. Query the selected source, edit one known page, then re-read its properties and children. Confirm the other source and the page's unrelated fields are intact. [Data source query](https://developers.notion.com/reference/query-a-data-source)
