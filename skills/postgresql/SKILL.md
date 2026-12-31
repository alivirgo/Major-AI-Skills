---
name: postgresql
description: "Read PostgreSQL query plans, design indexes, stage schema changes, diagnose locks and pooling issues, and verify restored data."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["postgresql", "sql", "indexes", "migrations", "pgbouncer", "vacuum", "backup", "connection-pooling", "explain"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# PostgreSQL

Check `SHOW server_version` on the connection that runs the workload. Record the database, schema search path, role, replica status and pool mode. The examples target PostgreSQL 19.0 and use syntax available on earlier supported releases. [Supported versions](https://www.postgresql.org/support/versioning/)

## Work from the query

Get the SQL, representative parameters, expected rows, latency distribution and table size. For a slow query, compare the application wait with execution time on the server. A connection pool queue or blocking transaction can dominate end-to-end latency even when the plan looks fine.

Use plain `EXPLAIN` first. `EXPLAIN ANALYZE` executes the statement, including triggers and functions. Use a disposable copy for writes or queries with side effects. A transaction rollback cannot retract external calls or sequence increments. [EXPLAIN](https://www.postgresql.org/docs/19/using-explain.html)

### Try a latest-orders query

Run these blocks in one scratch session. The temporary table disappears when the session closes. Each tenant has 1,000 orders. Two orders per tenant share each timestamp, so the order ID breaks ties.

```sql
CREATE TEMP TABLE order_demo (
  id bigint PRIMARY KEY,
  tenant_id integer NOT NULL,
  created_at timestamptz NOT NULL
);
INSERT INTO order_demo
SELECT n, n % 100, timestamptz '2026-01-01 00:00:00+00'
                    + (n / 200) * interval '1 minute'
FROM generate_series(1, 100000) AS s(n);
ANALYZE order_demo;
```

Run this query before and after creating the index below. Remove the EXPLAIN line to inspect the rows. For tenant 7 the first two IDs should be 99907 and 99807.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at FROM order_demo
WHERE tenant_id = 7
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

```sql
CREATE INDEX demo_recent ON order_demo (tenant_id, created_at DESC, id DESC);
```

The leading equality key narrows the range and the next two keys supply the sort order. Look for the sort disappearing and fewer rows visited under Limit. Compare rows and buffers under similar cache conditions. A small table may still favor a sequential scan.

## Move from a demo to a live change

Use [the migration guide](gpt.md) to check index readiness and stage schema evolution. For timeouts or rising latency, [trace blockers and read the plan](gemini.md) before changing server-wide settings.

- Budget pooled server connections across replicas and application instances. Reserve capacity for maintenance. Confirm the actual PgBouncer mode with the operator or its admin console. For transaction pooling, use transaction-local settings and avoid depending on session state across checkouts.
- For self-managed connections, verify the host and certificate chain with the proper CA and restrict roles to the required schemas. Keep credentials out of command history and plan captures.
- For recovery, identify the required restore point and acceptable downtime. Test logical backups in a fresh database with compatible roles and extensions. For point-in-time recovery, verify the base backup and WAL chain together. Record elapsed restore time, representative counts, constraints and an application read. [Backup and restore](https://www.postgresql.org/docs/19/backup.html)
