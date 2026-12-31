---
title: "Altium CAM review"
description: "Spot drill alignment, origin and rotation problems in CAM and assembly previews."
category: "PCB Design & ECAD Engineering"
tags: ["altium-designer", "pcb-layout", "3d-clearance", "gemini", "drc-violations", "schematic-capture"]
---

# Review CAM and assembly previews

Overlay the profile, copper and drill exports at the same scale. Pick two holes far apart and check their centres against the pads. A constant offset suggests different origins. A discrepancy growing with distance suggests unit or coordinate precision settings. If one layer alone appears reflected, check the viewer's top/bottom convention before changing geometry.

Compare an asymmetric connector, a polarized part and a bottom-side IC with the assembly drawing. Mark pin 1 and check centroid and rotation conventions with the assembler. A rotation offset shared by one footprint family often points to its library orientation.

For screenshots, name the visible layers, units and variant. Request the drill file and layer mapping when plating or a blind-via span cannot be inferred from the preview.
