import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const json = (p: string) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const story = json('data/storyboard.json');
const timeline = json('data/timeline.json');
const tokens = json('data/design-tokens.json');
const locations = json('data/locations.json');
const territories = json('data/territories.geojson');
const routes = json('data/routes.geojson');
const issues: string[] = [];
if (story.format.frames !== 900 || story.format.fps !== 30 || story.format.durationSeconds !== 30) issues.push('format must be exactly 900 frames at 30 fps');
if (timeline.totalFrames !== story.format.frames || timeline.fps !== story.format.fps) issues.push('timeline and storyboard format differ');
let last = 0;
for (const scene of story.scenes) {
  if (scene.startFrame !== last || scene.endFrame <= scene.startFrame) issues.push(`non-contiguous or invalid scene interval: ${scene.id}`);
  last = scene.endFrame;
}
if (last !== 900) issues.push(`scene intervals end at ${last}, expected 900`);
if (tokens.canvas.width !== 1920 || tokens.canvas.height !== 1080) issues.push('design canvas must be 1920x1080');
for (const [label, collection] of [['territories', territories], ['routes', routes]] as const) {
  if (collection.type !== 'FeatureCollection' || !Array.isArray(collection.features) || !collection.features.length) issues.push(`${label} must be a non-empty GeoJSON FeatureCollection`);
}
if (locations.coordinateReferenceSystem !== 'OGC:CRS84') issues.push('locations must declare OGC:CRS84');
for (const p of ['assets/textures/parchment.svg', 'assets/illustrations/column.svg', 'assets/references.md']) if (!fs.existsSync(path.join(root, p))) issues.push(`missing shared asset/provenance: ${p}`);
if (issues.length) { console.error(issues.map((e) => `FAIL ${e}`).join('\n')); process.exitCode = 1; }
else console.log('Shared benchmark specification is valid: 6 contiguous scenes, 900 frames, 1920x1080, 30 fps.');
