---
name: servicenow-desktop
description: "Inspect and update ServiceNow records through forms or Table API with instance, ACL, and workflow checks."
category: enterprise
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["servicenow", "mid-server", "agent-client-collector", "itsm", "cmdb-discovery", "ecc-queue", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# ServiceNow

Use the Brazil reference for current API behavior and confirm the family and patch in the target instance. The REST API Explorer lists endpoint versions available there. [Brazil REST API](https://www.servicenow.com/docs/api/khub/maps/ooCZhg2g6YDYvKp3oBwAxA/topics/1lVK8sMW9iujftIZ9GO_Pw/content)

## Identify the record
Resolve the instance, table, and sys_id. A number displayed on a form is useful for lookup, but the table and sys_id make an unambiguous update target. Request only relevant sysparm_fields. Use internal values for choice and reference fields and resolve reference sys_ids before writing.

## Apply and verify
Test in a nonproduction instance with the integration's actual roles. Use a small PATCH against the known sys_id and re-read after business rules run. Journal fields append entries. After a timeout, check the activity history before retrying a journal update. If a field is absent, compare the same read through the intended account and check ACLs and field selection.

Use one incident with a reference, a state, and existing work notes. Check the resulting display value and underlying sys_id, then confirm the note appears once.
