---
name: linear
description: "Read and update Linear issues through GraphQL using team-specific IDs, states, and filters."
category: productivity
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["linear", "graphql", "issues", "cycles", "product-ops", "webhooks", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Linear

Linear Cloud exposes a live GraphQL schema rather than a dated REST version. Inspect the schema before adding fields to a new query, and pin the installed SDK independently. [GraphQL API](https://linear.app/developers/graphql)

## Resolve the issue
Use the visible key, such as ENG-17, to locate the issue. Capture its UUID, team, state, and updatedAt. Find the destination state in that same team. Two teams can have identically named states with different IDs.

## Apply a narrow change
Use issueUpdate with the UUID and the intended fields. Inspect the top-level errors field even on HTTP 200, then check the mutation success flag and returned issue. If the operation times out, re-read the issue before adding a comment or attachment that could be duplicated. Prefer updating an existing issue with a known external key to blindly creating another.

## Check listings
Use nodes and pageInfo. Pass endCursor as after and preserve the filters until hasNextPage is false. A useful fixture has two teams with an In Progress state and two result pages. Verify that the selected issue keeps its team and that the intended state UUID is returned. [Pagination](https://linear.app/developers/pagination)
