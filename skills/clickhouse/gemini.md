---
title: "ClickHouse workload diagnostics"
description: "Find the relevant system tables for reads, inserts, mutations, and replicas."
category: "DevOps / OLAP"
tags: ["clickhouse", "query_log", "gemini"]
---

# Find the work behind the symptom

- **Too many parts.** Group active `system.parts` by table and partition. Compare ingestion frequency, batches, partition spread, and merge activity.
- **Query reads most of a table.** Inspect the predicates and sorting key, then check selected parts and granules in the plan. Compare with the same query on realistic data.
- **Update or delete appears delayed.** Check `system.mutations` completion and the latest failure reason on the involved replicas.
- **A replica is stale.** Read `system.replicas` and the queue's oldest items, retry counts, and exceptions before selecting a recovery step.
- **Row counts vary across reads.** Compare routing, replica lag, and replacement or collapsing semantics. Capture the exact query and which replica answered.
