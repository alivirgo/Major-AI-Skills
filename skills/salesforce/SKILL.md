---
name: salesforce
description: "Query and update Salesforce records with SOQL, REST API, Bulk API, and org-aware deployment checks."
category: enterprise
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["salesforce", "soql", "apex", "flows", "crm", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Salesforce

Winter '27 provides API v68.0. List available API versions on the target instance before choosing one. Pin v68.0 in production clients tested against it. [Winter '27 release](https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release)

## Confirm the org and record shape
Check org ID, instance URL, and whether it is a sandbox before performing a write. Use describe to resolve field API names and writeability. With SOQL, select only the required fields and follow nextRecordsUrl until done. Escape user text through the SDK or use bind variables for Apex queries.

## Update records
Use a unique external ID for repeatable upserts. Check validation rules and permissions with one sandbox record before submitting a bulk job. For Bulk API 2.0, wait for the ingest job to finish and fetch successful, failed, and unprocessed results. Retry only rows whose errors were corrected.

## Verify
Upsert the same external ID twice in a sandbox. Query it and confirm exactly one row with the expected value. For source deployments, preview on the target alias and report actual test results from the job.
