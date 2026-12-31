---
title: "Altium assembly export comparison"
description: "Compare fitted BOM and pick-and-place CSV files by designator."
category: "PCB Design & ECAD Engineering"
tags: ["altium-designer", "dxp-api", "pcbserver", "schserver", "gpt-codex", "ecad-automation"]
---

# Compare BOM and placement exports

Export two UTF-8 CSVs with a `Designator` column, one component per row. Filter the BOM to fitted parts expected on the placement machine. Account for hand-placed parts and fiducials separately. Split grouped BOM rows in the exporter.

Save as `compare.py` and run `python compare.py fitted.csv placement.csv`. Differences and duplicates produce exit code 1.

```python
import csv
import sys
from collections import Counter

def read_refs(path):
    with open(path, encoding="utf-8-sig", newline="") as stream:
        rows = csv.DictReader(stream)
        if "Designator" not in (rows.fieldnames or []):
            raise ValueError(f"{path}: missing Designator column")
        refs = Counter()
        for row in rows:
            name = (row["Designator"] or "").strip()
            if not name or "," in name or None in row:
                raise ValueError(f"{path}:{rows.line_num}: check row format")
            refs[name] += 1
        if not refs:
            raise ValueError(f"{path}: empty export")
        return refs

bom, placement = map(read_refs, sys.argv[1:])
issues = {
    "missing from placement": bom.keys() - placement.keys(),
    "unexpected in placement": placement.keys() - bom.keys(),
    "duplicate BOM": {ref for ref in bom if bom[ref] > 1},
    "duplicate placement": {ref for ref in placement if placement[ref] > 1},
}
for reason, names in issues.items():
    if names:
        print(reason, sorted(names))
sys.exit(int(any(issues.values())))
```

Try a BOM with R1 and C1 against a placement file containing R1 twice. Expect C1 missing and R1 duplicated. Check coordinates and rotation separately.
