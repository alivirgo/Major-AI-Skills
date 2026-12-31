---
title: "Ship a PostgreSQL schema change"
description: "Plan an online PostgreSQL schema change and check failed or incomplete index builds."
category: "DevOps / Databases"
tags: ["postgresql", "migrations", "pgbouncer", "create-index-concurrently", "gpt-codex", "ci-sql"]
---

# Ship a PostgreSQL schema change

For a new required field, deploy in stages compatible with both application versions. Add a nullable column, deploy writers that populate it, then backfill bounded batches by primary key. Make the backfill skip completed rows. Recheck for missing values after old writers retire. Add and validate a suitable CHECK constraint before making the column required. Measure locks on a copy of the real schema.

## Adding a large index

For an ordinary live table where writes must continue, schedule `CREATE INDEX CONCURRENTLY` outside a transaction block. Use a dedicated connection and check whether the migration framework wraps each file in a transaction. Allow space for the index and monitor write latency, long transactions and replica lag. For a partitioned table, plan each partition's build separately. [Concurrent index builds](https://www.postgresql.org/docs/19/sql-createindex.html)

Check this example target in the right schema before and after the build. Substitute the actual qualified index name.

```sql
SELECT i.indrelid::regclass AS parent_table,
       i.indisready, i.indisvalid, pg_get_indexdef(i.indexrelid) AS definition
FROM pg_index AS i
WHERE i.indexrelid = to_regclass('public.orders_recent');
```

No row means no index was found by that lookup. Compare the definition, including predicate and column order. Both flags should be true for a finished usable index. An invalid index can still add write overhead, and an invalid unique index can affect inserts. Check `pg_stat_progress_create_index` before treating it as abandoned. A same-name `IF NOT EXISTS` retry can conceal a failed build.

If the build failed, record the error, dependencies and uniqueness implications. Correct the cause and plan a reviewed rebuild or replacement. Preserve the compatible application path until verification succeeds. Test both the old and new query shapes before retiring the old index.
