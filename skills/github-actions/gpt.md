---
title: "GitHub Actions deployment checks"
description: "Check reusable workflow inputs, OIDC permissions and deployment concurrency."
category: "CI/CD Automation"
tags: ["github-actions", "gpt-codex", "oidc", "reusable-workflows", "ci"]
---

# Trace a reusable deployment

Start from the caller's `jobs.<job>.uses`. Resolve its ref and open the called workflow at that revision. Check that it declares `on.workflow_call` and that inputs have matching types. Pass just the secrets named by that contract. A nested call needs its own secret mapping.

If the callee exchanges an OIDC token, permit the exchange at the caller and the job that performs it. A callee cannot elevate permissions it received. Compare the provider's audience, subject and workflow restrictions with the actual job context. An environment can change the subject used for a branch build.

Use a dedicated deployment concurrency group per environment. Decide how to handle a newer release when the previous one has already changed external state. An interrupted migration needs a recovery path.

Test a pull request, a trusted branch build and a staging deployment. Record the checked-out SHA and artifact digest for each. Confirm only the intended job can reach the staging provider. [Reusable workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
