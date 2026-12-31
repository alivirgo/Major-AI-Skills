---
name: 3d-slicer
description: "Automate 3D Slicer research workflows, check image geometry and segmentation alignment, and work with MRML scenes and exported labelmaps."
category: medical
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["3d-slicer", "mrml-scene", "dicom-processing", "vtk-itk", "segment-editor", "medical-imaging", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# 3D Slicer

Use **3D Slicer 5.12.4, revision 34645**, as the current stable reference. Use extensions built for the installed revision and run scripts inside Slicer or its documented launcher. The examples use synthetic data. [Stable downloads](https://download.slicer.org/) · [Scripting reference](https://slicer.readthedocs.io/en/v5.12.0/developer_guide/script_repository.html)

- Identify input and output MRML nodes explicitly. Display names can repeat. Record which volume, segmentation, segment ID, and transform the operation uses.
- Slicer's NumPy volume arrays are indexed `[k, j, i]`. World coordinates depend on voxel spacing, origin, directions, and parent transforms. Compare physical geometry before overlaying arrays, copying labelmaps, or deciding that a volume is misregistered.
- When extracting a segment mask for voxel-wise processing, pass the intended reference volume to `arrayFromSegmentBinaryLabelmap`. Check shape and alignment against that reference. If resampling labels, use nearest-neighbor interpolation.
- Save research outputs in the format the recipient expects and reopen a sample. A segmentation can carry overlapping segments and metadata. Exporting to one labelmap can lose overlap information. Confirm which labels will be exported and the reference geometry used.

See [a synthetic geometry check](gpt.md) and [scene diagnostics](gemini.md).

## Choose the output before converting

For a collaborator who needs editable segments, save the segmentation as `.seg.nrrd` and include any transforms needed to place it in the scene. For a training pipeline expecting one label per voxel, agree on label values, background and overlap priority first. Export separate masks if both memberships matter. A screenshot cannot establish that the saved masks retained their geometry.

Before processing a batch, reopen one case and compare its shape, spacing, voxel-to-RAS matrix, parent transform and per-label counts. For an unchanged grid and lossless export, expect the same counts and landmark positions. After resampling, compare physical positions and report the grid change. A different voxel count can follow directly from a change in spacing.
