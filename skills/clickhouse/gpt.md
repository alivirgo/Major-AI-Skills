---
title: "ClickHouse MergeTree pruning example"
description: "Check primary-key pruning with a disposable MergeTree fixture."
category: "DevOps / OLAP"
tags: ["clickhouse", "mergetree", "gpt-codex"]
---

# Verify pruning with a known result

Run this SQL on a disposable instance or with `clickhouse local` using a fresh storage path. The small index granularity is for this fixture.

~~~sql
CREATE TABLE skill_events
(
    tenant_id UInt32,
    event_time DateTime('UTC')
)
ENGINE = MergeTree
ORDER BY (tenant_id, event_time)
SETTINGS index_granularity = 1024;

INSERT INTO skill_events
SELECT number % 16, toDateTime('2026-12-01 00:00:00', 'UTC') + toUInt32(number)
FROM numbers(65536);

EXPLAIN indexes = 1
SELECT count() FROM skill_events
WHERE tenant_id = 4 AND event_time >= toDateTime('2026-12-01 00:00:00', 'UTC');

SELECT count() FROM skill_events
WHERE tenant_id = 4 AND event_time >= toDateTime('2026-12-01 00:00:00', 'UTC');
~~~

Expect `4096` rows. Read the plan's selected granules and compare with an unfiltered scan before applying the pattern to a larger table. For a production comparison, check query-log rows and bytes on the same data and under comparable cache and load conditions. [ClickHouse EXPLAIN](https://clickhouse.com/docs/sql-reference/statements/explain)
