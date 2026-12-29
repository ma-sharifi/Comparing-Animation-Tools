import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import parchment from '../../../assets/textures/parchment.svg';
import columnArt from '../../../assets/illustrations/column.svg';
import territory from '../../../data/territories.geojson';
import routes from '../../../data/routes.geojson';
import locations from '../../../data/locations.json';

const ease = (n: number) => n * n * (3 - 2 * n);
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const fade = (f: number, a: number, b: number) => ease(clamp((f - a) / (b - a)));
const geo = (p: number[]) => `${960 + (p[0] - 48.5) * 28},${560 - (p[1] - 34) * 31}`;
const polygon = (coords: number[][]) => coords.map((p) => geo(p)).join(' ');
const pathFor = (coords: number[][]) => `M${coords.map(geo).join(' L')}`;

export const PersianEmpire: React.FC = () => {
  const f = useCurrentFrame();
  const intro = fade(f, 12, 66);
  const subtitle = fade(f, 40, 88);
  const home = fade(f, 138, 198);
  const empire = fade(f, 276, 420);
  const cities = fade(f, 492, 526);
  const route = fade(f, 672, 750);
  const closing = fade(f, 870, 900);
  const camera = f < 120 ? 1 + .02 * f / 120 : f < 270 ? 1.02 + .7 * fade(f, 120, 270) : f < 480 ? 1.72 - .52 * fade(f, 270, 480) : f < 660 ? 1.2 + .1 * fade(f, 480, 660) : f < 810 ? 1.3 - .25 * fade(f, 660, 810) : 1.05 - .05 * fade(f, 810, 900);
  const empireFeature = territory.features[0];
  const persis = territory.features[1];
  return <AbsoluteFill style={{ backgroundColor: '#e8d7b3', overflow: 'hidden', fontFamily: 'Georgia, serif', color: '#34251b' }}>
    <Img src={parchment} style={{ position: 'absolute', width: '100%', height: '100%' }} />
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: 'absolute', opacity: f < 120 ? 0 : fade(f, 120, 138) }}>
      <g transform={`translate(960 560) scale(${camera}) translate(-960 -560)`}>
        <path d="M0 0h1920v1080H0z" fill="#c3d0c5" opacity=".8"/>
        <path d="M0 0h1920v1080H0z" fill="none"/>
        <polygon points={polygon(empireFeature.geometry.coordinates[0])} fill="#d8c59a" stroke="#9b835a" strokeWidth="3"/>
        <polygon points={polygon(empireFeature.geometry.coordinates[0])} fill="#b88a3b" opacity={empire * .7} stroke="#8d672d" strokeWidth="4"/>
        <polygon points={polygon(persis.geometry.coordinates[0])} fill="#315e70" opacity={home * .8} stroke="#244a5b" strokeWidth="4"/>
        {routes.features.map((feature: any) => <path key={feature.properties.id} d={pathFor(feature.geometry.coordinates)} fill="none" stroke="#8d4c2b" strokeWidth="5" strokeDasharray="900" strokeDashoffset={900 * (1 - route)} strokeLinecap="round" opacity={route}/>)}
        {locations.locations.filter((loc) => ['pasargadae', 'persepolis', 'babylon'].includes(loc.id)).map((loc) => {
          const x = 960 + (loc.coordinates[0] - 48.5) * 28;
          const y = 560 - (loc.coordinates[1] - 34) * 31;
          const vis = loc.id === 'pasargadae' ? home : loc.id === 'persepolis' || loc.id === 'babylon' ? cities : empire;
          return <g key={loc.id} opacity={vis}>
            <circle cx={x} cy={y} r={13} fill="#f4e9d1" stroke="#34251b" strokeWidth="4"/><circle cx={x} cy={y} r={5} fill="#b88a3b"/>
            <text x={x + 20} y={y + 7} fontFamily="Arial" fontSize="22" letterSpacing="3" fill="#34251b">{loc.label}</text>
          </g>;
        })}
        <text x="960" y="180" textAnchor="middle" fontFamily="Georgia" fontSize="42" letterSpacing="5" opacity={fade(f,276,300) * (1-fade(f,450,480))}>THE EXPANSION OF PERSIA</text>
        <text x="960" y="194" textAnchor="middle" fontFamily="Georgia" fontSize="42" letterSpacing="5" opacity={fade(f,120,138) * (1-fade(f,250,270))}>THE PERSIAN HOMELAND</text>
      </g>
    </svg>
    {f < 120 && <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: intro, transform: `translateY(${(1-intro)*42}px) scale(${.88 + .12*intro})` }}>
      <div style={{ fontSize: 86, letterSpacing: 4, fontWeight: 600 }}>The Persian Empire</div>
      <div style={{ marginTop: 24, fontFamily: 'Arial', fontSize: 34, color: '#6e5843', opacity: subtitle }}>From a small kingdom to a vast empire</div>
    </div>}
    {f >= 480 && f < 660 && <div style={{ position: 'absolute', right: 132, bottom: 160, display: 'flex', gap: 18, opacity: cities }}><img src={columnArt} width="62"/><img src={columnArt} width="62"/></div>}
    {f >= 810 && <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 78, letterSpacing: 5, opacity: fade(f, 820, 852) }}><span>The Persian Empire</span></div>}
    <AbsoluteFill style={{ background: '#e8d7b3', opacity: closing }} />
    <div style={{ position: 'absolute', left: 80, bottom: 50, fontFamily: 'Arial', fontSize: 16, letterSpacing: 2, color: '#6e5843' }}>ACHAEMENID EMPIRE · APPROX. 500 BCE · SCHEMATIC EXTENT</div>
  </AbsoluteFill>;
};
