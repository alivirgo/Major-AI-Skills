---
name: remotion
description: "Build React videos with Remotion, edit frame-based timelines, validate render props, and troubleshoot Studio, CLI, server, or Lambda renders."
category: video-editing
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["remotion", "react-video", "render-cli", "deterministic", "lambda", "color"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Remotion

Use **Remotion 4.0.549** as the current reference. Check the project's lockfile before changing versions. Upgrade `remotion` and its `@remotion/*` packages together, pinning them to the same exact release. Run the locally installed CLI against the project's registered entry point. [Release notes](https://github.com/remotion-dev/remotion/releases/tag/v4.0.549) · [Upgrade guide](https://www.remotion.dev/docs/upgrading)

## Build the timeline

- Find the composition ID, entry point, frame rate, and duration before editing. A composition with `durationInFrames={120}` ends at frame 119. Inside a `Sequence`, `useCurrentFrame()` is local to that sequence. Pass the outer frame down explicitly when several layers need to share the same clock.
- Animate from frame values with `interpolate()` or `spring()`. Give random variations a stable seed per element. Use the frame in the seed only when a new value every frame is the intended effect. For smooth motion, interpolate between stable values.
- Use `staticFile()` with files in `public/`. Make sure fonts and remote media can load on the rendering worker. Resolve data that affects duration, dimensions, or props in `calculateMetadata()`. For component-level asynchronous work, pair each `delayRender()` handle with `continueRender()` on success or `cancelRender()` on failure.
- Keep Studio defaults representative of actual inputs. Input props replace default props shallowly. In 4.0.549 a composition schema checks merged props and warns on invalid input. Explicitly parse the merged props in `calculateMetadata()` when a bad input must stop the render. [Props and schemas](https://www.remotion.dev/docs/schemas) · [Render holds](https://www.remotion.dev/docs/use-delay-render)

## Verify the rendered file

Render stills with the actual input props at the first frame, a transition or cut, and the last valid frame. Then render a short video across the difficult section to check motion and audio sync. Keep the browser, fonts, and scale consistent when comparing frames. Compare media playback in the recipient's player when changing codec, color space, or pixel format.

For server jobs, reuse the bundle when rendering several inputs for the same revision. Pass the same input props to `selectComposition()` and `renderMedia()` so render-time metadata matches the job. Start with a local render before debugging Lambda. Check the deployed site and function versions, region, resource limits, and worker logs. Retain the render ID and confirm the output file before reporting completion. [Composition selection](https://www.remotion.dev/docs/renderer/select-composition) · [Render API](https://www.remotion.dev/docs/renderer/render-media)

See [CLI and render examples](gpt.md) for a complete composition and [visual diagnostics](gemini.md) when Studio and the encoded result disagree.
