# Benchmark methodology

## Controlled inputs

All renderers use the same six scenes, integer frame timing, assets, fonts, map data, text, palette, location coordinates, and route geometry. Browser captures use a fixed 1920 × 1080 viewport and call the frame adapter directly for frames 0 through 899. Network tiles and runtime clocks are prohibited. The baseline uses no audio.

## Technical validation

The target is 900 frames at 30/1 fps, 1920 × 1080, H.264 video in MP4. ffprobe must report the expected dimensions, frame rate, duration, and codec. Decode every frame to detect corrupt frames; sample representative frames at 0, 2, 4, …, 28 seconds and frame 899. Detect black frames and compare actual cut timing to the scene boundaries. Capture a 6 × 3 contact sheet at those 18 samples. When FFmpeg is installed, add SSIM and PSNR for matching sampled frames against the accepted reference render. These metrics measure pixel similarity, not aesthetic quality or historical truth.

## Scoring

Only successful, validated outputs are eligible. Report raw measurements separately from subjective ratings. Proposed weights: visual/storyboard 40%; technical/reliability 25%; developer experience 20%; operational suitability 15%. Within visual/storyboard, report storyboard fidelity, smoothness, consistency, typography, geographic accuracy and transitions individually. Within technical, report render wall time, frames per second, memory where measurable, output size, exact specs and failure rate. Developer experience and operational ratings require human CSV input and cite the evaluator and date. Missing data remains null with an explanation; it is not imputed as zero. The weighted total is withheld when a required dimension has no evidence.

Never select a production tool from render speed or file size alone. An overall recommendation requires validated comparable renders and human review.
