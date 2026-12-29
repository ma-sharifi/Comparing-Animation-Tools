import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { createServer } from 'vite';
import puppeteer from 'puppeteer';

const impl = process.argv[2];
if (!['gsap','d3','maplibre'].includes(impl)) throw new Error('Expected gsap, d3, or maplibre');
const root=process.cwd();const temp=fs.mkdtempSync(path.join(os.tmpdir(),`animation-${impl}-`));
const server=await createServer({root,server:{host:'127.0.0.1',port:0},logLevel:'error',plugins:[{name:'geojson-json-module',transform(source,id){if(!id.endsWith('.geojson'))return null;return {code:`export default ${JSON.stringify(JSON.parse(source))};`,map:null};}}]});await server.listen();
const address=server.httpServer?.address();if(!address||typeof address==='string')throw new Error('Could not start local asset server');
let browser;
try{
  browser=await puppeteer.launch({channel:'chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle']});
  const page=await browser.newPage();await page.setViewport({width:1920,height:1080,deviceScaleFactor:1});
  page.on('console',(message)=>console.log(`browser console: ${message.type()} ${message.text()}`));page.on('pageerror',(error)=>console.error(`browser page error: ${String(error)}`));page.on('requestfailed',(request)=>console.error(`browser request failed: ${request.url()} ${request.failure()?.errorText}`));
  await page.goto(`http://127.0.0.1:${address.port}/implementations/${impl}/index.html`,{waitUntil:'networkidle0'});
  await page.waitForFunction('typeof window.setBenchmarkFrame === "function"',{timeout:30000});
  for(let frame=0;frame<900;frame++){
    await page.evaluate((f)=>(window as any).setBenchmarkFrame(f),frame);
    await page.screenshot({path:path.join(temp,`${String(frame).padStart(4,'0')}.jpg`),type:'jpeg',quality:94});
  }
  const output=path.join(root,'outputs',impl,'persian-empire.mp4');fs.mkdirSync(path.dirname(output),{recursive:true});
  const encode=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-framerate','30','-i',path.join(temp,'%04d.jpg'),'-frames:v','900','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',output],{encoding:'utf8'});
  if(encode.status!==0)throw new Error(`FFmpeg encode failed: ${encode.stderr}`);
  console.log(`Rendered ${output}`);
}finally{await browser?.close();await server.close();fs.rmSync(temp,{recursive:true,force:true});}
