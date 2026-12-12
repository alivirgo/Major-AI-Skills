---
title: "Remotion visual diagnostics"
description: "Diagnose timing, font, media, and color differences between Remotion Studio, stills, and rendered video."
category: "Video / Remotion"
tags: ["remotion", "visual-regression", "fonts", "color"]
---

# Remotion visual diagnostics

Match the composition ID, props, frame index, browser, and scale before comparing images. Record whether the evidence came from Studio, a CLI still, or a decoded frame of the final video. For a jump at a cut, inspect the frames immediately before and after it.

| What you see | Check next |
| --- | --- |
| A layer begins early, late, or one frame off | Trace nested `Sequence` offsets and durations. Compare the local frame inside the affected sequence with the absolute composition frame. |
| Text wraps differently on a worker | Check the actual loaded font family, weight, and glyph coverage. Compare the same browser build and viewport, and verify that the font load completed before capture. |
| Particles or positions change between renders of the same frame | Compare two stills at that exact frame. Check seeds, wall-clock reads, animated CSS, and any state that depends on earlier frames being rendered in order. |
| A still is correct but video has a color shift | Compare the decoded video in a color-managed viewer. Inspect the render color space, pixel format, and color metadata before adjusting CSS or regrading source assets. |
| The renderer hangs before a frame is saved | Find the pending `delayRender` label or media error in the log. Check the failing fetch, font, or media URL from the worker. Retest that frame after resolving the blocked resource. |
| Preview plays smoothly but a rendered cut drops or repeats media | Capture a short range around the cut. Inspect source frame rate, trim offsets, and seek behavior before changing the composition frame rate. |

Use a pair of stills for layout problems and a short rendered clip for motion, codec, or audio problems. Keep the same props file for both. [Remotion quality guide](https://www.remotion.dev/docs/quality)
