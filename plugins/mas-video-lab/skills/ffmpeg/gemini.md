---
title: "FFmpeg diagnostics"
description: "Trace stream, timing, color, and audio failures with ffprobe and short renders."
category: "Multimedia Transcoding & Stream Processing Engine"
tags: ["ffmpeg", "video-diagnostics", "filtergraphs", "gemini", "artifact-analysis", "deinterlacing"]
---

# Compare source and output

- **The output opens with a still image.** Check the input stream's attached-picture disposition and the selected video stream.
- **Audio goes missing or changes language.** Compare the mapped stream indexes, language tags, default dispositions, and target-container codec support.
- **Audio slowly drifts.** Compare timestamps, durations, edit lists, and frame cadence before applying a constant offset or resampling.
- **One cut starts early.** Compare decode timestamps and nearby keyframes. Check whether the command used stream copy.
- **Video looks washed out or levels clip.** Compare color primaries, transfer, matrix and range. Inspect decoded frames in the same player or color pipeline before changing tags.
