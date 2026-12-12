---
name: siemens-nx
description: "Inspect and automate Siemens Designcenter (formerly NX) with NX Open Python. Diagnose assembly loading, synchronous modeling, STEP/JT export, and Teamcenter revision issues."
category: cad
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["siemens-nx", "nx-open", "parasolid", "synchronous-technology", "teamcenter", "claude", "cad-automation"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Siemens Designcenter (NX)

Use **Designcenter 2612**, Siemens' December 2026 release, as the current product reference. Siemens retired the NX product name for Designcenter CAD in 2606. Existing journals still use the `NXOpen` namespace. Check the installed build and managed or native mode before using a journal. Look up the exact NX Open signature in the installed release's help or Python stubs. [2612 release overview](https://blogs.sw.siemens.com/designcenter/designcenter-2612-release-design-without-limits/) · [Product naming](https://www.siemens.com/en-us/technology/nx-cad/)

## Confirm which geometry is in scope

- In an assembly, distinguish the displayed assembly, the work part, and the selected occurrence. A prototype edit can affect every occurrence of that part. Capture the occurrence path, active arrangement, suppression state, and reference set before diagnosing a missing component or changing a feature.
- Designcenter 2612 improves minimal loading and detection of out-of-date interpart references. Use the lightweight assembly view for navigation, then load the components and reference data required for precise geometry, mass, or export. A visible shape or an empty body collection alone cannot establish what geometry is available.
- For Teamcenter-managed data, identify the item revision, dataset, and revision rule before comparing results or modifying a design. If an item is locked, check the checkout owner and site workflow. A native copy is useful for a local experiment when the user requests it. It carries a different identity from the controlled dataset.

## Edit and verify

When a feature fails, inspect its parents and interpart links before changing downstream faces. For imported geometry, use **Examine Geometry** on the affected body and record the reported entities and tolerances. On a copy, try the smallest repair that preserves the intended dimensions and interfaces. Compare geometry and assembly fit after the repair.

For a journal that edits geometry, use a visible undo mark for each coherent operation, destroy builders in `finally`, and inspect the update result before saving. For interpart changes, verify the source and target, update in the intended assembly context, and check one downstream consumer of the link.

## Deliver geometry that opens correctly

Use STEP AP242 when the recipient asks for that protocol, JT when the recipient needs a supported visualization or exchange representation, and native data when they need editable features. Confirm the desired units, component structure, reference set, solids or sheets, and PMI. Native NX Open export support and settings files vary by installed translator and release.

Inspect the translator log and open the exported file in the receiving tool. Check units against a known dimension, along with body count, occurrence transforms, and the specific PMI the recipient needs. A file can exist and still contain no usable model. For mass reporting, state the selected geometry, material or density assumptions, and units. A count of work-part bodies is neither assembly mass nor a bill of materials.

See [NX Open journals](gpt.md) for a native-file inventory example and [model diagnostics](gemini.md) for assembly, geometry, and CAM review.
