---
name: oracle-ebs
description: "Run Oracle EBS 12.2 integrations through supported interfaces and reconcile concurrent requests."
category: erp
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["oracle-ebs", "oracle-forms", "concurrent-manager", "plsql-apps", "fndload", "r12-ebs", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Oracle E-Business Suite

Use the installed EBS 12.2 application release and check the AD/TXK level separately. Oracle certified its next-generation technology stack with the November 2026 AD/TXK update. That does not identify the application RUP installed on a given instance. [Oracle technology stack update](https://blogs.oracle.com/ebstech/next-generation-technology-stack-for-ebs-12-2-now-available)

## Pick the supported interface
Find the module and interface in the Integration Repository. Confirm responsibility, operating unit, ledger, and source identifier. Choose the published API, deployed SOA service, or open interface and its import program. Leave base tables to EBS business logic.

## Track a submitted import
Validate a small batch under the actual responsibility. Record its source key and concurrent request ID. Poll the request and review its log and output once it completes. A completed program can leave rejected rows in an interface or reject report. Reconcile inserted, rejected, and pending rows before replaying any part of the batch.

## Verify
Import a fixture with one valid and one deliberately invalid line in a test instance. Check which line completed and correct only the rejected row according to that program's documented replay rules. [Integration Repository](https://docs.oracle.com/cd/E26401_01/doc.122/e20923/T291171T466519.htm)
