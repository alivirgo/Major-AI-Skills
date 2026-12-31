---
name: jira
description: "Find Jira Cloud issues with JQL and make scoped field and workflow updates using REST v3."
category: productivity
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["jira", "jql", "agile", "workflows", "rest-api", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Jira

Use Jira Cloud REST v3. For Data Center, check the installed release and its separate REST reference. [Jira Cloud REST](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/)

## Search and identify
Use POST /rest/api/3/search/jql for enhanced JQL search. Request only the fields you need. Follow nextPageToken and keep the original JQL between requests. Save the numeric issue ID for subsequent operations when a project move may change the key. Resolve custom field IDs and allowed values for the target issue type.

## Edit and transition
Rich-text description and comment bodies use Atlassian Document Format. Read before replacing an existing rich-text tree. Fetch available transitions for the specific issue and submit the transition ID rather than inferring it from a status label. Transition rules can require additional fields. Read back the issue by ID before relying on a search listing, which can lag after a write.

## Verify
Check with two issues of different types that share a status label. Confirm the allowed transition and required fields for each. Re-read the changed issue and check the status and any intended custom-field values. [Issue search](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/)
