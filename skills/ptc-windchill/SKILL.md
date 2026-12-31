---
name: ptc-windchill
description: "Inspect versioned Windchill parts and BOMs and perform scoped changes through Windchill REST Services."
category: enterprise
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ptc-windchill", "pdmlink", "plm", "workgroup-manager", "odata-rest", "methodserver", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# PTC Windchill

PTC publishes Windchill 2027 (2027.0.0.0) documentation. Confirm the server build and the Windchill REST Services domain versions visible in its OData metadata. [PTC Help Centers](https://www.ptc.com/en/support/help/windchill)

## Resolve the versioned object
Find the part number in the intended container and confirm the view, revision, iteration, and lifecycle state. Preserve the object ID returned by Windchill. A search for a part master can return revisions that are all valid for different configuration rules.

## Read a BOM or prepare an edit
Record the configuration specification used to expand the structure. Preserve line-level quantity and unit, and keep occurrences or placements distinct when a child appears more than once. Use the appropriate WRS domain action for checkout and check-in where the server supports it. Honor existing workspaces and locks. Check policies before changing lifecycle state.

## Verify
Compare a BOM containing two placements of the same child under one fixed configuration. After an approved edit, confirm the checked-in iteration and reload the structure under the same configuration. Check the placement that changed and the one that should be untouched.
