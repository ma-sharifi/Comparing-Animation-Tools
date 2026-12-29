import { gsap } from 'gsap';
import territories from '../../data/territories.geojson';
import routes from '../../data/routes.geojson';
import locations from '../../data/locations.json';

const svg = document.querySelector<SVGSVGElement>('#map')!;
const ns = 'http://www.w3.org/2000/svg';
const make = (tag: string, attrs: Record<string, string>) => { const el = document.createElementNS(ns, tag); Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v)); svg.append(el); return el; };
const point = ([lon,lat]: number[]) => [960+(lon-48.5)*28,560-(lat-34)*31];
const d = (pts: number[][]) => 'M'+pts.map((p)=>point(p).join(',')).join(' L');
const empire = territories.features[0].geometry.coordinates[0];
const home = territories.features[1].geometry.coordinates[0];
const outline = make('polygon',{points:empire.map((p:number[])=>point(p).join(',')).join(' '),fill:'#d8c59a',stroke:'#9b835a','stroke-width':'3'});
const empireFill = make('polygon',{points:empire.map((p:number[])=>point(p).join(',')).join(' '),fill:'#b88a3b',opacity:'0',stroke:'#8d672d','stroke-width':'4'});
const homeFill = make('polygon',{points:home.map((p:number[])=>point(p).join(',')).join(' '),fill:'#315e70',opacity:'0'});
const routeEls = routes.features.map((f:any)=>make('path',{d:d(f.geometry.coordinates),fill:'none',stroke:'#8d4c2b','stroke-width':'5','stroke-dasharray':'900','stroke-dashoffset':'900'}));
const intro=document.querySelector('#intro')!;
const tl=gsap.timeline({paused:true});
gsap.set(svg,{opacity:0,transformOrigin:'50% 50%'});gsap.set(intro,{opacity:0,y:30});
tl.fromTo(intro,{opacity:0,y:30},{opacity:1,y:0,duration:1.8,ease:'power3.out'},.4)
  .to(intro,{opacity:0,duration:.6,ease:'power1.out'},3.4)
  .to(svg,{opacity:1,duration:.8},4)
  .to(svg,{scale:1.45,x:-90,y:65,duration:4.5,ease:'power2.inOut'},4)
  .to(homeFill,{opacity:.8,duration:2,ease:'power2.inOut'},4.6)
  .to(svg,{scale:1.15,x:0,y:0,duration:7,ease:'power2.inOut'},9)
  .to(empireFill,{opacity:.7,duration:4.8,ease:'power2.inOut'},9.2)
  .to(routeEls,{strokeDashoffset:0,duration:2.6,stagger:.3,ease:'power2.inOut'},22.4);
const text = make('text',{x:'960',y:'200','text-anchor':'middle',fill:'#34251b','font-family':'Georgia','font-size':'42','letter-spacing':'5',opacity:'0'}); text.textContent='THE EXPANSION OF PERSIA';
tl.to(text,{opacity:1,duration:.7},9.2).to(text,{opacity:0,duration:.5},15.5);
for(const id of ['persepolis','babylon']){const loc=locations.locations.find((l:any)=>l.id===id)!;const [x,y]=point(loc.coordinates);const label=make('g',{transform:`translate(${x} ${y})`,opacity:'0'});const c=document.createElementNS(ns,'circle');c.setAttribute('r','12');c.setAttribute('fill','#f4e9d1');c.setAttribute('stroke','#34251b');c.setAttribute('stroke-width','4');const t=document.createElementNS(ns,'text');t.setAttribute('x','20');t.setAttribute('y','7');t.setAttribute('font-family','Arial');t.setAttribute('font-size','22');t.setAttribute('letter-spacing','3');t.setAttribute('fill','#34251b');t.textContent=loc.label;label.append(c,t);tl.to(label,{opacity:1,duration:.8},id==='persepolis'?16.2:17);}
const closing=make('text',{x:'960',y:'535','text-anchor':'middle',fill:'#34251b','font-family':'Georgia','font-size':'78','letter-spacing':'5',opacity:'0'});closing.textContent='The Persian Empire';tl.to(svg,{scale:1,x:0,y:0,duration:2.5,ease:'power2.inOut'},27).to(closing,{opacity:1,duration:1},27.2).to('#paper',{opacity:1,duration:1},29);
// Capture adapters set a frame explicitly; browser wall-clock playback is not used.
(window as any).setBenchmarkFrame=(frame:number)=>{tl.time(frame/30,true); document.documentElement.dataset.frame=String(frame);};
(window as any).setBenchmarkFrame(0);
