import { Map as MapLibreMap } from 'maplibre-gl';
import territories from '../../data/territories.geojson';
import routes from '../../data/routes.geojson';
import locations from '../../data/locations.json';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new MapLibreMap({ container:'map', style:{version:8,sources:{},layers:[{id:'paper',type:'background',paint:{'background-color':'#c3d0c5'}}]}, center:[48.5,34],zoom:3.1,interactive:false,attributionControl:false });
map.once('load',()=>{
  map.addSource('land',{type:'geojson',data:territories as any});
  map.addLayer({id:'territory-ground',type:'fill',source:'land',filter:['==',['get','id'],'achaemenid-core'],paint:{'fill-color':'#d8c59a','fill-opacity':1,'fill-outline-color':'#9b835a'}});
  map.addLayer({id:'empire',type:'fill',source:'land',filter:['==',['get','id'],'achaemenid-core'],paint:{'fill-color':'#b88a3b','fill-opacity':0}});
  map.addLayer({id:'homeland',type:'fill',source:'land',filter:['==',['get','id'],'persis'],paint:{'fill-color':'#315e70','fill-opacity':0}});
  map.addSource('routes',{type:'geojson',data:routes as any});
  map.addLayer({id:'routes',type:'line',source:'routes',paint:{'line-color':'#8d4c2b','line-width':4,'line-opacity':0}});
  map.addSource('locations',{type:'geojson',data:{type:'FeatureCollection',features:locations.locations.map(l=>({type:'Feature',properties:{id:l.id,label:l.label},geometry:{type:'Point',coordinates:l.coordinates}}))} as any});
  map.addLayer({id:'cities',type:'circle',source:'locations',paint:{'circle-radius':8,'circle-color':'#b88a3b','circle-opacity':0,'circle-stroke-width':3,'circle-stroke-color':'#34251b'}});
  const labelSvg=document.querySelector<SVGSVGElement>('#labels')!;
  const labels=locations.locations.filter(l=>['pasargadae','persepolis','babylon'].includes(l.id)).map(l=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');circle.setAttribute('r','9');circle.setAttribute('fill','#b88a3b');circle.setAttribute('stroke','#34251b');circle.setAttribute('stroke-width','3');const text=document.createElementNS('http://www.w3.org/2000/svg','text');text.setAttribute('x','16');text.setAttribute('y','7');text.setAttribute('font-family','Arial');text.setAttribute('font-size','20');text.setAttribute('letter-spacing','2');text.setAttribute('fill','#34251b');text.textContent=l.label;g.append(circle,text);labelSvg.append(g);return {location:l,group:g};});
  const smooth=(t:number)=>t*t*(3-2*t);const between=(f:number,a:number,b:number)=>smooth(Math.max(0,Math.min(1,(f-a)/(b-a))));const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
  const text=(value:string,y:number,size:number,tracking:number)=>{const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x','960');t.setAttribute('y',String(y));t.setAttribute('text-anchor','middle');t.setAttribute('font-size',String(size));t.setAttribute('letter-spacing',String(tracking));t.textContent=value;labelSvg.append(t);return t;};
  const intro=document.createElementNS('http://www.w3.org/2000/svg','g');const mainTitle=text('The Persian Empire',535,86,4);mainTitle.setAttribute('font-weight','600');const subtitle=text('From a small kingdom to a vast empire',610,34,0);subtitle.setAttribute('font-family','Arial');subtitle.setAttribute('fill','#6e5843');intro.append(mainTitle,subtitle);labelSvg.append(intro);
  const homeTitle=text('THE PERSIAN HOMELAND',180,42,5),expansionTitle=text('THE EXPANSION OF PERSIA',180,42,5),closing=text('The Persian Empire',535,78,5);
  const fade=document.createElementNS('http://www.w3.org/2000/svg','rect');fade.setAttribute('width','1920');fade.setAttribute('height','1080');fade.setAttribute('fill','#e8d7b3');labelSvg.append(fade);
  (window as any).setBenchmarkFrame=(f:number)=>{
    const mapVisible=between(f,120,138),home=between(f,138,198)*.8,empire=between(f,276,420)*.7,cities=between(f,492,526),route=between(f,672,750);
    (document.querySelector('#map') as HTMLElement).style.opacity=String(mapVisible);map.setPaintProperty('homeland','fill-opacity',home);map.setPaintProperty('empire','fill-opacity',empire);map.setPaintProperty('routes','line-opacity',route);map.setPaintProperty('cities','circle-opacity',['match',['get','id'],'pasargadae',home,'persepolis',cities,'babylon',cities,0]);
    let center:[number,number]=[48.5,34],zoom=3.1;
    if(f<120)zoom=3.1;else if(f<270){const t=between(f,120,270);center=[mix(48.5,52.4,t),mix(34,30.5,t)];zoom=mix(3.1,3.8,t);}else if(f<480){const t=between(f,270,480);center=[mix(52.4,47.5,t),mix(30.5,34.2,t)];zoom=mix(3.8,3.25,t);}else if(f<660){const t=between(f,480,660);center=[mix(47.5,48.5,t),mix(34.2,33.2,t)];zoom=mix(3.25,3.4,t);}else if(f<810){const t=between(f,660,810);center=[mix(48.5,46,t),mix(33.2,34,t)];zoom=mix(3.4,3.15,t);}else{const t=between(f,810,900);center=[mix(46,48.5,t),34];zoom=mix(3.15,3.1,t);}
    map.jumpTo({center,zoom});for(const item of labels){const point=map.project(item.location.coordinates as [number,number]);item.group.setAttribute('transform',`translate(${point.x},${point.y})`);item.group.setAttribute('opacity',String(item.location.id==='pasargadae'?home:(item.location.id==='persepolis'||item.location.id==='babylon'?cities:0)));}
    intro.setAttribute('opacity',String(between(f,12,66)*(1-between(f,100,120))));homeTitle.setAttribute('opacity',String(between(f,120,138)*(1-between(f,250,270))));expansionTitle.setAttribute('opacity',String(between(f,276,300)*(1-between(f,450,480))));closing.setAttribute('opacity',String(between(f,820,852)));fade.setAttribute('opacity',String(between(f,870,900)));document.documentElement.dataset.frame=String(f);
  };
  (window as any).setBenchmarkFrame(0);
});
