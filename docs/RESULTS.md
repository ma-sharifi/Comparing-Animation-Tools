# Results

The initial environment had no FFmpeg/ffprobe and no Manim executable. FFmpeg 9.1 and the pinned browser were installed during implementation. Remotion, GSAP, D3, MapLibre, and HyperFrames have source adapters and have produced 30-second H.264 outputs in the current workspace. Manim remains unavailable because the installed Python is 3.9; Manim Community 0.22.1 needs Python 3.11+. Rive remains `NOT RUN` because no editable `.riv` source/editor session is available.

## Latest machine run

Run date: 2026-12-29. The shared specification passed. Each rendered output was checked with ffprobe and a full decode; all five report H.264, 1920 × 1080, 30/1 fps, 900 frames, 30.0 seconds, no audio, and no black intervals.

| Tool | Status | Elapsed run time | File size |
|---|---:|---:|---:|
| Remotion | VALIDATED | 16.05 s | 2,452,128 bytes |
| GSAP | VALIDATED | 48.03 s | 2,054,643 bytes |
| HyperFrames | VALIDATED | 12.73 s | 4,651,082 bytes |
| D3.js | VALIDATED | 47.96 s | 2,605,659 bytes |
| MapLibre GL JS | VALIDATED | 47.26 s | 992,832 bytes |
| Manim | NOT RUN | — | — |
| Rive | NOT RUN | — | — |

The elapsed values include the adapter command and technical validation; they are machine-specific and not standalone render-engine benchmarks. The contact sheets show the scene layouts and timing samples. A provisional technical recommendation is **Remotion** for reusable educational production: it delivered the specified frame contract, has frame-based components and scene sequencing, and is straightforward to extend with the shared typed React system. HyperFrames had the shortest measured command time, but the output differences and missing human ratings prevent an overall winner claim. The weighted score remains withheld until a reviewer rates the contact sheets and videos using the CSV template.

Run `pnpm benchmark` after installing requirements in [SETUP.md](SETUP.md). It writes the latest machine run to `reports/benchmark.json`, `reports/benchmark.md`, `reports/comparison.html`, and contact sheets. A missing output is reported as `NOT RUN`; it is never scored as zero. The recommendation remains provisional until human ratings and scene review are recorded.
