# Rive adapter

## Project and account upload

The editable native Rive project is in [`project/`](project/). It contains a 1920 × 1080 artboard and a 900-frame, 30 fps one-shot animation matching the shared benchmark storyboard. The project is uploaded to the Rive account's Personal Files as `persian_empire_benchmark` (file ID `2828761`, workspace ID `1776636`). The `rive.yaml` file records the account project and file IDs.

The project is authored as Rive Markup Language (RML), which the official Rive CLI converts to its native editable `.riv` format. It includes a custom Montserrat font and its OFL license. The Rive project can be opened in the Rive editor from the account's Personal Files.

## Local benchmark render

The adapter verifies the native project, captures its animation frames through the official Rive CLI, and encodes a silent H.264 MP4 using FFmpeg:

```sh
pnpm render:rive
```

The captured output is `outputs/rive/persian-empire.mp4`. The standard benchmark validates codec, dimensions, frame rate, duration, audio, decode, and black frames. The CLI capture path is useful for reproducible local renders. The subscribed Rive editor also supports MP4 export; use it when the benchmark calls for the editor-export path.

`build-scene.ts` regenerates the source geometry SVG from the shared territory and location data. If those shared inputs change, regenerate the SVG and update the corresponding RML map layers in `project/scene.rml` before rendering.
