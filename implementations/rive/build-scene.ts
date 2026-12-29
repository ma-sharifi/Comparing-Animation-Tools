import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

type Point = [number, number];
type Geometry = { type: string; coordinates: any };

const root = process.cwd();
const width = 1920;
const height = 1080;
const geometryPath = resolve(root, 'implementations/rive/geometry.svg');
const projectPoint = ([lon, lat]: Point): Point => [
  960 + (lon - 48.5) * 1040 * Math.PI / 180,
  560 - (lat - 34) * 1040 * Math.PI / 180,
];
const n = (value: number) => Number(value.toFixed(1));
const pathForLine = (coordinates: Point[]) => coordinates.map((point, index) => {
  const [x, y] = projectPoint(point);
  return `${index ? 'L' : 'M'}${n(x)} ${n(y)}`;
}).join(' ');
const pathForPolygon = (coordinates: Point[][]) => coordinates.map((ring) => `${pathForLine(ring)} Z`).join(' ');
const esc = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const territories = JSON.parse(await readFile(resolve(root, 'data/territories.geojson'), 'utf8')) as { features: Array<{ properties: { id: string }; geometry: Geometry }> };
const routes = JSON.parse(await readFile(resolve(root, 'data/routes.geojson'), 'utf8')) as { features: Array<{ properties: { id: string }; geometry: Geometry }> };
const locations = JSON.parse(await readFile(resolve(root, 'data/locations.json'), 'utf8')) as { locations: Array<{ id: string; label: string; coordinates: Point }> };

const core = territories.features.find((feature) => feature.properties.id === 'achaemenid-core')!;
const persis = territories.features.find((feature) => feature.properties.id === 'persis')!;
const polygonD = (geometry: Geometry) => {
  if (geometry.type !== 'Polygon') throw new Error(`Unsupported Rive polygon geometry: ${geometry.type}`);
  return pathForPolygon(geometry.coordinates as Point[][]);
};
const routeD = (geometry: Geometry) => {
  if (geometry.type !== 'LineString') throw new Error(`Unsupported Rive route geometry: ${geometry.type}`);
  return pathForLine(geometry.coordinates as Point[]);
};
const circle = (location: { id: string; coordinates: Point }) => {
  const [x, y] = projectPoint(location.coordinates);
  return `<g id="city-${esc(location.id)}"><circle cx="${n(x)}" cy="${n(y)}" r="10" fill="#f4e9d1" stroke="#34251b" stroke-width="4"/></g>`;
};
const routeGroups = routes.features.map((feature) => `<g id="${esc(feature.properties.id)}"><path d="${routeD(feature.geometry)}" fill="none" stroke="#8d4c2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('\n');
const cityGroups = locations.locations.filter((location) => ['pasargadae', 'persepolis', 'babylon'].includes(location.id)).map(circle).join('\n');

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect id="mapBackdrop" width="${width}" height="${height}" fill="#c3d0c5"/>
  <g id="MapWorld">
    <g id="LandBase"><path d="${polygonD(core.geometry)}" fill="#d8c59a" stroke="#9b835a" stroke-width="3" stroke-linejoin="round"/></g>
    <g id="Empire"><path d="${polygonD(core.geometry)}" fill="#b88a3b" opacity="0"/></g>
    <g id="Homeland"><path d="${polygonD(persis.geometry)}" fill="#315e70" opacity="0"/></g>
    <g id="Routes" opacity="0">${routeGroups}</g>
    <g id="Cities" opacity="0">${cityGroups}</g>
  </g>
</svg>`;

await mkdir(resolve(root, 'implementations/rive'), { recursive: true });
await writeFile(geometryPath, svg);
console.log(`Wrote editable geometry source to ${geometryPath}`);
