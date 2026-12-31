---
name: altium-designer
description: "Automate Altium Designer PCB workflows with DXP scripts, design-rule checks, OutJob fabrication outputs, and routing configuration."
category: eda
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["altium-designer", "pcb-design", "ecad", "dxp-scripting", "drc-rules", "gerber-outjob", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Altium Designer

Start with the project revision, PcbDoc, assembly variant and OutJob. Check Help → About for the installed build. The 26.12.2 notes flag an extension mismatch affecting 26.12. If an output generator disappeared after an upgrade, check extension versions first. [Release notes](https://www.altium.com/documentation/altium-designer/public-release-notes)

## Work backward from a violation

Select one failing pair in the batch DRC report. Record layer, net names, measured clearance, required clearance and matching rule. Inspect scope and priority in the project's rule editor or Constraint Manager. Test a revised rule on an object that should match and one that should fall outside it.

- **Unrouted connection after pouring** — Check polygon net, layer, priority, connection style and isolated copper settings. Repour affected polygons and inspect remaining connection lines.
- **Differential pair changes width** — Check pair class and width/gap constraints on both layers. Compare stackup, reference planes and via transitions with the fabricator's impedance profile. Derive tuning targets from the interface timing budget.
- **Footprint differs from the schematic** — Check library revision, footprint mapping and pin-to-pad assignments. Preview the engineering change order. Unexpected removal and addition of the same part can indicate a broken identity link.

## Prepare a release candidate

1. Validate the project and review outstanding schematic-to-PCB changes. Confirm the intended variant, fitted components and board outline.
2. Repour polygons on a working copy. Run batch DRC with the release checks enabled. Record errors, disabled checks and approved waivers. Online DRC can miss checks disabled for interactive use.
3. In the OutJob, inspect each output's data source, variant and connection to its output container. Generate into an empty revision folder. Include the requested fabrication format, drill data and stack notes, plus BOM and placement data for assembly.
4. Reopen the files in a CAM viewer and run the [assembly comparison](gpt.md). Use the [visual checks](gemini.md) to identify offsets. [Output Jobs and project release](https://www.altium.com/documentation/altium-designer/tutorial/output-documentation-project-release)

For scripting, check `PCBServer.GetCurrentPCBBoard` for a valid board before traversing components in DelphiScript. Preview the old and new designators before renumbering. Coordinate changes with the schematic and regenerate both assembly outputs together.
