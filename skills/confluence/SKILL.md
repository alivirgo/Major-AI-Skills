---
name: confluence
description: "Edit Confluence Cloud pages with version checks while preserving macros, links, and attachments."
category: knowledge
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["confluence", "wiki", "documentation", "spaces", "atlassian", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Confluence

Use Cloud REST v2 for page reads and updates. Data Center has its own endpoints and versioning. [Cloud pages API](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page)

## Read the page you intend to edit
Find the page by ID, then confirm its space, title, status, current version, and body representation. For list calls, follow the next link returned by the API. Use storage or atlas_doc_format consistently. A rendered view is useful for checking output but loses data when round-tripped.

## Make a versioned edit
Keep macros, embedded attachments, and links outside the changed region intact. Send the next version with the new body to PUT /wiki/api/v2/pages/{id}. If the version is rejected, re-read and compare the affected section before deciding whether the change still applies. Current-version edits can reconcile a user's draft, so establish who owns a heavily edited page before replacing its whole body.

## Verify the published page
Read the new version and open its rendered view. Use a page with an attachment and a macro to confirm both still work. If a bulk task reports changes, list actual page IDs and saved version numbers.
