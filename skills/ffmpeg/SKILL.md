---
name: ffmpeg
description: "Inspect media with ffprobe and use FFmpeg to select streams, transcode, trim, normalize audio, and verify deliverables."
category: cross-platform
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ffmpeg", "ffprobe", "hls", "nvenc", "colorspace", "hdr", "batch", "deterministic"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# FFmpeg

Use **FFmpeg 9.1** as the current reference. Check `ffmpeg -version`, `ffprobe -version`, and the build's encoders or filters before choosing a command. A package may omit `libx264` or a hardware encoder. [FFmpeg releases](https://ffmpeg.org/download.html)

- Inspect input streams, dispositions, sample aspect ratio, timestamps, audio layout, and color tags. Pick streams explicitly with `-map`. An attached poster can look like a video stream in automatic selection.
- Use `-c copy` for container changes only when the target accepts the selected codecs. Stream-copy trims follow packet and keyframe constraints. Decode and re-encode when the cut must start on a specific frame.
- Input options go before the matching `-i`. Output options apply to the next output. Use a new destination and `-n` in batch jobs where overwriting a prior render would be costly.
- Treat color conversion and metadata tagging as separate operations. For rotated, anamorphic, variable-frame-rate, or HDR footage, inspect the specific source before choosing scaling, CFR, or tone mapping. Verify appearance in the target player.
- For loudness normalization, use the requested standard and measure the output. For a predictable offline result, run `loudnorm` analysis first, then feed the measured values to the second pass. Check channel layout and true peak along with integrated loudness.

See [an encode and probe recipe](gpt.md) and [failure diagnostics](gemini.md).
