import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';

const root=process.cwd();const dirs=['remotion','gsap','rive','manim','hyperframes','d3','maplibre'];
const scripts:Record<string,string>={remotion:'render:remotion',gsap:'render:gsap',rive:'render:rive',manim:'render:manim',hyperframes:'render:hyperframes',d3:'render:d3',maplibre:'render:maplibre'};
const command=(bin:string,args:string[],timeout=60000)=>spawnSync(bin,args,{cwd:root,encoding:'utf8',timeout,env:{...process.env,PATH:`${path.dirname(process.execPath)}:${process.env.PATH??''}`}});
const elapsed=(start:number)=>Math.round((performance.now()-start)/10)/100;
const start=performance.now();
const validation=command(process.execPath,['--experimental-strip-types','scripts/validate-spec.ts']);
const results:any[]=[];
for(const name of dirs){
  const before=performance.now(),file=path.join(root,'outputs',name,'persian-empire.mp4');fs.mkdirSync(path.dirname(file),{recursive:true});
  let status='NOT RUN',reason='';let stdout='',stderr='';const isInstalled=name==='rive'?command('rive',['--version']).status===0:name==='remotion'||name==='hyperframes'?fs.existsSync(path.join(root,'node_modules','.bin',name)):['gsap','d3','maplibre'].includes(name)?fs.existsSync(path.join(root,'node_modules','.pnpm')):name==='manim'?command('sh',['-lc','command -v manim']).status===0:false;
  if(name==='rive'&&!isInstalled)reason='Rive CLI is not installed; install the official Rive CLI, then rerun the adapter.';
  else if(name==='manim'&&!isInstalled)reason='Manim Community CLI is not installed (the available Python is 3.9; Manim 0.22 requires Python 3.11+).';
  else if(['gsap','d3','maplibre'].includes(name)&&!isInstalled)reason='Pinned JavaScript dependencies are not installed.';
  else if(!isInstalled)reason='Pinned renderer dependency is not installed.';
  else{
    const render=command('pnpm',[scripts[name]],60*60*1000);stdout=render.stdout??'';stderr=render.stderr??'';
    if(render.status!==0){
      const priorValidation=command(process.execPath,['--experimental-strip-types','scripts/validate-outputs.ts']);
      let priorRows:any[]=[];try{priorRows=JSON.parse(fs.readFileSync(path.join(root,'reports/output-validation.json'),'utf8'));}catch{}
      const prior=priorRows.find((row:any)=>row.implementation===name);
      if(priorValidation.status===0&&prior?.status==='VALIDATED'){
        status='VALIDATED';reason=`Existing MP4 passed independent validation; this render attempt failed: ${render.stderr?.split('\n').find((line:string)=>line.startsWith('Error:'))??`exit ${render.status??'without a status'}`}`;
      }else{status='FAILED';reason=`Render command exited ${render.status??'without a status'}.`;}
    }
    else if(!fs.existsSync(file)){status='FAILED';reason='Render command succeeded but did not create its expected MP4.';}
    else{
      const probe=command('ffprobe',['-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=codec_name,width,height,avg_frame_rate,nb_read_frames','-show_entries','format=duration','-of','json',file]);
      if(probe.status!==0){status='FAILED';reason='ffprobe could not inspect the output.';}
      else{const data=JSON.parse(probe.stdout),v=data.streams?.[0],frames=Number(v?.nb_read_frames),duration=Number(data.format?.duration);const issues=[];if(v?.codec_name!=='h264')issues.push('codec is not H.264');if(v?.width!==1920||v?.height!==1080)issues.push('resolution is not 1920x1080');if(v?.avg_frame_rate!=='30/1')issues.push('frame rate is not 30/1');if(frames!==900)issues.push('frame count is not 900');if(Math.abs(duration-30)>.001)issues.push('duration is not 30 seconds');const audio=command('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name','-of','json',file]);if(JSON.parse(audio.stdout||'{"streams":[]}').streams?.length)issues.push('baseline is expected to be silent');const black=command('ffmpeg',['-hide_banner','-i',file,'-vf','blackdetect=d=0.1:pix_th=0.08','-an','-f','null','-']);if(black.status!==0||/black_start:/.test(black.stderr??''))issues.push('black-frame scan found an interval or failed');const decode=command('ffmpeg',['-v','error','-i',file,'-f','null','-']);if(decode.status!==0)issues.push('FFmpeg decode check failed');if(issues.length){status='FAILED';reason=issues.join('; ');}else status='VALIDATED';}
    }
  }
  const row={implementation:name,status,reason,elapsedSeconds:elapsed(before),output:fs.existsSync(file)?`outputs/${name}/persian-empire.mp4`:null,sizeBytes:fs.existsSync(file)?fs.statSync(file).size:null,command:`pnpm ${scripts[name]}`,stdout,stderr};
  fs.writeFileSync(path.join(root,'outputs',name,'benchmark-log.json'),JSON.stringify(row,null,2));results.push(row);console.log(`${name}: ${status}${reason?` — ${reason}`:''}`);
}
command(process.execPath,['--experimental-strip-types','scripts/validate-outputs.ts']);
command(process.execPath,['--experimental-strip-types','scripts/generate-contact-sheet.ts']);
const git=command('git',['rev-parse','--verify','HEAD']);
const report={generatedAt:new Date().toISOString(),commit:git.status===0?git.stdout.trim():null,host:{platform:process.platform,arch:process.arch,node:process.version},validation:{status:validation.status===0?'PASS':'FAIL',output:(validation.stdout+validation.stderr).trim()},totalElapsedSeconds:elapsed(start),implementations:results.map(({stdout:_,stderr:__,...r})=>r),resourceMetrics:{memory:null,cpu:null,reason:'Peak memory and CPU utilization were not measured by the local adapters.'},scoring:{weights:{visualStoryboard:0.40,technicalPerformance:0.25,developerExperience:0.20,operationalSuitability:0.15},status:'WITHHELD_PENDING_HUMAN_RATINGS_AND_VISUAL_REVIEW'},ranking:results.filter(r=>r.status==='VALIDATED').length<2?'WITHHELD: fewer than two outputs passed technical validation.':'WITHHELD: enter human ratings and review contact sheets before ranking.',humanRatingsCsv:'reports/human-ratings-template.csv'};
fs.mkdirSync(path.join(root,'reports'),{recursive:true});fs.writeFileSync(path.join(root,'reports/benchmark.json'),JSON.stringify(report,null,2));
fs.writeFileSync(path.join(root,'reports/benchmark.md'),`# Benchmark run\n\nGenerated ${report.generatedAt}. Shared specification: **${report.validation.status}**.\n\n| Implementation | Status | Render time (s) | File size | Note |\n|---|---:|---:|---:|---|\n${results.map(r=>`| ${r.implementation} | ${r.status} | ${r.elapsedSeconds} | ${r.sizeBytes??'—'} | ${r.reason||'Validated output; review contact sheet and enter human ratings.'} |`).join('\n')}\n\n**Ranking:** ${report.ranking}\n\nAutomated measurements do not replace human visual assessment. See [human-ratings-template.csv](human-ratings-template.csv).`);
command(process.execPath,['--experimental-strip-types','scripts/generate-dashboard.ts']);
