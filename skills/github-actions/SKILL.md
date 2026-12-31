---
name: github-actions
description: "Build and debug GitHub Actions CI, reusable workflows and OIDC deployments with scoped permissions and reproducible dependencies."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["github-actions", "ci", "cd", "oidc", "reusable-workflows", "permissions", "supply-chain"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# GitHub Actions

Read the workflow, the event payload fields it uses, the lockfile and the first failed step. Identify which commit the checkout actually tests. A pull request normally checks out a proposed merge. A release should build the tagged commit. Keep required check names stable when changing job names or matrices.

## A small Node CI workflow

Save as `.github/workflows/test.yml` for a project with a root npm lockfile and a test script. Match Node and the push branch to the project. The action pins use the v7 lines of [checkout](https://github.com/actions/checkout/releases) and [setup-node](https://github.com/actions/setup-node/releases).

```yaml
name: Node tests
on:
  pull_request:
  push:
    branches: [master]

permissions:
  contents: read

concurrency:
  group: tests-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1
        with:
          persist-credentials: false
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce
        with:
          node-version: 24
          cache: npm
          cache-dependency-path: package-lock.json
      - run: npm ci
      - run: npm test
```

The npm cache holds downloaded packages. Run `npm ci` even on a hit. For an independent subproject, change both the cache dependency path and the run steps' working directory. For npm workspaces with one root lockfile, install at the root and select the workspace for testing.

## Keep release credentials out of pull requests

Run contributed code under `pull_request` on an isolated runner. Keep privileged metadata workflows away from PR code, scripts and artifacts. Pass user-controlled titles and branch names through environment variables and quote them in the shell. Set explicit job permissions. Grant `id-token: write` only to the job exchanging a token, then restrict the provider's trust to the repository and intended ref or environment.

Use [deployment checks](gpt.md) when adding a reusable release job. See [failure triage](gemini.md) for skipped jobs, cache misses and failed logins. [GitHub hardening guide](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)
