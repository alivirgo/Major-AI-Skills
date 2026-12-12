---
name: adobe-premiere-pro
description: "Edit and troubleshoot Adobe Premiere timelines, automate sequence markers with UXP, and prepare Premiere XML, AAF, EDL, or Adobe Media Encoder deliveries."
category: video-editing
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["premiere-pro", "uxp", "extendscript", "ame", "fcpxml", "aaf", "edl", "productions"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Adobe Premiere

Use **Premiere 27.0.1** as the current reference. Check the editor's installed build and Adobe Media Encoder build before changing a shared workflow. Premiere 27 moves grading into Color Mode. Existing Lumetri Color effects are edited in Properties, and input, working, and output color settings live in Color Management. [Desktop release notes](https://helpx.adobe.com/premiere/desktop/whats-new/release-notes.html) · [Color Mode](https://helpx.adobe.com/premiere/desktop/correct-color/color-mode-fundamentals/color-mode-basics.html)

## Identify the cut before editing

- Confirm the project and sequence, especially in a Production with several open projects. Check sequence start timecode, frame rate, and the requested range before moving edits or adding markers. Record whether the supplied positions are source timecode, displayed sequence timecode, or elapsed time from the first sequence frame. Drop-frame timecode changes how frames are numbered.
- For batch edits, run one change on a duplicate sequence or project and check it against the reference cut. Confirm the intended track and whether inserts may ripple other tracks. Preserve deliberately locked tracks and existing marker owners.
- If media is offline, identify one original by filename, media start, duration, or reel metadata before using Link Media across a folder. Check the original and proxy separately. Duplicate camera filenames can appear to relink successfully while pointing to the wrong take.

## Script the host that will run it

Use `require("premierepro")` inside a UXP panel for new automation. Check the minimum version of each method against the Premiere host declared in the manifest. Maintain ExtendScript separately when the installed workflow still uses JSX. Read the API signature rather than assuming a method is asynchronous from its name. For project edits built from Actions, keep action creation and the undoable transaction within `project.lockedAccess`. Complete file reads, prompts, and asynchronous lookups before taking the lock. Check the transaction's Boolean result. [UXP API reference](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/)

## Choose a handoff the recipient can open

| Deliverable | Check before handoff |
| --- | --- |
| Final Cut Pro XML | Premiere exports the Final Cut Pro 7 XML dialect. Modern Final Cut Pro uses a different format and needs conversion. Check Premiere's translation log and compare the imported cut against a reference video. |
| AAF | Agree on sample rate, embedded or separate media, and handle length with sound editorial. Check clip timing and media links in the receiving application. |
| EDL | Agree on track and reel-name conventions. Treat the EDL as a cut list and send a reference video for picture details that need to survive the handoff. |
| Export preset or AME queue | Confirm exact codec and container, source range, audio channel layout, captions, and output color space. A queued job still needs to finish before the file can be checked. |

After rendering, open the result and compare the first and last intended frames, sync, and channel mapping. Check captions and color metadata when required by delivery. [Adobe XML export](https://helpx.adobe.com/my_en/premiere/desktop/render-and-export/export-files/export-a-project-as-a-final-cut-pro-xml-file.html) · [Adobe AAF export](https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-aaf-files.html)

See [UXP markers and export](gpt.md) for implementation details and [timeline and export diagnostics](gemini.md) for visual troubleshooting.
