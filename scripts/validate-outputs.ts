import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root=process.cwd();const dirs=['remotion','gsap','rive','manim','hyperframes','d3','maplibre'];const rows:any[]=[];
for(const name of dirs){const file=path.join(root,'outputs',name,'persian-empire.mp4');if(!fs.existsSync(file)){rows.push({implementation:name,status:'NOT RUN',reason:'MP4 output not present'});continue;}
  const p=spawnSync('ffprobe',['-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=codec_name,width,height,avg_frame_rate,nb_read_frames','-show_entries','format=duration','-of','json',file],{encoding:'utf8'});
  if(p.status!==0){rows.push({implementation:name,status:'FAILED',reason:p.stderr.trim()||'ffprobe failed'});continue;}
  const meta=JSON.parse(p.stdout),stream=meta.streams?.[0],frames=Number(stream?.nb_read_frames),duration=Number(meta.format?.duration);
  const errors=[];if(stream?.codec_name!=='h264')errors.push(`codec ${stream?.codec_name} != h264`);if(stream?.width!==1920||stream?.height!==1080)errors.push('resolution must be 1920x1080');if(stream?.avg_frame_rate!=='30/1')errors.push(`fps ${stream?.avg_frame_rate} != 30/1`);if(frames!==900)errors.push(`frame count ${frames} != 900`);if(Math.abs(duration-30)>.001)errors.push(`duration ${duration} != 30s`);
  const audio=spawnSync('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name','-of','json',file],{encoding:'utf8'});const audioPresent=audio.status===0&&JSON.parse(audio.stdout).streams?.length>0;if(audioPresent)errors.push('baseline is expected to be silent');
  const decode=spawnSync('ffmpeg',['-v','error','-i',file,'-f','null','-'],{encoding:'utf8'});if(decode.status!==0)errors.push('decode found corrupt or missing frames');
  const black=spawnSync('ffmpeg',['-hide_banner','-i',file,'-vf','blackdetect=d=0.1:pix_th=0.08','-an','-f','null','-'],{encoding:'utf8'});const blackFrames=(black.stderr.match(/black_start:/g)??[]).length;if(black.status!==0)errors.push('black-frame scan failed');else if(blackFrames)errors.push(`${blackFrames} black interval(s) detected`);
  rows.push({implementation:name,status:errors.length?'FAILED':'VALIDATED',metadata:{codec:stream?.codec_name,width:stream?.width,height:stream?.height,fps:stream?.avg_frame_rate,frames,duration,audioPresent,blackIntervals:blackFrames},reason:errors.join('; ')});
}
fs.writeFileSync(path.join(root,'reports','output-validation.json'),JSON.stringify(rows,null,2));
for(const r of rows)console.log(`${r.implementation}: ${r.status}${r.reason?` — ${r.reason}`:''}`);
if(rows.some((r)=>r.status==='FAILED'))process.exitCode=1;
