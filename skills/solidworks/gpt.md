---
title: "SOLIDWORKS automation"
description: "SOLIDWORKS Design 2027 VBA and COM examples for configuration-specific exports and property reporting."
category: "3D Parametric CAD & Mechanical Design"
tags: ["solidworks", "solidworks-api", "com-interop", "cad-automation", "document-manager"]
---

# SOLIDWORKS automation

Read [SKILL.md](SKILL.md) for release, configuration, and export checks.

## Export the active configuration to STEP

Create a VBA macro in SOLIDWORKS and paste this into its module. Keep the default SOLIDWORKS and SOLIDWORKS Constant type-library references. Run it with the intended part or assembly and configuration active. Use a scratch copy for the first run because the macro clears the selection. Enter an absolute path to a new file in an existing folder.

```vb
Option Explicit

Sub main()
    Dim app As SldWorks.SldWorks
    Dim model As SldWorks.ModelDoc2
    Dim extension As SldWorks.ModelDocExtension
    Dim output As String
    Dim errors As Long
    Dim warnings As Long
    Dim saved As Boolean

    Set app = Application.SldWorks
    Set model = app.ActiveDoc
    If model Is Nothing Then
        MsgBox "Open a part or assembly first.", vbExclamation
        Exit Sub
    End If
    If model.GetType <> swDocPART And model.GetType <> swDocASSEMBLY Then
        MsgBox "The active document must be a part or assembly.", vbExclamation
        Exit Sub
    End If

    output = Trim$(InputBox("Full destination path, including .step"))
    If output = "" Then Exit Sub
    If LCase$(Right$(output, 5)) <> ".step" Or Mid$(output, 2, 2) <> ":\" Then
        MsgBox "Enter a full local path such as C:\Exports\bracket.step.", vbExclamation
        Exit Sub
    End If
    If Len(Dir$(output, vbReadOnly Or vbHidden Or vbSystem Or vbDirectory)) > 0 Then
        MsgBox "Choose a destination that does not exist.", vbExclamation
        Exit Sub
    End If

    model.ClearSelection2 True
    Set extension = model.Extension
    saved = extension.SaveAs3(output, swSaveAsCurrentVersion, _
                              swSaveAsOptions_Silent, Nothing, Nothing, errors, warnings)
    If Not saved Or errors <> 0 Then
        MsgBox "STEP export failed. Errors=" & errors & ", warnings=" & warnings, vbCritical
        Exit Sub
    End If
    If Len(Dir$(output)) = 0 Then
        MsgBox "SOLIDWORKS reported success, but the output file is missing.", vbCritical
        Exit Sub
    End If

    MsgBox "Exported " & model.ConfigurationManager.ActiveConfiguration.Name & _
           " to " & output & vbCrLf & "Warnings=" & warnings
End Sub
```

The macro uses the workstation's STEP settings. For a repeatable batch, pin those settings in a dedicated session, give each source/configuration pair its own output path, and log the raw save flags even when the call succeeds. Decode the flags against `swFileSaveError_e` and `swFileSaveWarning_e`. Run the first job with SOLIDWORKS visible so a modal prompt is easy to diagnose. Only close documents and instances the batch opened.

## Properties, mass, and COM

- Read document-level properties with `model.Extension.CustomPropertyManager("")` and configuration properties with `CustomPropertyManager(configName)`. For a report, keep the raw expression and evaluated value distinct. With `Get6`, inspect the result and resolution flag. Use fresh evaluation when the job requires it and verify or restore the active configuration afterwards. Change only the field and scope requested, and check the write result before saving.
- For mass, use the model extension's mass-property API after checking materials, density overrides, suppressed components, and the active configuration. Name the units in the report. Convert length from metres only where the API supplies metres, and keep mass in kilograms where the API supplies kilograms.
- In Python, verify which binding pywin32 is actually using. Late binding can use explicitly typed by-reference VARIANTs for COM out arguments. Generated wrappers can expose out values as returns, so inspect their signature before copying the late-binding call. If a worker thread initializes COM, release its interfaces and uninitialize COM on that thread when finished.
- If a recorded macro fails on another part, check the selected object and the method's required selection mark. A literal plane name, screen pick, or face index from the recording can point elsewhere in a translated template or revised model. Check the selection result before creating the feature.

[SaveAs3 API](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~SaveAs3.html?format=P&value=) · [2027 API changes](https://help.solidworks.com/2027/english/api/sldworksapi/ReleaseNotes-sldworksapi.html)
