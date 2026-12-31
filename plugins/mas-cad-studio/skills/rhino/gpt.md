---
title: "rhino workflow notes"
description: "Use RhinoCommon, Grasshopper, and Rhino.Compute to inspect geometry, diagnose solid operations, and verify CAD exports."
category: "NURBS Surface Modeling & Computational Design"
tags: ["rhino", "rhinocommon", "rhino-compute", "grasshopper-hops", "gpt-codex", "computational-geometry"]
---

# Rhino implementation notes

Use SKILL.md for the versions and workflow. Keep inspections read-only. Report the source document units, object IDs, and tolerance, then compare the reopened STEP model against the expected solid count and dimensions. Keep geometry calculations separate from edits. A Boolean union can return disconnected results.
