import * as d3 from 'd3';
import territories from '../../data/territories.geojson';
import routes from '../../data/routes.geojson';
import locations from '../../data/locations.json';

const svg=d3.select<SVGSVGElement,unknown>('#map');
const projection=d3.geoEquirectangular().scale(1040).translate([960,560]).center([48.5,34]);
const path=d3.geoPath(projection);
const paper=svg.append('image').attr('href','/assets/textures/parchment.svg').attr('width',1920).attr('height',1080);
const sea=svg.append('rect').attr('width',1920).attr('height',1080).attr('fill','#c3d0c5').attr('opacity',0);
const mapLayer=svg.append('g').attr('opacity',0);
mapLayer.append('path').datum(territories.features[0]).attr('d',(d:any)=>path(d)??'').attr('fill','#d8c59a').attr('stroke','#9b835a').attr('stroke-width',3);
const empire=mapLayer.append('path').datum(territories.features[0]).attr('d',(d:any)=>path(d)??'').attr('fill','#b88a3b').attr('opacity',0);
const home=mapLayer.append('path').datum(territories.features[1]).attr('d',(d:any)=>path(d)??'').attr('fill','#315e70').attr('opacity',0);
const routePaths=mapLayer.selectAll<SVGPathElement,any>('.route').data(routes.features).join('path').attr('class','route').attr('d',(d:any)=>path(d)??'').attr('fill','none').attr('stroke','#8d4c2b').attr('stroke-width',5);
const routeLengths:number[]=[];routePaths.each(function(_,i){routeLengths[i]=this.getTotalLength();}).attr('stroke-dasharray',(_,i)=>`${routeLengths[i]} ${routeLengths[i]}`).attr('stroke-dashoffset',(_,i)=>routeLengths[i]);
const city=mapLayer.selectAll<SVGGElement,any>('.city').data(locations.locations.filter((l:any)=>['pasargadae','persepolis','babylon'].includes(l.id))).join('g').attr('class','city').attr('transform',(d:any)=>`translate(${projection(d.coordinates as [number,number])})`).attr('opacity',0);
city.append('circle').attr('r',11).attr('fill','#f4e9d1').attr('stroke','#34251b').attr('stroke-width',4);
city.append('text').attr('x',20).attr('y',8).attr('font-family','Arial').attr('font-size',22).attr('letter-spacing',3).attr('fill','#34251b').text((d:any)=>d.label);
const persepolisPoint=projection([52.89,29.94])??[0,0];mapLayer.append('image').attr('href','/assets/illustrations/column.svg').attr('x',persepolisPoint[0]+90).attr('y',persepolisPoint[1]-65).attr('width',38).attr('height',60).attr('opacity',0).attr('class','column-art');mapLayer.append('image').attr('href','/assets/illustrations/column.svg').attr('x',persepolisPoint[0]+130).attr('y',persepolisPoint[1]-65).attr('width',38).attr('height',60).attr('opacity',0).attr('class','column-art');
const intro=svg.append('g').attr('opacity',0);intro.append('text').attr('x',960).attr('y',535).attr('text-anchor','middle').attr('font-family','Georgia').attr('font-size',86).attr('font-weight',600).attr('letter-spacing',4).attr('fill','#34251b').text('The Persian Empire');intro.append('text').attr('x',960).attr('y',610).attr('text-anchor','middle').attr('font-family','Arial').attr('font-size',34).attr('fill','#6e5843').text('From a small kingdom to a vast empire');
const homelandTitle=svg.append('text').attr('x',960).attr('y',165).attr('text-anchor','middle').attr('font-family','Georgia').attr('font-size',42).attr('letter-spacing',5).attr('fill','#34251b').attr('opacity',0).text('THE PERSIAN HOMELAND');
const heading=svg.append('text').attr('x',960).attr('y',165).attr('text-anchor','middle').attr('font-family','Georgia').attr('font-size',42).attr('letter-spacing',5).attr('fill','#34251b').attr('opacity',0).text('THE EXPANSION OF PERSIA');
const caption=svg.append('text').attr('x',80).attr('y',1030).attr('font-family','Arial').attr('font-size',16).attr('letter-spacing',2).attr('fill','#6e5843').text('ACHAEMENID EMPIRE · APPROX. 500 BCE · SCHEMATIC EXTENT');
const closing=svg.append('text').attr('x',960).attr('y',535).attr('text-anchor','middle').attr('font-family','Georgia').attr('font-size',78).attr('letter-spacing',5).attr('fill','#34251b').attr('opacity',0).text('The Persian Empire');const fadeOut=svg.append('rect').attr('width',1920).attr('height',1080).attr('fill','#e8d7b3').attr('opacity',0);
const smooth=(t:number)=>t*t*(3-2*t);const between=(f:number,a:number,b:number)=>smooth(Math.max(0,Math.min(1,(f-a)/(b-a))));const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
(window as any).setBenchmarkFrame=(f:number)=>{
  const mapT=between(f,120,138),homeT=between(f,138,198),empireT=between(f,276,420),citiesT=between(f,492,526),routesT=between(f,672,750);
  paper.attr('opacity',1-between(f,120,138));sea.attr('opacity',mapT);mapLayer.attr('opacity',mapT);home.attr('opacity',homeT*.8);empire.attr('opacity',empireT*.7);
  intro.attr('opacity',between(f,12,66)*(1-between(f,100,120)));homelandTitle.attr('opacity',homeT*(1-between(f,250,270)));heading.attr('opacity',between(f,276,300)*(1-between(f,450,480)));
  city.attr('opacity',(d:any)=>d.id==='pasargadae'?homeT:(d.id==='persepolis'||d.id==='babylon'?citiesT:0));routePaths.attr('stroke-dashoffset',(_,i)=>routeLengths[i]*(1-routesT));mapLayer.selectAll('.column-art').attr('opacity',citiesT);caption.attr('opacity',mapT);closing.attr('opacity',between(f,820,852));fadeOut.attr('opacity',between(f,870,900));
  let center:[number,number]=[48.5,34],zoom=1;
  if(f>=120&&f<270){const t=between(f,120,270);center=[mix(48.5,52.4,t),mix(34,30.5,t)];zoom=mix(1,1.45,t);}else if(f<480&&f>=270){const t=between(f,270,480);center=[mix(52.4,47.5,t),mix(30.5,34.2,t)];zoom=mix(1.45,1.15,t);}else if(f<660&&f>=480){const t=between(f,480,660);center=[mix(47.5,48.5,t),mix(34.2,33.2,t)];zoom=mix(1.15,1.3,t);}else if(f<810&&f>=660){const t=between(f,660,810);center=[mix(48.5,46,t),mix(33.2,34,t)];zoom=mix(1.3,1.05,t);}else if(f>=810){const t=between(f,810,900);center=[mix(46,48.5,t),34];zoom=mix(1.05,1,t);}
  const camera=projection(center)??[960,560];mapLayer.attr('transform',`translate(${960-camera[0]*zoom},${560-camera[1]*zoom}) scale(${zoom})`);
  document.documentElement.dataset.frame=String(f);
};
(window as any).setBenchmarkFrame(0);
