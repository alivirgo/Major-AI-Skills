---
title: "Slicer synthetic volume geometry"
description: "Create a tiny known volume and verify array order and voxel-to-RAS mapping."
category: "Open Source Medical Image Computing"
tags: ["3d-slicer", "slicer-module", "scriptedloadablemodule", "mrml-observers", "gpt-codex", "vtk-pipelines"]
---

# Verify a synthetic volume's geometry

Paste into Slicer's Python Console in a scratch scene. The constant and landmark are generated locally. The resulting node has 10 slices and nonuniform voxel spacing.

~~~python
import numpy as np
import slicer
import vtk

voxels = np.zeros((10, 20, 30), dtype=np.uint8)
voxels[2, 3, 4] = 100

volume = slicer.mrmlScene.AddNewNodeByClass("vtkMRMLScalarVolumeNode", "Geometry fixture")
slicer.util.updateVolumeFromArray(volume, voxels)
volume.SetSpacing(0.5, 1.0, 2.0)
volume.SetOrigin(10.0, 20.0, 30.0)

ijk_to_ras = vtk.vtkMatrix4x4()
volume.GetIJKToRASMatrix(ijk_to_ras)
assert slicer.util.arrayFromVolume(volume).shape == (10, 20, 30)
assert slicer.util.arrayFromVolume(volume)[2, 3, 4] == 100
assert np.allclose(ijk_to_ras.MultiplyPoint((4, 3, 2, 1)), (12, 23, 34, 1))
slicer.util.setSliceViewerLayers(background=volume)
~~~

For a node under a parent transform, interpret this matrix in the node's local coordinates and compose with the parent transform for world positions. When editing a NumPy view in place, notify Slicer with the appropriate utility rather than expecting the display pipeline to notice the write.

## Turn the fixture into a round-trip check

Run this immediately after the example above. The synthetic volume has no parent transform. This writes a temporary NRRD, reads it into a new node, and removes only that test node. Keep both arrays in memory until the comparison is complete.

~~~python
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as folder:
    path = str(Path(folder) / "fixture.nrrd")
    if not slicer.util.saveNode(volume, path):
        raise RuntimeError("Could not write fixture")
    copy = slicer.util.loadVolume(path, properties={"show": False})
    try:
        np.testing.assert_array_equal(slicer.util.arrayFromVolume(copy), voxels)
        restored = vtk.vtkMatrix4x4()
        copy.GetIJKToRASMatrix(restored)
        for point in [(0, 0, 0, 1), (1, 0, 0, 1), (0, 1, 0, 1), (0, 0, 1, 1)]:
            np.testing.assert_allclose(restored.MultiplyPoint(point),
                                       ijk_to_ras.MultiplyPoint(point), atol=1e-6)
    finally:
        slicer.mrmlScene.RemoveNode(copy)
~~~

The origin and three unit steps exercise every column of an affine transform. To see why a shape check alone can pass, change the reloaded node's origin by one millimetre before the comparison. The array should still match while the point test fails.
