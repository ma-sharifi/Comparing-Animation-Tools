# Rive adapter

## Project and account upload

The editable native Rive project is in [`project/`](project/). It contains a 1920 × 1080 artboard and a 900-frame, 30 fps one-shot animation matching the shared benchmark storyboard. The project is uploaded to the Rive account's Personal Files as `persian_empire_benchmark` (file ID `2828761`, workspace ID `1776636`). The `rive.yaml` file records the account project and file IDs.

The project is authored as Rive Markup Language (RML), which the official Rive CLI converts to its native editable `.riv` format. It includes a custom Montserrat font and its OFL license. The Rive project can be opened in the Rive editor from the account's Personal Files.

## Local benchmark render

The adapter verifies the native project, captures its animation frames through the official Rive CLI, and encodes a silent H.264 MP4 using FFmpeg:

```sh
pnpm render:rive
```

The captured output is `outputs/rive/persian-empire.mp4`. The standard benchmark validates codec, dimensions, frame rate, duration, audio, decode, and black frames. The CLI capture path is useful for reproducible local renders.

## Subscribed editor export

The animation was also rendered in the signed-in Rive editor Cloud Renderer as H.264 at 30 fps for 30 seconds. It is available in the file's Render Queue under **Completed**. The browser's download did not save a local copy into the workspace, so the committed MP4 above is the independently validated CLI render.

`build-scene.ts` regenerates the source geometry SVG from the shared territory and location data. If those shared inputs change, regenerate the SVG and update the corresponding RML map layers in `project/scene.rml` before rendering.
