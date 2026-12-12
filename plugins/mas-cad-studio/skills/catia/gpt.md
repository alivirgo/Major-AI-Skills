---
title: "CATIA V5 Automation"
description: "Read CATIA V5-6R2027 assembly occurrences through Windows COM and verify the scope before exporting or editing."
category: "Integrated CAD and PLM"
tags: ["catia", "catia-v5", "com-automation", "python-cad", "product-structure"]
---

# CATIA V5 Automation

## Inventory the active CATProduct

Run this from Windows with a licensed CATIA V5 session already open and `pywin32` available to the Python interpreter. Activate a saved CATProduct and pass its full path. The report preserves repeated placements, prints JSON only when traversal succeeds, and leaves the session open. It inventories the tree CATIA exposes in its current load mode. Compare against the assembly navigator before using it for quantities.

```cmd
py inspect_product.py "D:\CAD\fixture.CATProduct"
```

```python
import argparse
import json
from pathlib import Path

from pywintypes import com_error
from win32com.client import GetActiveObject


def read_children(parent, parent_path=()):
    children = parent.Products
    for index in range(1, children.Count + 1):
        position = (*parent_path, index)
        try:
            occurrence = children.Item(index)
            yield {
                "path": position,
                "instance_name": occurrence.Name,
                "part_number": occurrence.ReferenceProduct.PartNumber,
            }
        except com_error as error:
            label = "/".join(map(str, position))
            raise RuntimeError(f"Could not read occurrence {label}") from error
        yield from read_children(occurrence, position)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("assembly", type=Path, help="Full path to the active CATProduct")
    expected = parser.parse_args().assembly
    if not expected.is_absolute() or expected.suffix.lower() != ".catproduct":
        parser.error("pass an absolute .CATProduct path")

    try:
        app = GetActiveObject("CATIA.Application")
        if not app.Documents.Count:
            raise SystemExit("Open the intended CATProduct in CATIA V5 first.")

        document = app.ActiveDocument
        actual = Path(document.FullName)
        if actual != expected:
            raise SystemExit(f"The active document is {actual}, expected {expected}")

        root = document.Product
        report = {
            "assembly": document.Name,
            "root_part_number": root.PartNumber,
            "occurrences": list(read_children(root)),
        }
    except com_error as error:
        raise SystemExit(f"CATIA V5 Automation failed (HRESULT {error.hresult:#x})") from None
    except RuntimeError as error:
        raise SystemExit(str(error)) from None

    print(json.dumps(report, ensure_ascii=True, indent=2))


if __name__ == "__main__":
    main()
```

The path is a sequence of 1-based child indices in the tree as read. Reordering the tree changes those indices. Use the occurrence name and parent path when comparing placements, and use reference identity and revision when grouping quantities. If reference access fails, inspect the component's load mode and source document before counting its placement. [V5 product structure interfaces](https://pycatia.readthedocs.io/en/0.3.6/api_product_structure_interfaces.html)

## Adapt the approach

- For a V5 macro that edits geometry, test on a duplicate in the same workbench and license configuration. Use published inputs where the project depends on them. Check the update result before saving, and restore any session settings the macro changes.
- For native 3DEXPERIENCE, use the APIs documented for the installed editor. In a product editor exposing `PLMProductService`, start from its `RootOccurrence` and resolve references through the platform object model. Follow the site's editor and PLM services for persistence. [3DEXPERIENCE and V5 developer guides](https://www.3ds.com/support/documentation/developer-guides)
- For V5 STEP export, prove the translation on one file with the same session and translator settings first. If you automate `Document.ExportData`, use the installed documentation for the format token and export options. Write to a new destination. Open the result in the target reader before declaring the batch successful.
