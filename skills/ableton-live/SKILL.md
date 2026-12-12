---
name: ableton-live
description: "Work with Ableton Live sets, Max for Live and control surfaces, and troubleshoot clip launching, routing, Link, and export."
category: music
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ableton-live", "midi-remote-scripts", "max-for-live", "abletonosc", "ableton-link", "audio-dsp", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Ableton Live

Use **Live 12.4.17** as the current stable reference. Note the edition, installed Max build, and whether the set runs on desktop Live or Push in standalone mode. The 12.4 line adds Link Audio, and 12.4.17 fixes initialization for some Audio Units. Check the installed build before changing a set to work around a plug-in that will not initialize. [Live 12 release notes](https://www.ableton.com/en/release-notes/live-12/)

- Establish which view controls playback. Session clips can override Arrangement playback on their tracks. Check the clip slot, launch quantization, and Back to Arrangement state before moving clips or rewriting automation.
- Use MIDI mapping for a few fixed controller actions and Max for Live's documented Live Object Model for set-aware devices. Inspect the target track, clip slot, or parameter before issuing a write. Re-resolve paths after edits that change track or device order. Treat Python control-surface internals as specific to the installed Live build.
- Treat AbletonOSC as an installed third-party control surface. Check its message reference and listener settings. Start with a read on the local machine before sending any transport, clip, or mixer commands.
- Distinguish Link tempo and phase from start/stop sync and Link Audio routing. Check the specific settings on both peers. For an export, verify the requested track selection, range, sample rate, and return or master effects in the rendered file.

[Live API example](gpt.md) · [Set diagnostics](gemini.md)
