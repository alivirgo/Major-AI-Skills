---
title: "Temporal execution history"
description: "Trace Temporal retries, queue delays and replay failures from execution history."
category: "Development / Orchestration"
tags: ["temporal", "nondeterminism", "gemini"]
---

# Read a Temporal execution history

Start with namespace, Workflow ID, Run ID, task queue and worker build. Identify the last completed event and inspect pending Activities. Some intermediate retries appear in pending state before the final outcome reaches history.

| Observation | Evidence to collect |
| --- | --- |
| Scheduled work sits idle | Check pollers for that exact namespace, task queue, task type and deployment version. Compare schedule-to-start latency with worker slot use. |
| Activity started but the Workflow is waiting | Inspect attempt count, last failure, heartbeat details and timeouts. Look up the operation key in the receiving service before replaying a side effect. |
| Workflow Tasks repeatedly fail after deployment | Compare the first mismatched command with a replay of the same history. Preserve a compatible worker or use a patch marker while migrating. |
| Search and the execution disagree | Describe the exact run and check its history. Visibility can lag. On a restored cluster, verify persistence and the visibility store independently. |

For an incident report, include the event IDs bracketing the delay and which external effects are confirmed. Redact payloads before sharing histories. [Execution failures](https://docs.temporal.io/troubleshooting/execution-failures)
