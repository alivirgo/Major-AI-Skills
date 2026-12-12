---
name: catia
description: "Inspect and automate CATIA V5 or 3DEXPERIENCE CATIA assemblies, diagnose surface and publication links, and verify STEP or 3D XML handoffs."
category: cad
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["catia", "catia-v5", "3dexperience", "cad-automation", "com-api", "class-a-surfacing", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# CATIA

Use **CATIA V5-6R2027 GA** and **3DEXPERIENCE CATIA R2027x** as the current release references. Record the installed V5 service pack and hotfix, or the 3DEXPERIENCE platform level and role. Confirm how the data was opened. V5 documents can be managed through a connector, while native 3DEXPERIENCE editors work with platform objects. [V5-6R2027 program directory](https://www.3ds.com/support/documentation/program-directories/v5-6-release-2027-ga-program-directory-now-available) · [3DEXPERIENCE R2027x](https://www.3ds.com/products/3dexperience/latest-release)

## Start with the active document or editor

- For V5 on Windows, use the V5 Automation object model for COM or CATScript. Check whether the active document is a part, product, or drawing before using its interfaces. Check the installed CAA developer guide when a task needs an SDK extension beyond Automation.
- For native 3DEXPERIENCE CATIA, start with the active editor, its documented services, and the licensed role. A native Physical Product tree uses the platform's occurrence and reference model. Confirm the revision, collaborative space, and current maturity state before proposing a change. Follow the site's reservation and lifecycle workflow for edits.
- In either assembly, distinguish the occurrence from its reference. A change to a reference can affect many placements. Identify the active assembly context and data load mode. A visible cached representation may suffice for viewing while the design data needed for an edit, precise measurement, or export is still unloaded. [Developer guides](https://www.3ds.com/support/documentation/developer-guides)

## Repair at the source

For an update failure, start with the first failed feature or constraint and inspect its parents. For a broken external link, identify the source part or revision and the intended publication before replacing the link. Check that the replacement matches the datum or geometry the dependent feature expects. Run an update and verify a downstream feature in the original assembly context.

In Generative Shape Design, distinguish an open boundary or positional gap from a tangent or curvature discontinuity. Measure the seam and compare it with the drawing or surfacing requirements. Test repairs on a copy and keep Join tolerances tied to the model's intended precision. For mass or inertia, confirm the bodies, active representation, material or density assumptions, and units before recording a result.

## Verify the handoff

Agree on the recipient's format, units, assembly structure, and PMI requirements. For STEP, select the application protocol and annotation options in the licensed translator. An export format string or filename extension alone cannot select AP242. Review the export log, open the output in the receiving tool, and check a known dimension, placement, body count, and any required annotations. For 3D XML exchange, use the approved package workflow and confirm whether it contains design data or a visualization representation. [V5 and 3DEXPERIENCE exchange](https://3dswym.3dexperience.3ds.com/wiki/catia-user-community/data-exchange-between-catia-v5-and-3dexperience_FB7NO1rhSjqWYcbBueD14A)

See [V5 Automation](gpt.md) for a read-only occurrence report and [model diagnostics](gemini.md) for surface, clash, and link review.
