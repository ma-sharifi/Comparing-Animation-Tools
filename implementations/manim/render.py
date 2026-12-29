from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "outputs/manim"
OUT.mkdir(parents=True, exist_ok=True)
assets = OUT / "assets"
assets.mkdir(parents=True, exist_ok=True)
texture = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(ROOT / "assets/textures/parchment.svg"), "-frames:v", "1", "-update", "1", str(assets / "parchment.png")], check=False)
if texture.returncode:
    raise SystemExit("FFmpeg could not rasterize the shared parchment SVG for Manim")
cmd = ["manim", "--renderer", "cairo", "-qh", "--format", "mp4", "-r", "1920,1080", "--fps", "30", "--media_dir", str(OUT), "-o", "persian-empire", str(ROOT / "implementations/manim/persian_empire.py"), "PersianEmpire"]
result = subprocess.run(cmd, cwd=ROOT, check=False)
if result.returncode:
    raise SystemExit(result.returncode)
candidates = [p for p in OUT.rglob("*.mp4") if p.stem == "persian-empire"]
if not candidates:
    raise SystemExit("Manim finished without an MP4 named persian-empire")
shutil.copy2(max(candidates, key=lambda p: p.stat().st_mtime), OUT / "persian-empire.mp4")
print(OUT / "persian-empire.mp4")
