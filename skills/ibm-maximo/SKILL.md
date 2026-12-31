---
name: ibm-maximo
description: "Inspect and update Maximo work orders and assets through configured object structures."
category: enterprise
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ibm-maximo", "maximo-application-suite", "eam", "mbo-scripting", "jython", "mif-integration", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# IBM Maximo Manage

IBM lists MAS 9.3 in its Feature Channel. A 9.2 environment can have independently patched Core and Manage components. Read the installed Manage version and channel before selecting an API contract. [IBM release matrix](https://www.ibm.com/support/pages/node/6570601)

## Resolve the object structure
Confirm the workspace, site, and object structure exposed by the integration. Choose REST or OSLC based on that configuration. When finding a work order, include SITEID with WONUM. Guard against a query returning the same visible number at a second site. Prefer the resource URI returned by the API over a reconstructed key.

## Update work without bypassing business rules
Use the supported status action when the object's status needs to change. Validate the configured synonym, user's permissions, and resulting status history. Inspect child relationships and field permissions before mutating a nested payload. When polling an import, reconcile per-record errors and check the resulting records in Manage.

## Verify
Find two test work orders with the same number at different sites. Apply a permitted change to one and confirm its resource URI, site, and status history. Query the second to ensure the site filter worked.
