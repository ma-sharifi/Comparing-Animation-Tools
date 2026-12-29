# Setup and environment notes

## Required baseline

| Requirement | Purpose | Version guidance |
|---|---|---|
| Node.js | TypeScript, Remotion, browser adapters | 22.19+; Node 24 is also suitable |
| pnpm | Locked JavaScript dependencies | 11.25.0 declared in package metadata |
| FFmpeg + ffprobe | Encode browser frame sequences and validate videos | Install from Homebrew (`brew install ffmpeg`) |
| Chrome for Testing | Deterministic browser capture | Install pinned browser using Remotion/HyperFrames browser ensure commands |
| Python | Manim renderer | 3.11+; Manim CE 0.22.1 |
| Cairo / Pango / FFmpeg libs | Manim native rendering prerequisites | Follow Manim Community macOS installation guide |

## Install

```sh
pnpm install
pnpm exec remotion browser ensure
pnpm exec hyperframes browser ensure
python3 -m venv .venv
source .venv/bin/activate
python -m pip install 'manim==0.22.1'
pnpm validate
```

Manim native dependencies may require `brew install cairo pango ffmpeg` before pip installation. If HyperFrames' browser ensure command is absent for the locked CLI version, follow its official CLI installation guide and record the actual browser version in the benchmark report.

## Environment inventory

Initial inspection found Node v24.24.0 and pnpm 11.25.0 but no FFmpeg/ffprobe or Manim. FFmpeg 9.1 and the pinned Chrome were subsequently installed for this benchmark run. Manim is still unavailable (the preinstalled Python is 3.9). The official Rive CLI 1.16.0 is installed and authenticated to the benchmark workspace, and the project is pushed to the account's Personal Files. Browser sign-in to the Rive editor is required for editor-based MP4 export. Remotion, browser capture, HyperFrames, and the Rive CLI have been exercised locally.
