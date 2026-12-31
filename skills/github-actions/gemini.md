---
title: "GitHub Actions failure triage"
description: "Find the first failed GitHub Actions step and distinguish trigger, runner and permission problems."
category: "CI/CD Automation"
tags: ["github-actions", "gemini", "ci-diagnostics", "oidc", "logs"]
---

# Find the first broken boundary

Use `gh run view RUN_ID --log-failed` with the numeric run ID. Inspect the failed attempt when a rerun has changed the outcome. Capture the event, ref, SHA and first error with sensitive values removed.

| Observation | Next check |
| --- | --- |
| Required check stays pending | Compare event filters and path filters with branch protection. For a merge queue, check the merge_group trigger. |
| Job never starts | Inspect needs, job conditions, runner labels and environment approvals. |
| Checkout works but install fails | Compare Node and npm versions, lockfile location, working directory and private package access. |
| OIDC token request fails | Inspect effective job permissions and the caller chain. |
| Token is issued but provider rejects it | Compare audience, environment, repository and workflow identity with the provider's configuration. |
| Tests pass but published files differ | Check the tag SHA, build directory, packaging allowlist and exact artifact downloaded by the publish job. |

A successful rerun alone leaves the cause open. Save the smallest log excerpt or configuration diff that explains the change.
