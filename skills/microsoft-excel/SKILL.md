---
name: microsoft-excel
description: "Build and audit Excel workbooks, formulas, Power Query refreshes, and Office Scripts."
category: office
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["excel", "office-scripts", "power-query", "m-language", "xlsx", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Microsoft Excel

Microsoft 365 Apps Current Channel documents Windows 2611, and the Mac December baseline is 16.115.3. Confirm the actual update channel and whether the workbook runs in desktop Excel, the browser, or both. [Windows builds](https://learn.microsoft.com/en-us/officeupdates/update-history-microsoft365-apps-by-date) · [Mac builds](https://learn.microsoft.com/en-us/officeupdates/release-notes-office-for-mac)

## Preserve the workbook
Inspect table names, formulas, names, connections, sheet protection, and file type before editing. Keep .xlsm when macros are required. Treat workbook automation libraries that cannot calculate formulas as editors only. Recalculate in Excel before claiming a formula result was verified.

## Pick the automation surface
Use formulas for live calculations, Power Query for repeatable imports and joins, and Office Scripts for supported workbook automation. Use VBA when a desktop workflow relies on existing macros or events. For scripts, address tables by name and use bulk range reads and writes. Preserve formulas outside the update range. Declare where date and number parsing happens, especially when importing CSV files on multiple locales.

## Verify in Excel
Open a copy and refresh using the intended credentials and connection path. Include one blank, one duplicate key, and one date near the reporting cutoff in a small fixture. Verify row counts, reconciliation totals, and one formula result after recalculation. [Office Scripts](https://learn.microsoft.com/en-us/office/dev/scripts/overview/excel)
