# Benchmark architecture

## Goal

Render one fixed 30 second, 1920 × 1080, 30 fps educational animation through independent animation systems. Shared JSON and asset files are the source of truth; each adapter maps the same scene state and frame clock to its native API. Outputs and measurements remain traceable to a commit, tool version, and machine.

## Rendering contract

- 900 frames, numbered 0–899; the last sample is 29.9667 seconds.
- Six scene intervals are half-open: [0,120), [120,270), [270,480), [480,660), [660,810), [810,900).
- All animation is a pure function of integer frame number. Wall-clock time, random values, and network map tiles are forbidden in reproducible renders.
- Shared GeoJSON uses WGS84 longitude/latitude. The map is a stylized historical schematic, not modern political borders. Camera targets, scene beats, colors, text, and route geometry are shared data.
- Territory boundaries and routes are explicitly interpretive reconstructions of the Achaemenid Empire around 500 BCE. They are not claims of surveyed borders or a single universally agreed boundary.
- All native renders target H.264 MP4, 1920 × 1080, 30 fps, 900 frames. Audio is omitted in the baseline so every renderer has the same silent picture master.

## Layers

1. **Specification** — `data/storyboard.json`, `timeline.json`, `locations.json`, `territories.geojson`, `routes.geojson`, and `design-tokens.json` define content, geographic inputs, timing, layout, and style.
2. **Shared assets** — `assets/` contains locally stored source material and provenance. No renderer may fetch remote imagery or fonts at render time.
3. **Implementations** — independent adapters under `implementations/` consume the common specification. The first common scene implementation is SVG/HTML; subsequent adapters must preserve the frame contract and use native scene/timeline features where suitable.
4. **Orchestration** — `scripts/` validates inputs, runs adapters independently, captures logs and timings, probes outputs, creates contact sheets, computes image metrics, and writes reports. A single failure is recorded as `NOT RUN` or `FAILED` without stopping other adapters.
5. **Evidence** — `outputs/` stores rendered media and raw logs; `reports/` contains machine-readable metrics, methodology, contact sheets, and a static comparison dashboard. Generated media is reproducible and is not source.

## Adapter contract

Each implementation exposes a command that accepts the shared data root and an output path. It must report its exact dependency/runtime versions, render time, and any unmeasurable resource metrics. A render is eligible for comparison only after ffprobe confirms codec, dimensions, frame rate, duration, and frame count, and image checks find no missing/corrupt frames. Browser systems use a fixed local clock and fixed viewport. MapLibre uses local GeoJSON and no basemap service.

## Implementations and limits

- **Remotion**: React/TypeScript composition and frame-driven `useCurrentFrame`; `@remotion/renderer` produces MP4.
- **GSAP**: SVG scene with a GSAP timeline; for deterministic capture, seek to a precise time for each frame and encode the resulting sequence. Browser real-time recording is not accepted as deterministic output.
- **D3**: D3 geographic projection and paths with the same SVG scene. Frame state is calculated from the shared clock, with a deterministic browser capture path.
- **MapLibre GL JS**: local style and GeoJSON, with camera state and feature visibility calculated by frame. WebGL output must be captured at fixed frame steps. No modern boundary source is substituted for historical territory data.
- **Manim**: Python `Scene` with frame-indexed transitions, SVG/vector map features, and Cairo/OpenGL rendering as installed.
- **HyperFrames**: HTML/CSS/JavaScript composition using its deterministic render CLI. Its availability and current CLI will be pinned and verified in setup.
- **Rive**: Rive is principally an interactive authored animation format. The Rive editor is required to author native `.riv` source; video export is a paid editor feature. If no native source can be authored in this environment, the adapter is marked as a documented alternative/`NOT RUN`; an SVG or runtime file will not be misrepresented as editable Rive source.

## Benchmark data flow

`spec validation → per-adapter build/render (isolated result) → ffprobe/ffmpeg validation → contact sheets and sampled-frame metrics → aggregate JSON/Markdown/HTML`. Visual metric values are automated evidence, not a substitute for human ratings. Human judgments are entered using a separate CSV template. Missing values are null with a reason; unavailable renderers are never assigned zero scores.

## Reproducibility and licensing

Exact package versions are pinned in the lockfile. Runtime/browser versions and external executable versions are recorded. API video generation is an optional separate track and is never part of `pnpm benchmark`; no paid calls happen without explicit user configuration. Fonts, textures, and illustrations must carry local license/provenance notes. The historical reference list is in `assets/references.md`.

## Phased implementation plan

1. Establish source-of-truth data, asset provenance, architecture and decision log.
2. Build the Remotion and GSAP reference renders and align their sampled frames.
3. Add Manim, D3 and MapLibre adapters.
4. Add HyperFrames and document the Rive authoring/export boundary.
5. Add optional provider interfaces without credentials or network calls.
6. Add robust orchestration, validation, metrics and dashboard.
7. Run every feasible local renderer, record blockers, and report only validated results.
