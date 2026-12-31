---
name: incident-runbooks
description: "Write on-call runbooks with symptoms, severity, diagnostics, mitigation steps, escalation paths, and incident references."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["runbooks", "oncall", "incidents", "sre", "operations", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Write a runbook someone can use during a page

Start with the alert rule, service owner, paging policy and one recent example. Use the exact alert name as the title. Put the affected user action, environment, dashboard and escalation route on the first screen. Link to the live rotation. Keep missing links or untested commands visibly marked in a draft until an operator verifies them.

For a live incident, surface the next safe check first. Keep observed impact separate from hypotheses. Use the team's severity policy and identify who is coordinating, making changes and sending updates. [Google SRE incident response](https://sre.google/workbook/incident-response/)

## Worked example — checkout errors after a rollout

This example assumes a Prometheus counter named `http_requests_total` with `service`, `region` and `code` labels. Adapt the metric and window to the alert. Start with the last 30 minutes and mark the rollout time in UTC.

```promql
sum by (region) (
  rate(http_requests_total{service="checkout",code=~"5.."}[5m])
)
/
sum by (region) (
  rate(http_requests_total{service="checkout"}[5m])
)
```

Read the result as a fraction. A value of 0.02 means 2% of requests. Plot the denominator separately. Missing error series, a scrape failure and a region with no traffic can all leave an empty panel.

| What the responder sees | What to do next |
| --- | --- |
| One region regressed just after deploy | Compare old and new versions in that region with similar traffic. Check if a rollout is still in progress. |
| Both versions fail across regions | Follow one redacted trace to the first failing dependency. Compare its error rate and latency before contacting its on-call. |
| Requests fall to zero | Check edge traffic, routing and scrape health. A silent dashboard cannot establish recovery. |
| HTTP success returns but orders are missing | Check completed orders and queue age. Escalate possible data loss under the service policy. Avoid replaying writes until their outcomes are known. |

## Specify the action and the way back

For a suspected bad release, identify the last healthy revision and verify it can read the current schema. Name the operator authorized to pause or roll back the rollout. Include the team's tested procedure, the smallest scope it supports, and the before-state needed to undo it. Require explicit approval for destructive or customer-facing steps. Record the action time and watch the affected cohort before changing another variable.

Define a stopping condition. For example, if errors worsen or the previous build cannot read newly written records, stop the rollback and escalate to the service owner. For recovery, require normal traffic, errors below the alert threshold for the configured recovery window, and a successful end-to-end check. Record unresolved backlogs separately.

## Leave a concise handoff

Use UTC and include the time of the next update. A sample internal handoff might read:

> 14:08 UTC. Checkout errors reached 2% in the west region. The rollout paused at 14:04. Errors fell to 0.4% with steady traffic. Order completion is still below baseline. The checkout on-call is checking queue age. Next update at 14:15 UTC.

Before linking the page to an alert, have someone outside the original incident follow it in a drill. Test the dashboard links under their role. Give them a no-data case and a failed mitigation. Fix any step where they have to guess a target, threshold, owner or recovery action.
