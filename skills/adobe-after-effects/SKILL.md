---
name: adobe-after-effects
description: "Edit After Effects compositions and expressions, automate ExtendScript tasks, and verify Render Queue, aerender, and Motion Graphics template handoffs."
category: video-editing
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["after-effects", "extendscript", "expressions", "render-queue", "mogrt", "ame", "mograph"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Adobe After Effects

Use **After Effects 27.0.1** as the current reference. Record the build and versions of third-party effects used in the project. After Effects 27 updates the Effect Controls panel. In scripts, use documented property match names instead of translated or redesigned UI labels. [Adobe release notes](https://helpx.adobe.com/after-effects/desktop/what-s-new/release-notes-after-effects.html)

- Confirm the active composition, its display start, frame rate, dimensions, and work area. Layer time properties use seconds. Convert frame-relative positions using the composition's frame duration. Check whether the requested range refers to the composition or a source layer.
- Use ExtendScript for the documented desktop scripting object model. Use the project's expression engine for layer expressions. Keep an undo group around a related set of edits, and test on a duplicate before touching a shared project.
- For Render Queue or `aerender`, verify the saved project, exact comp, render range, output module settings, and destination. A work-area preview does not establish the output range used by a queued item. Match fonts, plugins, color settings, and media paths on the worker.
- For a Motion Graphics template, expose only the controls the editor needs. Open a test export in the recipient's Premiere build and check editable values, text wrapping, fonts, and media replacement if used.

[ExtendScript example](gpt.md) · [Comp and render diagnostics](gemini.md)
