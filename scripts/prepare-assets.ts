import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const hfAssets=path.join(root,'implementations/hyperframes/assets');fs.mkdirSync(hfAssets,{recursive:true});fs.copyFileSync(path.join(root,'assets/textures/parchment.svg'),path.join(hfAssets,'parchment.svg'));fs.copyFileSync(path.join(root,'assets/illustrations/column.svg'),path.join(hfAssets,'column.svg'));
const hfData=path.join(root,'implementations/hyperframes/data');fs.mkdirSync(hfData,{recursive:true});for(const file of ['territories.geojson','routes.geojson','locations.json'])fs.copyFileSync(path.join(root,'data',file),path.join(hfData,file));
const gsapSource=path.join(root,'node_modules/gsap/dist/gsap.min.js');const gsapDest=path.join(root,'implementations/hyperframes/lib/gsap.min.js');fs.mkdirSync(path.dirname(gsapDest),{recursive:true});fs.copyFileSync(gsapSource,gsapDest);
