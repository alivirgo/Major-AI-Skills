---
title: "Premiere UXP markers and export"
description: "Add frame-accurate chapter markers and hand off exports with Adobe Premiere 27 UXP."
category: "Professional NLE Automation"
tags: ["premiere-pro", "uxp", "markers", "ame", "aaf"]
---

# Premiere UXP markers and export

## Add sequence chapter markers

Call this from a UXP panel after the editor has selected and confirmed the target timeline. Test on a duplicate first. Each input row has a nonnegative integer `frame` measured from the start of the sequence and a `name`. For example, `[{ frame: 0, name: "Opening" }]` places a chapter at the first frame even when the displayed start timecode is 01:00:00:00. The sequence frame-rate getter requires Premiere 26.2 or later.

```javascript
const ppro = require("premierepro");

async function addChapterMarkers(chapters) {
  const project = await ppro.Project.getActiveProject();
  if (!project) throw new Error("Open a project first.");

  const sequence = await project.getActiveSequence();
  if (!sequence) throw new Error("Select the target sequence.");

  const settings = await sequence.getSettings();
  const rate = settings.getVideoFrameRate();
  const end = await sequence.getEndTime();
  const markers = await ppro.Markers.getMarkers(sequence);
  const chapterType = ppro.Marker.MARKER_TYPE_CHAPTER;
  const requested = new Map();

  for (const { frame, name } of chapters) {
    if (!Number.isSafeInteger(frame) || frame < 0 ||
        typeof name !== "string" || !name.trim()) {
      throw new Error("Each chapter needs a nonnegative frame and a title.");
    }

    const start = ppro.TickTime.createWithFrameAndFrameRate(frame, rate);
    if (start.seconds >= end.seconds) {
      throw new Error(`Chapter frame ${frame} is outside the sequence.`);
    }
    if (requested.has(start.ticks)) {
      throw new Error(`More than one chapter was supplied for frame ${frame}.`);
    }
    requested.set(start.ticks, { start, title: name.trim() });
  }

  let added = 0;
  project.lockedAccess(() => {
    const alreadyPresent = new Set();
    for (const marker of markers.getMarkers([chapterType])) {
      const ticks = marker.getStart().ticks;
      const chapter = requested.get(ticks);
      if (!chapter) continue;

      if (marker.getName() !== chapter.title) {
        throw new Error(`A different chapter already exists at ${chapter.start.seconds}s.`);
      }
      alreadyPresent.add(ticks);
    }
    for (const ticks of alreadyPresent) requested.delete(ticks);

    if (requested.size === 0) return;
    const applied = project.executeTransaction((compound) => {
      for (const { start, title } of requested.values()) {
        const action = markers.createAddMarkerAction(
          title, chapterType, start, ppro.TickTime.TIME_ZERO, ""
        );
        compound.addAction(action);
      }
    }, "Add sequence chapter markers");

    if (!applied) throw new Error("Premiere rejected the marker transaction.");
    added = requested.size;
  });

  return added;
}
```

After the operation, inspect the chapter type and frame positions in the sequence's Markers panel. Repeat with the same input to check that nothing is added twice, then verify that one Undo removes the batch from the first run.

For a displayed timecode list in Premiere 27, use `TickTime.timecodeToTime` with the sequence's frame rate and `getSequenceVideoTimeDisplayFormat()`. Convert the sequence start timecode using the same settings and subtract it from each absolute label before turning the offset into a frame number. For decimal seconds from a web chapter list, choose an explicit frame rounding rule. [Markers](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/markers) · [TickTime](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/ticktime)

## Export or queue

- For AME, get the manager with `EncoderManager.getManager()` and confirm `isAMEInstalled`. Use `exportSequence` with the selected sequence, `Constants.ExportType.QUEUE_TO_AME`, a fresh output path, a readable `.epr` path, and the requested full-sequence setting. Check the result and verify the queue row. Start the batch separately when requested. This can also start other pending jobs in AME.
- Track completion for the specific job or verify it in the AME queue. Check the output file afterward. Keep job errors with the destination and preset so a retry can target the failed job.
- For file interchange, use `ProjectConverter.exportAsFinalCutProXML` or `exportAAF` on builds that expose those methods. Check the Boolean result, then inspect the translation or import in the receiving application. Use read-only preflight checks or manual export if the installed host lacks the needed API.

[EncoderManager](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/encodermanager) · [ProjectConverter](https://developer.adobe.com/premiere-pro/uxp/ppro-reference/classes/projectconverter)
