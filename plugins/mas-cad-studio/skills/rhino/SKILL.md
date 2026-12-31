---
name: rhino
description: "Use RhinoCommon, Grasshopper, and Rhino.Compute to inspect geometry, diagnose solid operations, and verify CAD exports."
category: cad
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["rhino", "rhino-8", "grasshopper", "rhinocommon", "nurbs", "rhino-inside", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Rhino
McNeel released Rhino 9 in December 2026. Use the standard 9.2 service release for new work and report the installed build from SystemInfo when reproducing a problem. Check third-party plug-ins against that build before opening a production model. Existing Rhino 8 scripts using Python 3 and RhinoCommon may still be viable. [McNeel service releases](https://discourse.mcneel.com/c/rhino/service-release/122)

## Inspect the model before editing

Read the document units and absolute tolerance. For each supplied object ID, report its geometry type, layer, bounding box, validity, and solid status. Extrusions can be converted to Breps for inspection. Instance references require traversing the definition with each instance transform. Keep both the definition identity and the placement when a block appears more than once.

Run a Boolean union only on the requested closed solids. Use the document tolerance, inspect naked or non-manifold edges and coincident faces when it fails, and keep the input IDs. RhinoCommon can return several disconnected results or null. Validate each result, and check the requested result count before adding any objects. [Brep API](https://developer.rhino3d.com/api/rhinocommon/type/rhino.geometry.brep/)

## Deliver a STEP file

Write to a new destination from a working copy or a headless document populated with only the geometry being delivered. Set that document's units and tolerance to match the source. FileStp.Write exports from the supplied document. Check the return value, open the result into a fresh document with FileStp.Read, and compare bounding-box dimensions and solid counts to the expected values. A box 100 mm wide makes a good first check for accidental scaling. [STEP API](https://developer.rhino3d.com/api/rhinocommon/type/rhino.fileio.filestp/)

## Grasshopper and Compute

For a Grasshopper definition, record paths and item counts before changing Flatten, Graft, or Simplify. Try two branches with different lengths and verify which objects each output path contains. For Rhino.Compute, record the server build and plug-ins as well as the client version. Check that the response contains the expected output names, branch paths, and item counts before baking anything into the active model. [Rhino.Compute guides](https://developer.rhino3d.com/guides/compute/)
