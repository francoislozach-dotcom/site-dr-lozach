// Anatomical meshes: Z-Anatomy / BodyParts3D, CC BY-SA 4.0 (see assets/anatomy/ATTRIBUTION.txt).
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
// Build with three@0.186.1 and esbuild@0.25.9:
// esbuild src/nerfs-anatomy.mjs --bundle --minify --define:import.meta.url=document.currentScript.src --outfile=js/nerfs-3d.js
const script=document.currentScript;
const base=new URL('../assets/anatomy/',script.src);
const decoder=new DRACOLoader().setDecoderPath(new URL('draco/',base).href);
const loader=new GLTFLoader().setDRACOLoader(decoder);
const layers = new Map();
function loadLayer(kind) {
  if (!layers.has(kind)) {
    decoder.preload();
    layers.set(kind, loader.loadAsync(new URL(kind + '.glb', base).href)
      .then(model => ({kind, scene: model.scene}))
      .catch(error => {
        layers.delete(kind);
        throw error;
      }));
  }
  return layers.get(kind);
}
function prefersProgressiveLoading() {
  const connection = navigator.connection;
  return connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType) ||
    (connection?.downlink > 0 && connection.downlink <= 1);
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const config={bundle:[0,1.16],hip:[.47,1.16],knee:[.20,.72],ankle:[0,.39],foot:[0,.19]};
const targets={hip:[['Sciatic nerve',.85],['Lateral femoral cutaneous nerve',.92]],knee:[['Saphenous nerve',.65],['Common fibular nerve',.43],['Superficial fibular nerve',.22]],ankle:[['Tibial nerve',.37],['Tibial nerve',.085],['Deep fibular nerve',.085]],foot:[['Medial plantar nerve',.025,0],['Common plantar digital branches of medial plantar nerve',.025,.085]]};
const views=[];
const bounds = new WeakMap();
function meshes(source) {
  if (!bounds.has(source)) {
    source.updateMatrixWorld(true);
    const entries = [];
    source.traverse(mesh => {
      if (!mesh.isMesh) return;
      const geometry = mesh.geometry;
      if (!geometry.boundingBox) geometry.computeBoundingBox();
      const box = geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
      entries.push({mesh, box});
    });
    bounds.set(source, entries);
  }
  return bounds.get(source);
}
// Keep the full vertex attributes, triangle order and original bounds (used
// for transparent sorting). Only omit triangles entirely beyond one plane.
function croppedGeometry(mesh, box, low, high) {
 const src=mesh.geometry, index=src.index;
 if (!index || (box.min.y>=low && box.max.y<=high)) return src;
 const pos=src.attributes.position, m=mesh.matrixWorld.elements;
 const side=new Int8Array(pos.count);
 for(let i=0;i<pos.count;i++){
   const y=m[1]*pos.getX(i)+m[5]*pos.getY(i)+m[9]*pos.getZ(i)+m[13];
   side[i]=y<low-0.0001?-1:y>high+0.0001?1:0;
 }
 const input=index.array, kept=new input.constructor(input.length);
 let n=0;
 for(let i=0;i<input.length;i+=3){
   const a=input[i],b=input[i+1],c=input[i+2];
   if(side[a] && side[a]===side[b] && side[a]===side[c])continue;
   kept[n++]=a;kept[n++]=b;kept[n++]=c;
 }
 if(n===0)return null;
 if(n===input.length)return src;
 const result=new THREE.BufferGeometry();
 for(const [name,attr] of Object.entries(src.attributes))result.setAttribute(name,attr);
 result.setIndex(new THREE.BufferAttribute(kept.slice(0,n),1));
 if(!src.boundingSphere)src.computeBoundingSphere();
 result.boundingSphere=src.boundingSphere.clone();
 result.boundingBox=src.boundingBox.clone();
 return result;
}
async function init(el){
 if(el.dataset.loading)return;el.dataset.loading='true';
 try{
 const progressive = !el.hasAttribute('data-decorative') && prefersProgressiveLoading();
 const parts = progressive ? ['skeleton', 'nervous'] : ['skeleton', 'nervous', 'muscular'];
 const data = await Promise.all(parts.map(loadLayer));
 if (!el.isConnected) return;
 const canvas = el.querySelector('canvas');
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.localClippingEnabled=true;
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene(),root=new THREE.Group();scene.add(root);
 const kind=el.dataset.model,decorative=el.hasAttribute('data-decorative');
 const crops=decorative?{hip:[.70,1.13],knee:[.30,.62],ankle:[0,.21],foot:[0,.095]}:config;
 const [low,high]=crops[kind];
 const height=high-low, center=new THREE.Vector3(-.075,(low+high)/2,decorative&&kind==='foot'?.035:0);
 const planes=[new THREE.Plane(new THREE.Vector3(0,1,0),height/2),new THREE.Plane(new THREE.Vector3(0,-1,0),height/2)];
 const group=new THREE.Group();group.position.copy(center).negate();root.add(group);
 // The clipping planes are horizontal and rotation is about Y. Parts wholly
 // outside this band cannot appear at any angle. Keep boundary triangles intact.
 const materials = new Map();
 function addLayer({kind:part,scene:source}) {
   const nerve=part==='nervous',bone=part==='skeleton';
   if (decorative && kind==='ankle' && !bone) return;
   for (const {mesh,box} of meshes(source)) {
     if (box.max.y < low-0.0001 || box.min.y > high+0.0001) continue;
     if (decorative && kind==='ankle' && !/^(Tibia|Fibula|Talus|Calcaneus)/i.test(mesh.name)) continue;
     if (decorative && kind==='foot' && bone && !/(Talus|Calcaneus|Navicular|Cuboid|cuneiform|metatarsal|phalanx.*foot|Sesamoid)/i.test(mesh.name)) continue;
     const piriformis=/^Piriformis/.test(mesh.name);
     const key=piriformis?'piriformis':part;
     const geometry=decorative && kind==='foot' ? mesh.geometry : croppedGeometry(mesh,box,low,high);
     if(!geometry)continue;
     const o=mesh.clone(false);
     o.geometry=geometry;
     o.matrixAutoUpdate=false;
     o.matrix.copy(mesh.matrixWorld);
     if (!materials.has(key)) {
 // Preserve atlas coordinates; colour and transparency alone are adapted.
       materials.set(key,new THREE.MeshStandardMaterial({color:nerve?0xffed00:bone?0x9bbcd2:piriformis?0x24b6cd:0x286078,emissive:nerve?0xbfa000:0x000000,emissiveIntensity:nerve?.5:0,roughness:.68,metalness:.05,transparent:!nerve,opacity:nerve?1:bone?.48:piriformis&&kind==='hip'?.45:.085,depthWrite:nerve,side:THREE.DoubleSide,clippingPlanes:planes}));
     }
     o.material=materials.get(key);
     group.add(o);
   }
 }
 data.forEach(addLayer);
 scene.add(new THREE.HemisphereLight(0xd8f5ff,0x253a53,2.3));
 const key=new THREE.DirectionalLight(0xffffff,2.5);key.position.set(2,3,4);scene.add(key);
 const rim=new THREE.DirectionalLight(0x1fcbe7,1.5);rim.position.set(-3,1,-2);scene.add(rim);
 const camera=new THREE.OrthographicCamera();camera.position.set(0,decorative&&kind==='foot'?1.7:height*.06,3);camera.lookAt(0,0,0);
 // Lighting and camera are fixed. Only root changes between frames.
 for(const node of [scene,group,key,rim,camera]){
   node.updateMatrix();
   node.matrixAutoUpdate=false;
 }
 const markers=[];
 const nerveSource=data.find(x=>x.kind==='nervous').scene;
 (decorative?[]:(targets[kind]||[])).forEach(([name,y,z],i)=>{
 let mesh;nerveSource.traverse(o=>{if(o.isMesh&&o.name.replaceAll('_',' ').startsWith(name))mesh=o;});if(!mesh)return;
 const pos=mesh.geometry.attributes.position;let best=Infinity,point=new THREE.Vector3();
 const v=new THREE.Vector3();for(let j=0;j<pos.count;j++){v.fromBufferAttribute(pos,j).applyMatrix4(mesh.matrixWorld);const score=Math.abs(v.y-y)+(z===undefined?0:Math.abs(v.z-z));if(score<best){best=score;point.copy(v);}}
 point.sub(center);
 const dot=new THREE.Mesh(new THREE.SphereGeometry(.0035,10,8),new THREE.MeshBasicMaterial({color:0x62e7ff,depthTest:false}));dot.position.copy(point);dot.renderOrder=10;root.add(dot);
 const link=document.createElement('a');link.className='anatomy-marker';link.href='#zone-'+kind+'-'+(i+1);link.textContent=String(i+1).padStart(2,'0');link.setAttribute('aria-label',document.querySelector(link.getAttribute('href')+' h4').textContent);link.title=link.getAttribute('aria-label');el.querySelector('.anatomy-markers').append(link);link.style.left=link.style.top='0';markers.push({point,link,projected:new THREE.Vector3()});
 });
 const initialAngle=kind==='hip'?Math.PI:decorative&&kind==='foot'?Math.PI/2:0;
 const view={el,renderer,scene,root,camera,markers,visible:false,lost:false,
   angle:initialAngle,auto:true,width:0,height:0,last:0,next:0};
 const controls=el.querySelector('.anatomy-controls');
 const spin=controls?.querySelector('[data-anatomy-action="auto"]');
 function syncControls(){
   if(!spin) return;
   spin.disabled=motion.matches;
   spin.setAttribute('aria-pressed',String(view.auto && !motion.matches));
 }
 if(controls){
   controls.addEventListener('click',event=>{
     const action=event.target.closest('button')?.dataset.anatomyAction;
     if(!action) return;
     if(action==='auto'){
       view.auto=!view.auto;
     }else{
       view.auto=false;
       if(action==='reset') view.angle=initialAngle;
       else view.angle+=(action==='left'?-1:1)*Math.PI/12;
     }
     syncControls();
     refresh(view);
   });
   motion.addEventListener('change',syncControls);
   syncControls();
 }
 views.push(view);
 const resize=()=>{
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if (!w || !h || (view.width===w && view.height===h)) return;
   view.width=w; view.height=h;
   renderer.setSize(w,h,false);
   const aspect=w/h;
   const span=Math.max(height*1.14,decorative?0:kind==='foot'?.36:kind==='ankle'?.43:0,(decorative?.34:.38)/aspect);
   camera.top=span/2;camera.bottom=-span/2;camera.left=-span*aspect/2;camera.right=span*aspect/2;
   camera.updateProjectionMatrix();
   if(view.visible && !document.hidden && !view.lost) draw(view);
 };
 new ResizeObserver(resize).observe(canvas.parentElement);
 resize();
 canvas.addEventListener('webglcontextlost',event=>{
   event.preventDefault();el.classList.remove('ready');view.lost=true;
 });
 canvas.addEventListener('webglcontextrestored',()=>{
   view.lost=false;
   refresh(view);
 });
 let musclesRequested = false;
 const obs=new IntersectionObserver(entries=>{
   view.visible=entries[entries.length-1].isIntersecting;
   if (!view.visible) return;
   refresh(view);
   if (progressive && !musclesRequested) {
     musclesRequested = true;
     loadLayer('muscular').then(layer => {
       if (!el.isConnected) return;
       addLayer(layer);
       refresh(view);
     }).catch(error => {
       musclesRequested = false;
       console.warn('Anatomy muscle layer unavailable', error);
     });
   }
 });
 obs.observe(canvas);
 }catch(err){el.dataset.modelReady='error';el.querySelector('.canvas-fallback').setAttribute('data-failed','true');console.warn('Anatomy model unavailable',err);}
}
function draw(v){
 if (!v.width || !v.height) return;
 v.root.rotation.y=v.angle;
 v.renderer.render(v.scene,v.camera);
 if(!v.el.classList.contains('ready')){
   v.el.classList.add('ready');
   v.el.dataset.modelReady='true';
 }
 // No DOM geometry reads between writes. Reuse projected points and
 // move the labels without invalidating layout on each frame.
 for(let i=0;i<v.markers.length;i++){
   const m=v.markers[i];
   const p=m.projected.copy(m.point).applyMatrix4(v.root.matrixWorld).project(v.camera);
   m.x=(p.x+1)*v.width/2+9;
   m.y=(1-p.y)*v.height/2-14;
   for(let j=0;j<i;j++){
     const q=v.markers[j];
     if(Math.abs(q.x-m.x)<32 && Math.abs(q.y-m.y)<30) m.y=q.y+32;
   }
   const x=Math.max(0,Math.min(v.width-30,m.x));
   const y=Math.max(45,Math.min(v.height-30,m.y));
   m.link.style.transform='translate3d('+x+'px,'+y+'px,0)';
 }
}
let raf=0;
const interval=1000/30;
function refresh(v){
 if (!v.visible || v.lost || document.hidden) return;
 draw(v);
 v.last=performance.now();
 v.next=v.last+interval;
 if (!raf && v.auto && !motion.matches) raf=requestAnimationFrame(tick);
}
function tick(now){
 raf=0;
 if(motion.matches || document.hidden) return;
 let active=false;
 for(const v of views){
   if(!v.visible || v.lost || !v.auto) continue;
   active=true;
   if(now+1<v.next) continue;
   const dt=Math.min(now-v.last,100);
   v.last=now;
   // Maintain a stable cadence on 60/90/120 Hz screens without catch-up bursts.
   v.next+=interval;
   if(v.next<=now+1) v.next=now+interval;
   v.angle=(v.angle+dt*Math.PI*2/60000)%(Math.PI*2);
   draw(v);
 }
 if(active) raf=requestAnimationFrame(tick);
}
// Respect the motion preference and suspend offscreen animation.
const observe=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){init(entry.target);observe.unobserve(entry.target);}}),{rootMargin:'250px'});
const scan=()=>document.querySelectorAll('.nerve-view,.anatomy-background').forEach(el=>{if(!el.dataset.loading)observe.observe(el);});
scan();document.addEventListener('anatomy:mount',scan);
function sync(){
 cancelAnimationFrame(raf);
 raf=0;
 if(!document.hidden) views.forEach(refresh);
}
motion.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
