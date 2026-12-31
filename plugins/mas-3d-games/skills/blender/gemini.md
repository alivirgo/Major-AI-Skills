---
title: "Blender scene diagnostics"
description: "Trace differences between a Blender 5.3 render, viewport, and Geometry Nodes result."
category: "3D / Blender Automation"
tags: ["blender", "color-management", "geometry-nodes", "render-qa"]
---

# Blender scene diagnostics

Start by matching the frame, camera, scene, and view layer. Record what the screenshot actually shows. A Material Preview viewport can use its own studio HDRI even when the render uses the scene's world and lights.

- **Object visible in the viewport but missing from the render.** Check the Outliner's render restriction toggles, view-layer exclusions, and the modifier's viewport and render switches. Check camera clipping and whether the same collection appears in the active view layer.
- **Magenta surfaces.** Check the material's Image Texture nodes and **File > External Data > Report Missing Files**. Verify blend-relative paths and UDIM tiles on the worker. A blank Geometry Nodes attribute has to be traced in the graph.
- **Unexpected color or contrast.** Compare the view transform, look, exposure, and display settings. A linear OpenEXR and a display-rendered PNG may look different in a viewer that applies different color management. In 5.3, check the source color space's interop ID when moving images between OCIO configurations.
- **Instances vanish or change after export.** Follow the geometry through the last working node, then inspect the modifier's evaluated result and the importer. Use a Viewer node and Spreadsheet to check attributes and domains. Test Realize Instances on a copy if the destination needs actual meshes, and compare both appearance and file size.
- **Local and farm frames disagree.** Match engine, Blender build, backend, caches, and denoiser before changing samples. Compare the same small render region to isolate the difference.

If more evidence is needed, ask for the smallest useful capture, such as the Outliner with restriction columns visible, the relevant node chain with its sockets, or the render log around the first error. Use [the batch recipe](gpt.md) to reproduce the frame with the same settings.

## A render shows fewer copies than the viewport

Compare the frame, active view layer, collection exclusions, render visibility and modifier camera icons. For Geometry Nodes, inspect the output spreadsheet at the failing frame. An empty mesh component can coexist with a populated Instances component. Check a temporary copy with Realize Instances to isolate an exporter limitation before changing the production node group.
