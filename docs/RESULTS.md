# Results

## Latest run

Run date: 2026-12-29. The shared specification passed. Remotion, GSAP, Rive, HyperFrames, D3.js, and MapLibre GL JS each have a validated silent H.264 MP4: 1920 × 1080, 30 fps, 900 frames, 30 seconds. All six passed ffprobe metadata checks, full decode, and black-frame checks. Manim is `NOT RUN` because the available Python is 3.9 and Manim Community 0.22.1 requires Python 3.11+.

| Tool | Status | Successful render time (s) | File size (bytes) |
|---|---:|---:|---:|
| Remotion | VALIDATED | 17.17 | 2,452,128 |
| GSAP | VALIDATED | — | 2,054,643 |
| Rive CLI | VALIDATED | 43.97 | 1,891,065 |
| HyperFrames | VALIDATED | 13.42 | 4,651,082 |
| D3.js | VALIDATED | — | 2,605,659 |
| MapLibre GL JS | VALIDATED | — | 992,832 |
| Manim | NOT RUN | — | — |

The GSAP, D3, and MapLibre output files were already present and independently validated. Their latest rebuild attempts were blocked because macOS rejected the installed Rollup native module's code signature, so this run does not report a render time for those three. Their output files remain available for review.

Rive was built as an editable RML project using the official Rive CLI, uploaded to the account's Personal Files, and rendered to the same 900-frame contract. The local CLI render was used for the reported benchmark and is included in the repository. A second H.264 render completed in the subscribed Rive Cloud Renderer at 30 fps for 30 seconds; it remains available in the Rive file's **Completed** queue because the browser download did not produce a local workspace file.

The measured time includes the successful adapter command and technical validation where recorded. It depends on this machine and should not be treated as a cross-machine performance score. The contact sheets show scene layouts and timing samples. Weighted ranking remains withheld until a reviewer rates the outputs in [human-ratings-template.csv](../reports/human-ratings-template.csv).

Run `pnpm benchmark` after installing the requirements in [SETUP.md](SETUP.md). The latest report is [benchmark.md](../reports/benchmark.md), and the synchronized review page is [comparison.html](../reports/comparison.html).
