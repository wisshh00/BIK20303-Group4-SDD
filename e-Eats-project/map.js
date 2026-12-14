
const mapBox=document.getElementById('dropMap');
let dropCenter={lat:1.858,lon:103.087}, dropZoom=16, dropPin=null;
function safeText(value){const span=document.createElement('span');span.textContent=value;return span.innerHTML;}
function validPin(p){return p && Number.isFinite(p.lat)&&Math.abs(p.lat)<=85 && Number.isFinite(p.lon)&&Math.abs(p.lon)<=180;}
function pinLink(order){
 const p=order.deliveryPin;
 if(!validPin(p))return safeText(order.location||'');
 return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query='+p.lat+','+p.lon+'">Open delivery pin ↗</a>';
}
function worldPoint(p){
 const size=256*2**dropZoom;
 return {x:(p.lon+180)/360*size,y:(1-Math.asinh(Math.tan(p.lat*Math.PI/180))/Math.PI)/2*size};
}
function offsetPoint(dx,dy){
 const c=worldPoint(dropCenter), size=256*2**dropZoom;
 return {lon:Math.max(-180,Math.min(180,(c.x+dx)/size*360-180)),lat:Math.max(-85,Math.min(85,Math.atan(Math.sinh(Math.PI*(1-2*(c.y+dy)/size)))*180/Math.PI))};
}
function drawDropMap(){
 const width=mapBox.clientWidth,height=mapBox.clientHeight;if(!width)return;
 const center=worldPoint(dropCenter), left=center.x-width/2, top=center.y-height/2;
 const credit=mapBox.querySelector('a'); credit.href=document.getElementById('mapView').value==='terrain'?'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer':'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer';
 const tiles=document.getElementById('dropTiles');const oldTiles=new Map(Array.from(tiles.children,img=>[img.dataset.tile,img]));
 document.getElementById('tileMessage').textContent='';
 for(let x=Math.floor(left/256);x<=Math.floor((left+width)/256);x++){
 for(let y=Math.floor(top/256);y<=Math.floor((top+height)/256);y++){
 if(x<0||y<0||x>=2**dropZoom||y>=2**dropZoom)continue;
 const terrain=document.getElementById('mapView').value==='terrain';
 const service=terrain?'World_Topo_Map':'World_Imagery';
 const key=[service,dropZoom,x,y].join('/'); const img=oldTiles.get(key)||new Image(); oldTiles.delete(key);img.alt='';img.style.cssText='position:absolute;width:256px;height:256px;max-width:none;left:'+(256*x-left)+'px;top:'+(256*y-top)+'px';
 img.onerror=()=>{if(img.isConnected)document.getElementById('tileMessage').textContent='Map imagery could not load. Enter the delivery coordinates below.';};
 if(!img.parentNode){img.dataset.tile=key; img.src='https://server.arcgisonline.com/ArcGIS/rest/services/'+service+'/MapServer/tile/'+dropZoom+'/'+y+'/'+x;tiles.append(img);}
 }}
 for(const obsolete of oldTiles.values())obsolete.remove();
 const marker=document.getElementById('dropMarker');marker.hidden=!dropPin;
 if(dropPin){const p=worldPoint(dropPin);marker.style.left=p.x-left+'px';marker.style.top=p.y-top+'px';}
}
function setDropPin(p){
 dropPin={lat:+p.lat.toFixed(6),lon:+p.lon.toFixed(6)};
 document.getElementById('deliveryLocation').value=dropPin.lat+', '+dropPin.lon;
 document.getElementById('pinFeedback').textContent='Delivery pin selected.';drawDropMap();
}
function applyCoordinates(){
 const parts=document.getElementById('deliveryLocation').value.split(',').map(v=>v.trim());
 const p={lat:Number(parts[0]),lon:Number(parts[1])};
 if(parts.length!==2||parts.some(v=>!v)||!validPin(p)){dropPin=null;drawDropMap();document.getElementById('pinFeedback').textContent='Enter a valid latitude and longitude.';return false;}
 dropCenter=p;setDropPin(p);return true;
}
const pointers = new Map();
let dragged = false;
let wheelDelta = 0;
let lastWheel = 0;
function pointerPosition(event) {
 const rect = mapBox.getBoundingClientRect();
 return {x:event.clientX-rect.left-rect.width/2, y:event.clientY-rect.top-rect.height/2};
}
function zoomAt(position, level) {
 const next = Math.max(12, Math.min(19, level));
 if (next === dropZoom) return;
 dropCenter = offsetPoint(position.x, position.y);
 dropZoom = next;
 dropCenter = offsetPoint(-position.x, -position.y);
}
let pinchStart = null;
function pinchGeometry() {
 const [a,b] = [...pointers.values()];
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
}
mapBox.onpointerdown = event => {
 if (event.button !== 0 || event.target.closest('a') || pointers.size >= 2) return;
 const position = pointerPosition(event);
 if (!pointers.size) dragged = false;
 pointers.set(event.pointerId,{...position,start:position});
 mapBox.setPointerCapture(event.pointerId);
 mapBox.style.cursor='grabbing';
 if (pointers.size===2) {
  dragged=true;
  pinchStart={...pinchGeometry(),zoom:dropZoom};
 }
};
mapBox.onpointermove = event => {
 const prev=pointers.get(event.pointerId);
 if (!prev) return;
 const pos=pointerPosition(event);
 if (!dragged && Math.hypot(pos.x-prev.start.x,pos.y-prev.start.y)<5) return;
 dragged=true;
 const oldMid=pointers.size===2 ? pinchGeometry() : prev;
 pointers.set(event.pointerId,{...pos,start:prev.start});
 const mid=pointers.size===2 ? pinchGeometry() : pos;
 dropCenter=offsetPoint(oldMid.x-mid.x,oldMid.y-mid.y);
 if (pointers.size===2) zoomAt(mid,pinchStart.zoom+Math.round(Math.log2(mid.distance/pinchStart.distance)));
 drawDropMap();
};
function finishGesture(event) {
 if (!pointers.delete(event.pointerId)) return;
 if (event.type==='pointerup' && !dragged) {
  const pos=pointerPosition(event);
  setDropPin(offsetPoint(pos.x,pos.y));
 }
 if (!pointers.size) mapBox.style.cursor='grab';
}
mapBox.onpointerup=mapBox.onpointercancel=mapBox.onlostpointercapture=finishGesture;
mapBox.addEventListener('wheel',event=>{
 event.preventDefault();
 if(event.timeStamp-lastWheel>200)wheelDelta=0;
 lastWheel=event.timeStamp;
 wheelDelta+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?300:1);
 if(Math.abs(wheelDelta)<45)return;
 zoomAt(pointerPosition(event),dropZoom-Math.sign(wheelDelta));
 wheelDelta=0;
 drawDropMap();
},{passive:false});

new ResizeObserver(drawDropMap).observe(mapBox);
