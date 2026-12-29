# Comparing Animation Tools

A reproducible benchmark for rendering the same 30-second educational film, **How the Persian Empire Expanded**, with programmatic animation tools.

## Shared render contract

- 1920 × 1080, 30 fps, 900 frames, H.264 MP4, 16:9.
- Six fixed scenes and a common frame-indexed timeline.
- Shared location, territory, and route data, palette, typography, texture, illustrations, and wording.
- Historical scope: approximate Achaemenid imperial extent around 500 BCE. The polygon and route lines are labeled interpretive schematics, not modern political borders or surveyed ancient boundaries. Sources and caveats are listed in [assets/references.md](assets/references.md).
- The baseline is silent, so all implementations compare the same picture without introducing unmatched audio.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the adapter contract and [docs/DECISIONS.md](docs/DECISIONS.md) for design decisions.

## Quick start (macOS)

Requirements: Node.js 22.19 or newer, pnpm 11, Python 3.11+ for Manim, FFmpeg/ffprobe, and a working local Chrome/Chromium install. Install FFmpeg with `brew install ffmpeg`; install Node and Python using your preferred version manager. Then:

```sh
pnpm install
pnpm validate
pnpm benchmark
```

The benchmark runs adapters independently and records a per-tool status. It writes JSON/Markdown reports and a static HTML dashboard under `reports/`. Run an adapter with `pnpm render:remotion`, `pnpm render:gsap`, `pnpm render:rive`, `pnpm render:manim`, `pnpm render:hyperframes`, `pnpm render:d3`, or `pnpm render:maplibre`.

Remotion may need its pinned browser installed on first use: `pnpm exec remotion browser ensure`. HyperFrames similarly documents `pnpm exec hyperframes browser ensure`. The Rive adapter uses the official Rive CLI to build and verify an editable native project, capture frames, and encode the benchmark MP4. The project is also pushed to the Rive account's Personal Files; see [the Rive adapter notes](implementations/rive/README.md). The subscribed editor supports an additional MP4 export path.

## Results

Latest outputs: 2026-12-29. Six adapters have validated silent H.264 videos at 1920 × 1080, 30 fps, and 900 frames. Each is 30 seconds long and passed full decode and black-frame checks. The Rive render was built from the uploaded native Rive project. A second H.264 render also completed in the subscribed Rive Cloud Renderer and is available in that file's **Completed** queue.

| Tool | Status | Elapsed | Output size |
|---|---:|---:|---:|
| Remotion | VALIDATED | 17.17 s | 2,452,128 bytes |
| GSAP | VALIDATED | — | 2,054,643 bytes |
| HyperFrames | VALIDATED | 13.42 s | 4,651,082 bytes |
| D3.js | VALIDATED | — | 2,605,659 bytes |
| MapLibre GL JS | VALIDATED | — | 992,832 bytes |
| Manim | NOT RUN | — | — |
| Rive CLI | VALIDATED | 43.97 s | 1,891,065 bytes |

Manim could not run because this machine has Python 3.9 while Manim Community 0.22 requires Python 3.11+. The latest full rerun could not rebuild GSAP, D3, and MapLibre because macOS rejected the installed Rollup native module's code signature. Their existing MP4s passed the independent output validator; render time is blank for those rows. Render times shown are machine-specific.

The weighted ranking is withheld until a reviewer rates the outputs in [reports/human-ratings-template.csv](reports/human-ratings-template.csv). Open [reports/comparison.html](reports/comparison.html) to review synchronized videos and contact sheets. Full details are in [docs/RESULTS.md](docs/RESULTS.md).

The benchmark pins current stable releases reviewed 2026-12-29: Remotion 4.0.552, GSAP 3.15.1, D3 7.9.2, MapLibre GL JS 6.23.1, and HyperFrames 0.10.81. See [assets/references.md](assets/references.md) for reference links and licensing notes.

## Add a tool

Create an independent directory in `implementations/`, implement the common 900-frame specification and `setBenchmarkFrame(frame)` contract for browser renderers (or a native frame-indexed scene for non-browser tools), use only local shared assets, add an individual pnpm command, then add its invocation and status handling to `scripts/benchmark.ts`. Keep frame capture deterministic, save logs beside output, and document native editing or licensing limitations. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## AI video track

Generative providers are an optional, separate track. API access is disabled in core runs. Configure credentials only in local environment variables based on `.env.example`; record provider, exact model/version, seed if supported, prompt, reference-image hashes, settings, duration, and billed cost. Preserve raw outputs and mark nondeterminism. No provider is called by `pnpm benchmark`.
