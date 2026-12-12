---
title: "NX Open journals for Designcenter"
description: "Inventory a native Siemens part without saving it, and verify NX Open edits and translator jobs for the installed release."
category: "Integrated CAD/CAM/CAE Engineering Suite"
tags: ["siemens-nx", "nx-open", "python-journal", "cad-automation"]
---

# NX Open journals for Designcenter

Run Python journals inside the installed NX Open runtime. Use the NX command prompt for batch work and the desktop journal player when a script needs selection, dialogs, or drawing views. For old snippets, check against `UGOPEN\pythonStubs` when installed. The editor stubs describe the API and cannot run a journal by themselves.

## Inventory a native part in a fresh session

This Windows batch example accepts one local `.prt` file. It reports solid and sheet bodies owned by the opened part and prints any load diagnostics. It leaves assembly occurrence counting to a separate traversal. Save the example as `inspect_part.py` and run it in a fresh, licensed native-mode session from the NX command prompt. Use the location of `run_journal.exe` in the installed build.

```cmd
"%UGII_BASE_DIR%\NXBIN\run_journal.exe" "C:\Journals\inspect_part.py" -args "C:\Parts\bracket.prt"
```

```python
import argparse
import json
from pathlib import Path

import NXOpen


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("part", type=Path)
    args = parser.parse_args()

    source = args.part.resolve()
    if source.suffix.lower() != ".prt" or not source.is_file():
        parser.error("provide an existing native .prt file")

    session = NXOpen.Session.GetSession()
    part, status = session.Parts.OpenBaseDisplay(str(source))
    try:
        load_issues = [
            {
                "part": status.GetPartName(index),
                "reason": status.GetStatusDescription(index),
            }
            for index in range(status.NumberUnloadedParts)
        ]
    finally:
        status.Dispose()

    if part is None:
        raise RuntimeError(f"Could not open {source}: {load_issues}")
    if not isinstance(part, NXOpen.Part):
        raise TypeError(f"Expected an NX modeling part: {source}")

    bodies = list(part.Bodies)
    report = {
        "part": part.Leaf,
        "load_issues": load_issues,
        "solid_bodies": sum(body.IsSolidBody for body in bodies),
        "sheet_bodies": sum(body.IsSheetBody for body in bodies),
    }
    print(json.dumps(report))


if __name__ == "__main__":
    main()
```

Treat load issues as part of the result. A parent assembly can open while some components are unavailable. The dedicated process handles session cleanup when the journal exits. If adapting this to a multi-file process, close only the parts it opened and release each load-status object.

## Adapt a journal

- Record a minimal example in the target build to find the right builder, selection rules, and translator settings. Remove recorded picks that depend on unstable face identifiers or display state. Check whether selected geometry belongs to the prototype or an occurrence.
- For a feature edit, set an undo mark before the first change. If a builder commit or the model update fails, capture the NX error and roll back to the mark. If the journal needs to save, inspect the returned save status before reporting success.
- For an assembly report, traverse component occurrences from the assembly root. Keep repeated instances distinct, even when they share one prototype. Record the configuration and load rules before aggregating by part ID or revision.
- For STEP, record an export with the target translator and inspect the resulting `DexManager` builder and settings. Test that same export from the intended runner. An interactive export and a background export may behave differently. Use a part with known solid geometry, open the exported result, and compare it before running a batch. [Siemens Community STEP troubleshooting](https://community.sw.siemens.com/s/question/0D5Vb000003ZLrDKAW/hello-everybodyim-using-code-nxopen-to-convert-prt-files-to-stepstp-belowsome-prt-files-are-converted-properly-others-display-a-log-with-the-following-messageug-to-step-warning-no-parts-in-current-input-file)
