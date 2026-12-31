---
title: "Temporal worker tests"
description: "Exercise a TypeScript reservation workflow and replay saved histories."
category: "Development / Orchestration"
tags: ["temporal", "typescript", "replay", "gpt-codex"]
---

# Reservation workflow in TypeScript

Save this as `workflows.ts`. The interface describes the Activity the worker must register under `reserve`. Pass a stable reservation key from the caller. A retry receives the same arguments.

```typescript
import { proxyActivities } from "@temporalio/workflow";

type Reservation = { key: string; sku: string; quantity: number };
interface Inventory {
  reserve(input: Reservation): Promise<string>;
}

const { reserve } = proxyActivities<Inventory>({
  startToCloseTimeout: "10 seconds",
  scheduleToCloseTimeout: "1 minute",
  retry: { maximumAttempts: 4 },
});

export async function reserveLine(line: Reservation): Promise<string> {
  return reserve(line);
}
```

Register the workflow module and a test implementation of `reserve` on the same task queue. Have the test Activity insert a reservation into a keyed store and throw a retryable error immediately after its first insert. On retry, return the stored ID. Assert two attempts, one row, and the original ID as the Workflow result. Also try two distinct lines in one order to catch an overly broad key.

For a replay test in a CommonJS test project, load an exported history with the SDK worker. The module must export the workflow type recorded in that history.

```typescript
import { Worker } from "@temporalio/worker";
import { readFile } from "node:fs/promises";

export async function replay(path: string) {
  const history = JSON.parse(await readFile(path, "utf8"));
  await Worker.runReplayHistory(
    { workflowsPath: require.resolve("./workflows") },
    history,
  );
}
```

Replay checks compatibility with past commands. Exercise the Activity retry separately because replay reads recorded outcomes. [Worker API](https://typescript.temporal.io/api/classes/worker.Worker)
