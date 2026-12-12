---
title: "SOLIDWORKS model review"
description: "Review SOLIDWORKS Design 2027 FeatureManager warnings, assembly interferences, and Simulation plots from screenshots or model evidence."
category: "3D Parametric CAD & Mechanical Design"
tags: ["solidworks", "cad-diagnostics", "fea-simulation", "interference-detection", "rebuild-errors"]
---

# SOLIDWORKS model review

Use [SKILL.md](SKILL.md) for configuration and rebuild checks. With a screenshot, name the selected feature, component, or plot and quote the visible warning where it matters. If the view leaves the cause open, give the user the next check that would distinguish the likely causes.

## FeatureManager and assemblies

- **Rebuild error.** Ask for the expanded tree around the first failed feature and its **What's Wrong?** message if either is missing. If a sketch is over-defined, use **SketchXpert** to find the conflicting relation or dimension. Check what controls the design before accepting a solution that deletes a relation.
- **Interference.** Use **Interference Detection** to isolate each reported pair. Record the configuration, component instance names, and reported overlap volume. Verify whether an apparent clash is an intended fit, a thread representation, or an actual collision. For moving parts, check clearance over the required range of motion.
- **Drawing discrepancy.** Check the view's referenced model and configuration before tracing a missing component or a mismatch with the BOM. Check the BOM's part-number and exclusion rules before changing component properties.

## Simulation plots

Start with the study type, result quantity and units, plot scale, and whether the display is deformed or exaggerated. Ask for the fixture and contact definitions, load case, mesh, and material data when they affect the interpretation.

A high stress at a point load, a sharp re-entrant corner, or a fixture edge can be mesh-sensitive. Compare successive meshes at a consistent physical location away from the peak and check whether the result of interest converges. Keep the real geometry and load path when revising a study. For an excessive-displacement warning, inspect rigid-body degrees of freedom and contact setup before adding restraints. Bonded contact changes the model's load path and needs a physical justification.

State which observations come from the plot and which require the study file or a rerun. With only a contour image, report visible values and setup questions. A pass/fail judgment requires the acceptance criterion and evidence that the study represents the intended load case.
