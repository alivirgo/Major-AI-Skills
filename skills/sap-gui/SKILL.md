---
name: sap-gui
description: "Automate approved SAP GUI transactions with explicit session selection and status checks."
category: erp
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["sap-gui", "sap-scripting", "alv-grid", "s4hana", "abap-transactions", "saplogon", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# SAP GUI for Windows

Use SAP GUI for Windows 8.10 PL02 as the current documentation baseline. Check the frontend patch and backend system separately. SAP GUI Scripting must be enabled on the client and permitted on the server. [SAP GUI scripting](https://help.sap.com/docs/sap_gui_for_windows/63bd20104af84112973ad59590645513/7ddb7c9c4a4c43219a65eee4ca8db001.html)

## Select the session
Identify the connection and match the session's system, client, and user. Using the first open session can send changes to a different client. Record the transaction in a test environment on the actual screen variant, then confirm the screen or expected control before replay.

## Walk the transaction
Use scripting control IDs and wait for the session to become ready between requests. Handle a known modal explicitly and stop on an unexpected one. Read the status bar's message type and text after each significant action. For ALV grids, prefer technical column names over screen position.

## Verify
Use two open sessions and a transaction that returns a document number in the test client. Capture that number and display the document to verify its contents. If Save times out, look up the business key first.
