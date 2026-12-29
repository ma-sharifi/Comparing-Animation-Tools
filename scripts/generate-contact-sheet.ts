import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root=process.cwd();const samples=[0,60,120,180,240,300,360,420,480,540,600,660,720,780,840,899];
for(const name of ['remotion','gsap','rive','manim','hyperframes','d3','maplibre']){
  const file=path.join(root,'outputs',name,'persian-empire.mp4');if(!fs.existsSync(file))continue;
  const out=path.join(root,'reports','contact-sheets',`${name}.jpg`);fs.mkdirSync(path.dirname(out),{recursive:true});
  const vf=`select='${samples.map((f)=>`eq(n\,${f})`).join('+')}',scale=480:-1,tile=4x4`;
  const r=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-i',file,'-vf',vf,'-fps_mode','passthrough','-frames:v','16','-q:v','3','-y',out],{encoding:'utf8'});
  if(r.status!==0)console.error(`${name} contact sheet failed: ${r.stderr}`);else console.log(`Created ${out}`);
}
