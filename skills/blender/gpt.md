---
title: "Blender batch rendering and export"
description: "Run Blender 5.3 background jobs, check render outputs, and validate exported assets."
category: "3D / Blender Automation"
tags: ["blender", "bpy", "headless", "cycles", "ci-render"]
---

# Blender batch rendering and export

For a quick check on a scene with an active camera, run this from the project directory:

```sh
blender --background scene.blend --engine CYCLES --render-output "//preview/frame_####" --render-format PNG --render-frame 1 -- --cycles-device CPU
```

Blender processes its arguments in order. Load the blend before changing render settings, then trigger the render. Anything after `--` belongs to the script or engine that reads it. The command above passes a device option to Cycles. A Python job can instead parse its own arguments after that separator.

## Render a single frame in CI

Save this as `render_still.py`. The example uses CPU Cycles with a fixed seed and sample count for a regression baseline. It renders the current scene at the requested frame, writes a new PNG, and leaves the blend file alone.

```sh
blender --background scene.blend --python-exit-code 1 --python render_still.py -- 12 "preview/frame-0012.png"
```

```python
import argparse
import sys
from pathlib import Path

import bpy


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("frame", type=int)
    parser.add_argument("output", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])

    output = args.output.resolve()
    if output.suffix.lower() != ".png":
        raise ValueError("Choose a .png output path")
    if output.exists():
        raise FileExistsError(output)

    scene = bpy.context.scene
    scene.frame_set(args.frame)
    if scene.camera is None:
        raise RuntimeError(f"Scene {scene.name!r} has no camera at frame {args.frame}")

    output.parent.mkdir(parents=True, exist_ok=True)
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 32
    scene.cycles.seed = 42
    scene.cycles.use_animated_seed = False
    scene.cycles.use_adaptive_sampling = False
    scene.cycles.use_denoising = False
    scene.render.image_settings.file_format = "PNG"
    scene.render.use_file_extension = False
    scene.render.filepath = str(output)

    result = bpy.ops.render.render(write_still=True)
    if "FINISHED" not in result or not output.is_file() or output.stat().st_size == 0:
        raise RuntimeError(f"Render did not write {output}")
    print(f"Blender {bpy.app.version_string} | {scene.name} | frame {args.frame} | {output}")


if __name__ == "__main__":
    main()
```

Use the same engine, device type, and color settings when comparing baseline images. Check that a GPU worker can see the requested backend and run a representative frame on it before scheduling the batch.

## Export a sample first

For glTF in 5.3, use `bpy.ops.export_scene.gltf` with `export_format="GLB"` for a single file. When using `use_selection=True`, select the intended objects in the current view layer first and check the resulting hierarchy, including armature dependencies. Inspect the installed operator's RNA properties before copying keywords from another Blender version. Test evaluated modifiers and animation together on rigs with shape keys.

Check the operator's return status and that it created a new file. Open the result in the target importer or a glTF viewer and inspect geometry, textures, and at least one animated pose if applicable. A GLB contains a binary header and chunks, so pass it to a GLB-aware reader or validator.

[CLI arguments](https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html) · [glTF manual](https://docs.blender.org/manual/en/5.3/addons/scene_gltf2.html)

## Measure one evaluated mesh

Run this in the scene's Python environment with a mesh active. It reads the current frame and prints world-axis extents in Blender units. Rotation affects those extents. The probe measures the evaluated mesh component. For separate instances, inspect `depsgraph.object_instances` and each instance matrix.

```python
import bpy

obj = bpy.context.active_object
if obj is None or obj.type != "MESH":
    raise ValueError("Select a mesh in the active view layer")

depsgraph = bpy.context.evaluated_depsgraph_get()
evaluated = obj.evaluated_get(depsgraph)
mesh = evaluated.to_mesh()
try:
    if mesh is None or not len(mesh.vertices):
        raise ValueError("No evaluated mesh vertices at this frame")
    low = [float("inf")] * 3
    high = [float("-inf")] * 3
    matrix = evaluated.matrix_world
    for vertex in mesh.vertices:
        for axis, value in enumerate(matrix @ vertex.co):
            low[axis] = min(low[axis], value)
            high[axis] = max(high[axis], value)
    size = tuple(hi - lo for lo, hi in zip(low, high))
    print(obj.name, bpy.context.scene.frame_current,
          len(obj.data.vertices), len(mesh.vertices), size)
finally:
    evaluated.to_mesh_clear()
```

A fresh default cube should report eight vertices at both stages and extents of (2, 2, 2). Scale X to 3 without applying transforms. The first extent should become 6.
