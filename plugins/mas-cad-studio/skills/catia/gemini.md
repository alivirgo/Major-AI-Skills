---
title: "CATIA model diagnostics"
description: "Review CATIA V5 and 3DEXPERIENCE surface continuity, assembly clashes, missing representations, and links."
category: "Advanced Surface and Solid Modeling"
tags: ["catia", "cad-diagnostics", "class-a-surfaces", "dmu-clash", "zebra-analysis"]
---

# CATIA model diagnostics

Match screenshots and reports to the document or Physical Product revision, assembly context, and selected occurrence. If a screenshot shows a warning, capture the first error and the feature or link named in it.

| Symptom | What to check |
| --- | --- |
| Zebra stripes break at a seam | Match the stripe direction and display settings on both sides. Check whether the seam has a positional gap, tangent break, or curvature change with the available continuity analysis. A zebra plot can point to the seam. Use the measured deviation and design requirement to decide whether it passes. |
| Join fails or leaves an open boundary | Inspect boundary gaps and duplicate or overlapping faces. Locate the offending edge before changing the merge tolerance. Check that any repair preserves the dimensions and intended continuity. |
| A part is visible but geometry tools report missing data | Check the design load mode and referenced representation for that occurrence. Load the intended representation and retry the same operation. |
| Clash or clearance result disagrees with a section view | Confirm the two occurrence paths, loaded representations, and the selected contact or clearance rule. Check whether the result describes interference, an intended fit, or a clearance below the specified threshold. For motion, inspect the requested range and record the position at which the issue occurs. |
| A dependent feature fails after a move or revision change | Identify the original source and publication. Compare the candidate replacement to the same named datum or feature in the intended revision before changing the link. |
| A drawing or export looks stale | Check the drawing view's source model and revision, update state, and translator settings. Open the delivered file and compare the exact view or annotation that was reported missing. |

For a follow-up, request the measurement, expanded tree, or report row that will distinguish the likely causes. Keep the source geometry and measured tolerance with any decision to accept a repair.
