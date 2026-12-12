---
title: "After Effects comp and render diagnostics"
description: "Pinpoint expression, media, display, and Render Queue failures."
category: "Motion Graphics Automation"
tags: ["after-effects", "gemini", "expressions", "render-queue", "mogrt"]
---

# Compare the same composition frame

- **A title or graphic appears one frame early.** Compare display start, comp frame rate, layer in/out points, and the first output frame.
- **An expression errors after duplicating a comp.** Inspect the reported line and resolve the referenced layer or effect in the duplicate. Check the expression engine and use the match name where a script depends on a property identifier.
- **Preview and output disagree.** Compare comp, range, output module color settings, alpha representation, and viewer interpretation. Check whether a proxy was in use.
- **A render stops at one frame.** Note the first error, render a short range around it, and isolate the effect, nested comp, font, or source media involved.
- **A MOGRT control is missing in Premiere.** Check the exported template version and the primary comp's Essential Graphics controls, then test in the actual receiving build.
