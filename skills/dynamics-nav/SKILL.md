---
name: dynamics-nav
description: "Work with Dynamics NAV integrations and plan staged upgrades to Business Central."
category: erp
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["dynamics-nav", "business-central", "al-language", "cal-scripting", "erp-posting", "nav-server", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Dynamics NAV and Business Central

Dynamics NAV 2018 is version 11. Its current successor, Business Central 2026 release wave 2, is version 29. Confirm the application and platform build before selecting instructions. [Microsoft upgrade paths](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/upgrade/upgrade-paths)

## Locate the company and service
Check the environment, company, tenant, and service metadata. For NAV, use the published OData service where available. For current Business Central, prefer the standard API v2.0 if it covers the entity. Follow next links and preserve entity keys and ETags for updates that support concurrency checks.

## Migrate a customized NAV installation
Inventory C/AL objects, event customizations, add-ins, job queue schedules, and integrations. Rehearse the supported intermediate releases on a restored copy. The published NAV 2018 path goes through Business Central 14 and 25 on the way to 29, with C/AL converted to AL. Record extension dependencies and compare data upgrade results at each hop.

## Verify
Run an integration against a copied company and compare record IDs, open documents, and totals under the same filters. Test a stale ETag so one writer cannot silently overwrite another.
