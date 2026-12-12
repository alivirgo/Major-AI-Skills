---
title: "Remotion CLI and render examples"
description: "Render a Remotion 4.0.549 composition from validated props and check still and video output."
category: "Video / Remotion"
tags: ["remotion", "react", "render-cli", "deterministic"]
---

# Remotion CLI and render examples

## Render a title card with validated props

In a project with React, `remotion@4.0.549`, and `@remotion/cli@4.0.549`, save this as `src/index.tsx`. Use `npx remotion add zod` to install the Zod version required by the CLI (`4.6.7` for this release). If the project already registers a root, add the composition to that root instead.

```tsx
import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  registerRoot,
  useCurrentFrame,
} from "remotion";
import { z } from "zod";

const fps = 30;
const schema = z.object({
  title: z.string().trim().min(1).max(40),
  seconds: z.number().int().min(1).max(10),
});

type TitleCardProps = z.infer<typeof schema>;

function TitleCard({ title }: TitleCardProps) {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [0, 12], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#122018",
        color: "#f2f5e8",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: 44, margin: 0, transform: `translateY(${lift}px)` }}>
        {title}
      </h1>
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <Composition
      id="TitleCard"
      component={TitleCard}
      schema={schema}
      defaultProps={{ title: "Field Notes", seconds: 2 }}
      width={640}
      height={360}
      fps={fps}
      durationInFrames={2 * fps}
      calculateMetadata={({ props }) => {
        const validated = schema.parse(props);
        return { props: validated, durationInFrames: validated.seconds * fps };
      }}
    />
  );
}

registerRoot(Root);
```

Save `{"title":"Site Survey","seconds":3}` to `props.json` in the project root. The requested composition runs for 90 frames, with the last valid still at frame 89.

```sh
npx remotion compositions src/index.tsx
npx remotion still src/index.tsx TitleCard out/title-card.png --props=props.json --frame=89
npx remotion render src/index.tsx TitleCard out/title-card.mp4 --props=props.json --codec=h264 --pixel-format=yuv420p --color-space=bt709 --image-format=png
```

Check that the title and dimensions match, then inspect the MP4's duration, frame rate, and color tags. The command uses PNG intermediate frames to avoid introducing JPEG compression before encoding. A negative test with `seconds: 0` in the props file should fail before producing the requested output. Use a separate path for a candidate frame so the baseline remains available for visual comparison. For production work, bundle and load the intended font so it is available wherever the job runs. [Passing props](https://www.remotion.dev/docs/passing-props) · [CLI rendering](https://www.remotion.dev/docs/cli/render)

## Move the same job to a render worker

With the Node APIs, run `bundle({entryPoint})` once per revision. Give both `selectComposition({serveUrl, id, inputProps})` and `renderMedia({serveUrl, composition, inputProps, codec, outputLocation})` the same inputs. Use the returned composition metadata to check duration and size before encoding. Pin the browser and media dependencies for repeatable jobs. For Lambda, begin with the same composition and props and look up the existing deployment before choosing memory, timeout, or frame partitioning. [Renderer reference](https://www.remotion.dev/docs/renderer/render-media) · [Lambda render reference](https://www.remotion.dev/docs/lambda/rendermediaonlambda)
