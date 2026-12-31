---
title: "Slicer scene and alignment diagnostics"
description: "Trace misaligned masks and missing display data in a Slicer research scene."
category: "Open Source Medical Image Computing"
tags: ["3d-slicer", "medical-visualization", "slice-viewports", "gemini", "volume-rendering", "segment-editor-ui"]
---

# Check the scene before processing again

Compare the selected slice, background volume, and visible segmentation. A display mismatch can come from the active node or slice plane even when the stored data is correct.

- **Mask is shifted or clipped.** Compare the source and reference volume's dimensions and physical extents, then inspect parent transforms. Compare landmarks in the same coordinate frame.
- **NumPy overlay is transposed.** Trace how IJK coordinates became KJI array indexes. Verify one known point before changing the whole array.
- **A segment vanishes after export.** Check visibility versus the export's segment selection, reference geometry, and whether overlapping segments were collapsed into a single labelmap.
- **Extension is missing after upgrade.** Confirm the exact release and revision, platform architecture, and extension build. Capture the first startup error if it installs but fails to load.

Use a synthetic volume or a de-identified research fixture when asking for reproduction data.

## Is the point mirrored or in another coordinate convention?

For the [fixture](gpt.md), the bright voxel sits at IJK (4, 3, 2), NumPy index (2, 3, 4), and RAS (12, 23, 34) mm. In LPS the same point is (-12, -23, 34) mm. Compare both points in a common convention before changing the array. A parent transform needs to be applied once to get a world point. For a nonlinear parent, transform the point itself instead of attempting to fold the transform into a single matrix.
