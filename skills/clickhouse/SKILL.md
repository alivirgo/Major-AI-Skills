---
name: clickhouse
description: "Design and troubleshoot ClickHouse MergeTree tables, batching, pruning, mutations, and replication using query plans and system tables."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["clickhouse", "olap", "mergetree", "partitions", "projections", "kafka-engine", "backpressure", "backup"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# ClickHouse

Use **ClickHouse 26.11.15.10** as the current stable reference. Check `SELECT version()` on the deployment. Cloud, self-managed stable, and LTS versions can differ. [Current packages](https://packages.clickhouse.com/) · [26.11 release](https://clickhouse.com/blog/clickhouse-release-26-11)

- Choose `ORDER BY` from recurring filters and read patterns. Use partitions for retention and operations that drop or move whole data ranges. High-cardinality partition keys can produce too many parts.
- Insert rows in batches. If using asynchronous inserts, keep `wait_for_async_insert=1` when the producer needs flush errors or confirmation that data has been written. Track active parts by partition before changing merge limits.
- Use `EXPLAIN indexes = 1` and query-log read rows and bytes to check pruning on representative data. Add a projection or skip index only after identifying the read pattern the primary layout cannot serve efficiently. Measure the insert and storage costs too.
- Check mutation completion in `system.mutations` and replica work in `system.replication_queue`. In a replicated deployment, inspect the relevant replicas. A queued change or an acknowledged request can still have work pending.
- For a replacement-style engine, state which rows the sorting key identifies as versions of the same logical record and where the read path resolves duplicates. Background merges happen asynchronously. Use targeted `FINAL` when the query needs immediate merged semantics and measure its cost.

[MergeTree probe](gpt.md) · [Operational diagnostics](gemini.md)
