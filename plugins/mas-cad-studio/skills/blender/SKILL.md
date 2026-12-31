---
name: blender
description: "Build or repair Blender scenes and Geometry Nodes, automate renders with bpy and the Blender CLI, and validate glTF, FBX, USD, or Alembic exports."
category: 3d
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["blender", "bpy", "python-api", "cycles", "eevee", "geometry-nodes", "headless", "batch-render"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Blender

The examples target **Blender 5.3.1**. Check the executable with `blender --version` and use the project's pinned build, including 5.2 LTS where applicable. Test an upgrade on a copy of the scene, especially if it uses linked libraries, add-ons, or baked simulations. [Release downloads](https://download.blender.org/release/Blender5.3/) · [5.3 Python API changes](https://developer.blender.org/docs/release_notes/5.3/python_api/)

## Edit a scene

- Identify the scene, view layer, collection, and frame before changing anything. Check whether the objects are local, share a mesh, or come from a linked library. Make a single-user mesh copy when only one object should change. Keep linked assets and their overrides intact.
- Use the data API for datablock edits. For an operator, check its mode, active object, selection, and `poll()` in the context where it will run. A background process may have no editor area for an operator that needs one.
- Inspect evaluated geometry when modifiers or Geometry Nodes affect the result. Keep the original object editable. When a script calls `to_mesh()` on an evaluated object, release the temporary mesh with `to_mesh_clear()`.
- In a Geometry Nodes group, use `node_group.interface.new_socket(...)` to define inputs and outputs. When setting a modifier input from Python, get the identifier from the interface socket. Display labels can change or repeat. Check the geometry and attribute domain at the socket that consumes the field.

## Render or export

Run one frame or export one representative asset before processing the full job. For a render, check the active camera, frame, view layer, texture and cache paths, color management, and the actual engine and device. Point outputs at a separate directory and leave the source blend file on disk untouched. For farm work, give each worker a distinct frame range and compare results on the same Blender build, backend, and color configuration.

| Deliverable | Check in the receiving tool |
| --- | --- |
| glTF or GLB | Scale, orientation, material textures, and animation clips. Bake procedural channels the target cannot reproduce. |
| FBX | Import units and axes, armature pose, and clip ranges. Test on a rigged sample before changing transforms. |
| USD | Stage units and up axis, prim hierarchy, material bindings, and instance behavior. |
| Alembic | Frame range, sampling, transforms, and deformation on frames with different poses. |

Blender 5.3 can import Gaussian splats from PLY or SPZ as point clouds. Check how the target will consume those data before committing to a mesh-oriented export. If an image pipeline uses a custom OCIO configuration, inspect `image.colorspace_settings.interop_id` in 5.3 when scripts need to identify a source color space across configurations. [5.3 release notes](https://www.blender.org/releases/5-3/)

See [batch rendering and export](gpt.md) for commands and a render script. Use [scene diagnostics](gemini.md) when the evidence is a render, viewport capture, or node screenshot.

## Diagnose a mesh that changes on export

Compare one named mesh at a known frame in three places. Start with its source vertex count, then measure the evaluated geometry in world space using the [mesh probe](gpt.md#measure-one-evaluated-mesh). Finally, open the export in a blank document and measure the same two landmarks. A two-metre door is a useful reference when the rest of the scene has no obvious scale.

If the source and evaluated counts differ, inspect the modifier stack in order. If the evaluated dimensions look right and the import is off by exactly 100, check the exporter and importer unit settings before applying transforms. UV seams and split normals can increase the vertex count during export. Compare the silhouette, material boundaries, and rig motion before treating a count difference as missing geometry.
