#!/usr/bin/env python3
"""Compute pairwise FFmpeg SSIM/PSNR for two validated video outputs."""
import argparse
import json
import re
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("first", type=Path)
parser.add_argument("second", type=Path)
parser.add_argument("--output", type=Path, default=Path("reports/pairwise-comparison.json"))
args = parser.parse_args()
results = {}
for metric in ("ssim", "psnr"):
    cmd = ["ffmpeg", "-hide_banner", "-i", str(args.first), "-i", str(args.second), "-lavfi", f"[0:v][1:v]{metric}", "-f", "null", "-"]
    result = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if result.returncode:
        raise SystemExit(result.stderr)
    match = re.search(rf"{metric.upper()}[^\n]*", result.stderr)
    results[metric] = match.group(0).strip() if match else None
args.output.parent.mkdir(parents=True, exist_ok=True)
args.output.write_text(json.dumps({"first": str(args.first), "second": str(args.second), "metrics": results, "interpretation": "Pixel similarity is not a substitute for human visual or historical assessment."}, indent=2) + "\n")
print(args.output)
