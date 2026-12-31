---
name: bruno
description: "Maintain Git-tracked Bruno API collections and run response assertions with the Bruno CLI."
category: cross-platform
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["bruno", "bru-markup", "api-testing", "bru-cli", "rest-api", "graphql", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Bruno

Use Bruno 4.4.0 as the current stable baseline. Pin the desktop and @usebruno/cli versions separately. Existing .bru and YAML collections should stay in their existing format unless migration is requested. [Bruno releases](https://github.com/usebruno/bruno/releases)

## Resolve collection and environment
Run the CLI from the collection root. Inspect the collection config and environments before changing a request. Keep URLs and test values in environment configuration, and inject credentials from the approved secret store. Exclude actual secrets from Git and exported reports.

## Test contract behavior
Use bru run with the intended --env and consult bru run --help for the installed CLI's runner flags. Check the status, required response fields, and a meaningful invariant. Run a case that should fail to verify CI sees a failure. If the collection syncs from OpenAPI, review the generated diff and preserve intentional overrides, scripts, and tests.

## Verify without a shared service
Use a localhost fixture that returns both a valid and an invalid payload. Select the development environment explicitly. Check that the healthy request succeeds, the broken fixture exits unsuccessfully, and report artifacts omit secrets. [CLI overview](https://docs.usebruno.com/bru-cli/overview)
