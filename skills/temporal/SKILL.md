---
name: temporal
description: "Design deterministic Temporal workflows, handle Activity retries and compensation, replay histories, and diagnose worker delays."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-09-13"
tags: ["temporal", "workflow", "activities", "determinism", "sagas", "worker-versioning", "replay", "visibility", "backpressure"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Temporal workflows

Choose Temporal when a process needs to survive a worker restart, wait for a person, or recover across several external systems. A single database transaction is usually enough for a change confined to one database.

The examples use the TypeScript SDK 1.28.0. Record the server version separately for self-hosted installations (1.33.0 is the release used for reference). For Temporal Cloud, check the namespace, endpoint, and configured API key or mTLS identity. [Server releases](https://github.com/temporalio/temporal/releases) · [TypeScript SDK](https://typescript.temporal.io/)

## Design for the lost reply

Suppose an inventory service reserves two units and the worker dies before reporting success. Temporal can retry the Activity. That second call must recover the first reservation.

- Pick a stable business key for each operation. For order 42, line 7, reservation 1, use `42/7/reserve/1` across attempts. Give the release its own key and refer to that same reservation. A subsequent intentional reservation gets a new sequence number.
- Have the receiving service atomically associate that key with the operation and its result. Reject a replay with different quantities. A worker-local set disappears on restart.
- Register the recovery action before the uncertain call. A release should tolerate an absent reservation and deal with an in-flight reserve arriving late. If the downstream API cannot prevent that race, reconcile by key and flag unresolved reservations for review.
- Compensate dependent steps in reverse order. Keep failed cleanup visible with its operation key and the original failure. If cancellation should still release a reservation, use a bounded cleanup Activity in a non-cancellable scope. Termination can bypass workflow cleanup entirely.

## Put each decision in the right place

Workflow code reconstructs its state from history. Use SDK timers, signals for incoming events, and queries for read-only progress. Keep network and database work in Activities. Set an attempt timeout, a total retry budget, and a heartbeat timeout for long tasks that record progress. Classify permanent input errors separately from transient service faults.

For long-lived loops, carry the necessary state and outstanding requests across Continue-As-New. Finish active handlers before crossing the run boundary. Test new code against saved histories before changing command order on running executions. [Safe deployments](https://docs.temporal.io/develop/safe-deployments)

Use the [worker example](gpt.md) to test a reservation call and the [history guide](gemini.md) to investigate delays or failures.
