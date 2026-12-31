---
title: "Find where a PostgreSQL request waits"
description: "Read PostgreSQL plans, identify blocking sessions and distinguish pool waits from server waits."
category: "DevOps / Databases"
tags: ["postgresql", "explain-analyze", "locks", "migrations", "gemini", "diagnostics"]
---

# Find where a PostgreSQL request waits

Run this with a monitoring role on the affected server. It omits query bodies, which can contain sensitive values.

```sql
SELECT a.pid, a.application_name, a.state, a.wait_event_type, a.wait_event,
       now() - a.xact_start AS transaction_age,
       pg_blocking_pids(a.pid) AS blockers
FROM pg_stat_activity AS a
WHERE a.datname = current_database()
  AND a.pid <> pg_backend_pid()
  AND (a.wait_event_type = 'Lock' OR a.state LIKE 'idle in transaction%')
ORDER BY a.xact_start NULLS LAST;
```

Follow blocker PIDs to the owning application and transaction. An idle transaction is a lead, not proof that it blocks the affected request. Compare samples from fresh transactions. Escalate with the blocker chain, transaction age and deploy timeline before considering cancellation.

For a query that actually runs, walk upward from the scans. Locate the first large difference between estimated and actual rows. Multiply actual rows by loops to understand repeated work. Avoid summing inclusive node times. Check rows removed by filters, temporary I/O and sort method. For an index-only scan, inspect heap fetches before assuming it avoided table access.

If client latency rises while server execution stays flat, compare pool acquisition time and occupied connections. If reads slow after a large update, check statistics freshness and autovacuum progress before adding a second similar index. [Activity monitoring](https://www.postgresql.org/docs/19/monitoring-stats.html)
