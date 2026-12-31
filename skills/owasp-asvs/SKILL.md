---
name: owasp-asvs
description: "Map application-security review evidence to OWASP ASVS requirements, select an appropriate verification level, and triage gaps."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["owasp", "asvs", "security", "requirements", "verification", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# OWASP ASVS evidence review

Use the stable **5.0.0** requirements unless the review agreement names another edition. Download the matching CSV and retain the version with every requirement ID. If an existing register uses 4.x, keep the original IDs and map by intent. A change in numbering can hide a split or a change in scope. [OWASP downloads](https://asvs.owasp.org/downloads/)

## Define the claim

Identify the application, release or commit, environments, components, trust boundaries and target level. Record who chose the level and why. Include lower-level requirements when assessing a higher level. For a review limited to one component or chapter, say so in the result.

Use one row per requirement and component when evidence differs. Include the requirement ID, scope, expected behavior, evidence location and date, reviewer, finding, owner and next action. Link to redacted artifacts that another reviewer can retrieve.

| Finding | When to use it |
| --- | --- |
| Verified | Evidence covers the requirement for the stated release and scope. |
| Partial | Some relevant paths have evidence and others remain open. |
| Gap | Evidence shows a required control is missing or ineffective. |
| Unverified | Available material cannot establish whether the control works. |
| Not applicable | A documented architectural fact puts the requirement outside the component's scope. Record the reason and who reviewed it. |

Track exceptions separately. A risk acceptance needs an owner, scope, review date and any compensating controls. Keep the underlying finding visible.

## Worked example — order access

In ASVS 5.0.0, `v5.0.0-8.2.1` concerns permission to use a function and `v5.0.0-8.2.2` concerns permission to access specific data. Both start at Level 1. A role matrix showing who may view orders addresses only part of the question. [Official requirements CSV](https://github.com/OWASP/ASVS/releases/download/latest/OWASP_Application_Security_Verification_Standard_5.0.0_en.csv)

Suppose the review covers an order detail page and a scheduled export. The team has a policy definition and passing unit tests for the detail page. The export uses a different service account, and its policy has yet to be reviewed.

Record **partial** for data access across both paths. Open a ticket for the export owner to document the service account's tenant scope, link the enforcement code and attach a test report using synthetic records from two tenants. The report should show the permitted rows, excluded rows and release tested. If the policy is shared across components, identify where each component invokes it.

## Report coverage honestly

For 12 requirements with two justified exclusions, six verified, two partial, one gap and one unverified, report **6 of 10 applicable requirements verified**. Show the other four outcomes and both exclusions. If multiple rows cover one requirement, count it once and mark it verified only when all applicable components have sufficient evidence. Keep sample reviews explicitly scoped to the sample.
