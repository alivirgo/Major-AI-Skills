---
name: asana
description: "Read and update Asana tasks, project memberships, and typed custom fields through API 1.0."
category: productivity
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["asana", "tasks", "projects", "workflows", "productivity", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Asana

Use the current Asana REST API at /api/1.0. Keep GIDs as strings and request opt_fields explicitly when the default response omits context. [Asana API](https://developers.asana.com/reference)

## Find the task and project
Tasks can belong to several projects and sit in a different section in each. Read memberships and check the project GID before changing a section. Fetch custom field settings from that project, including the field and option GIDs. Labels can be identical across unrelated fields.

## Change one thing at a time
Send only the task fields being changed. An enum needs an option GID and a multi-enum needs a list. Use the section operation for a section move and check its effect on the target project membership. Follow next_page.offset on list requests. If the offset expires, restart and deduplicate by GID. Check the record before retrying a timed-out write.

## Verify
Use a task in two projects with differently named sections. After moving it, confirm both memberships are present and the second section stayed in place. Check an enum update by GID rather than by UI label. [Pagination](https://developers.asana.com/docs/pagination)
