import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const project = path.join(root, 'implementations/rive/project');
const output = path.join(root, 'outputs/rive/persian-empire.mp4');
const frameDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rive-benchmark-'));
const run = (binary: string, args: string[], input?: string) => spawnSync(binary, args, {
  cwd: root,
  encoding: 'utf8',
  input,
  maxBuffer: 16 * 1024 * 1024,
});

try {
  const verification = run('rive', [project, '--verify']);
  if (verification.status !== 0) throw new Error(`Rive project verification failed:\n${verification.stdout}\n${verification.stderr}`);

  const commands = [`screenshot ${path.join(frameDir, '0000.png')}`];
  for (let frame = 1; frame < 900; frame++) {
    commands.push('advance 2');
    commands.push(`screenshot ${path.join(frameDir, `${String(frame).padStart(4, '0')}.png`)}`);
  }
  commands.push('quit');
  const capture = run('rive', [project, '--commands'], `${commands.join('\n')}\n`);
  if (capture.status !== 0) throw new Error(`Rive capture failed:\n${capture.stdout}\n${capture.stderr}`);

  fs.mkdirSync(path.dirname(output), { recursive: true });
  const encode = run('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y', '-framerate', '30',
    '-i', path.join(frameDir, '%04d.png'), '-frames:v', '900',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', output,
  ]);
  if (encode.status !== 0) throw new Error(`Rive MP4 encoding failed:\n${encode.stderr}`);
  console.log(`Rendered ${output}`);
} finally {
  fs.rmSync(frameDir, { recursive: true, force: true });
}
