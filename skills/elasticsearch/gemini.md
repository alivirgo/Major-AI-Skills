---
title: "Elasticsearch diagnostics"
description: "Identify mapping, visibility, and allocation problems from Elasticsearch responses."
category: "DevOps / Search"
tags: ["elasticsearch", "cluster-health", "gemini"]
---

# Diagnose the failing stage

- **Empty search result.** Resolve the index or alias, verify refresh, and compare the field's mapping with the query. Check analyzers on text fields and exact casing on keyword fields.
- **HTTP 200 from bulk with missing documents.** Inspect the per-item errors and pipeline routing. Group failures by type and retain the affected document IDs.
- **Yellow or red health.** Check whether primaries or replicas are unassigned. Use allocation explain for an affected shard and address the indicated filter, disk watermark, or node constraint.
- **Slow searches.** Compare query shape, shard fan-out, data volume, and cache state at the same load. Use profiling for one representative request when the query itself needs investigation.
- **Migration count matches but results differ.** Compare field mappings and analyze representative terms. Verify late writes and query by stable IDs before closing the migration.
