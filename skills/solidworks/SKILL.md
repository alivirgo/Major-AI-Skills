---
name: solidworks
description: "Troubleshoot SOLIDWORKS parts, assemblies, and drawings, or automate configuration-specific exports, custom properties, and mass reports with VBA or Windows COM."
category: cad
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["solidworks", "sldworks-api", "com", "batch-export", "step", "headless"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# SOLIDWORKS Design

Use the [SOLIDWORKS Design 2027 API Help](https://help.solidworks.com/2027/english/api/sldworksapiprogguide/Welcome.htm) as the starting point. Before running automation, record the installed year and service pack from **Help > About** and check method availability for that build. For a model change, confirm which configuration, assembly instance, or drawing view the user means. The active configuration is easy to mistake for the one shown in a drawing.

Choose the tool based on what has to be current. Use Document Manager for saved properties and file references when its license key covers the file version. Open the model in licensed Windows SOLIDWORKS for rebuilds, fresh mass properties, and geometry export. Use the vault or platform workflow for managed files and confirm the referenced revisions before exporting.

## Rebuild and inspect

- Start with the first failing feature in the FeatureManager tree and open **What's Wrong?**. Inspect its parents before editing the downstream features that also failed. For a dangling face or edge, find out which upstream edit removed it and reattach to geometry that preserves the design intent.
- For a failed mate, inspect the affected component and configuration in **MateXpert**. Check whether the part moved, its referenced entity changed, or the mate conflicts with another constraint. Check the moving assembly through its required travel when the request is about clearance.
- After changes, rebuild the affected configurations and confirm the intended dimensions, mates, and drawing views. Use **Ctrl+Q** or `ForceRebuild3(False)` when a full rebuild of the active configuration is needed. For mass and export, resolve the components needed for the requested result and inspect any missing references. Record the units and configuration with every mass result.

## Export and verify

1. Identify the exact source file, configuration, and destination for each output. Open local files with `OpenDoc6` and inspect its load diagnostics. Use `OpenDoc7` for SOLIDWORKS Design connected to the 3DEXPERIENCE platform. Check the configuration after opening and again after any switch.
2. For a whole-model STEP, activate the source document and clear face and body selections before calling `IModelDocExtension.SaveAs3`. Confirm the STEP protocol and export coordinate system on the workstation when either is specified. For drawing PDFs, pass `IExportPdfData` with explicit sheet names when a subset is requested. For a sheet-metal flat pattern, use `IPartDoc.ExportToDWG2` with the geometry, bend-line, and sketch options the shop needs.
3. Check the result and the diagnostics the API actually returns. `SaveAs3` has separate error and warning bitmasks. `ExportToDWG2` returns a Boolean. Confirm the expected files exist, then open a sample in the receiving tool. Check STEP units, body count, and orientation, PDF sheet count and scale, or DXF outer profile and bend layers as applicable.

## Working with 2027 files

The [2027 API release notes](https://help.solidworks.com/2027/english/api/sldworksapi/ReleaseNotes-sldworksapi.html) add document freezing and an API for upgrading legacy sheet-metal features. If a 2027 model opens frozen, check `IModelDocExtension.IsFrozen` before troubleshooting an edit that requires resolving the model. Treat unfreezing and legacy feature upgrades as changes to the source workflow. Try them on a copy and compare the flat pattern before replacing shop output. For a native-file handoff to an older release, run **Previous Release Check** against the recipient's version and use Pack and Go on a resolved assembly so referenced files travel with it.

See [automation examples](gpt.md) for a STEP macro and batch handling, or [model review](gemini.md) for FeatureManager screenshots, interferences, and Simulation plots.
