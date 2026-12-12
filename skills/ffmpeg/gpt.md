---
title: "FFmpeg encode and verify"
description: "Inspect an input and encode an SDR MP4 with explicit stream selection."
category: "Multimedia Transcoding & Stream Processing Engine"
tags: ["ffmpeg", "python-transcoding", "async-worker", "gpt-codex", "video-pipeline", "stream-processing"]
---

# Produce an SDR review MP4

Use this recipe for an ordinary SDR source with one intended video stream and an optional first audio stream. It needs a build with `libx264`. `0:V:0` skips attached pictures. If the desired audio is commentary-free, stereo, or a specific language, confirm the stream index before mapping.

~~~sh
ffprobe -v error -show_streams -show_format -of json input.mov
ffmpeg -n -i input.mov -map 0:V:0 -map '0:a:0?' \
  -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart review.mp4
ffprobe -v error -show_streams -show_format -of json review.mp4
~~~

Check duration, expected stream count, language or channel layout, and whether the MP4 plays in the receiving tool. For a batch acceptance check, decode the output to expose stream errors without producing a second file:

~~~sh
ffmpeg -v error -xerror -i review.mp4 -map 0:V:0 -map '0:a:0?' -f null -
~~~

Only add a resize, frame-rate conversion, or tone-map step when the delivery calls for it. [FFmpeg CLI reference](https://ffmpeg.org/ffmpeg.html)
