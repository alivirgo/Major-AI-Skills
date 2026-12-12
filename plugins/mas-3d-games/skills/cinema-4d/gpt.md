---
title: "Cinema 4D asset checks and command-line rendering"
description: "Check a Cinema 4D 2027 scene for unresolved assets with c4dpy, then render a sample frame with Commandline."
category: "3D / Cinema 4D Automation"
tags: ["cinema-4d", "c4dpy", "python-sdk", "commandline", "redshift"]
---

# Cinema 4D asset checks and command-line rendering

## Check saved scene dependencies

Save this as `check_assets.py` and run it with the `c4dpy` shipped with the licensed Cinema 4D installation. This example checks one scene per process without saving it or opening relink dialogs. Cinema 4D resolves the reported assets, including node references. A filesystem check alone would miss asset database URLs.

```cmd
set "C4D_PREFLIGHT_SCENE=D:\Jobs\shot.c4d"
c4dpy.exe check_assets.py
```

```python
import json
import os
from pathlib import Path

import c4d
from c4d import documents


def main():
    value = os.environ.get("C4D_PREFLIGHT_SCENE")
    if not value:
        raise SystemExit("Set C4D_PREFLIGHT_SCENE to the saved scene path.")

    scene = Path(value).resolve()
    if scene.suffix.lower() != ".c4d" or not scene.is_file():
        raise SystemExit(f"Expected an existing .c4d scene: {scene}")

    load_flags = c4d.SCENEFILTER_OBJECTS | c4d.SCENEFILTER_MATERIALS
    document = documents.LoadDocument(str(scene), load_flags)
    if document is None:
        raise SystemExit(f"Cinema 4D could not load {scene}")

    assets = []
    asset_flags = c4d.ASSETDATA_FLAG_COLLECT_NODES_ASSETS | c4d.ASSETDATA_FLAG_NODOCUMENT
    result = documents.GetAllAssetsNew(document, False, "", asset_flags, assets)
    if result not in (c4d.GETALLASSETSRESULT_OK, c4d.GETALLASSETSRESULT_MISSING):
        raise SystemExit(f"Asset collection failed for {scene} (result {result})")

    missing = [
        {"file": asset["filename"], "name": asset["assetname"]}
        for asset in assets if not asset["exists"]
    ]
    print(json.dumps({
        "scene": str(scene),
        "cinema_4d_version": c4d.GetC4DVersion(),
        "assets_reported": len(assets),
        "missing_assets": missing,
    }))
    return int(bool(missing) or result == c4d.GETALLASSETSRESULT_MISSING)


if __name__ == "__main__":
    raise SystemExit(main())
```

Run under the same account and mounts as the render worker. A clean report means the dependencies returned by the SDK resolved. Check time-varying caches, sequence textures, custom plugins, and renderer-specific dependencies with a worker render as well. Review paths before sharing the report outside the production team. [Standalone interpreter](https://developers.maxon.net/docs/py/2027_0_0/manuals/manual_standalone_interpreter.html) · [Document and asset API](https://developers.maxon.net/docs/py/2027_0_0/modules/c4d.documents/index.html#c4d.documents.GetAllAssetsNew)

## Render a sample frame

From the Cinema 4D installation directory on Windows, render one frame into a fresh output directory. Replace `Delivery` with the exact Take name and set the frame to one that exercises the effect or cache being checked.

```cmd
Commandline.exe -render "D:\Jobs\shot.c4d" -take "Delivery" -frame 48 -oimage "D:\Checks\shot48\beauty"
```

Configure the beauty and required AOVs in the scene first. `-oimage` overrides the beauty destination, with frame numbering handled by Cinema 4D. Use `-omultipass` when overriding the Cinema 4D Multi-Pass destination. Check Redshift's direct output paths separately. Inspect the render log and the new files before splitting a sequence across workers. [Cinema 4D command-line reference](https://help.maxon.net/c4d/en-us/Content/html/52193.html)
