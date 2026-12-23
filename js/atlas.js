// Right limb meshes from Z-Anatomy / BodyParts3D. See assets/anatomy/ATTRIBUTION.txt.
import * as T from './vendor/three/three.module.min.js';
import {GLTFLoader} from './vendor/three/GLTFLoader.js';
import {DRACOLoader} from './vendor/three/DRACOLoader.js';

const box=document.querySelector('.plate'), kind=box.dataset.kind;
const isNerve=kind==='nerve'||kind==='spe';
const settings={
  spe:{y:.425,span:.29,names:/^(Femur|Patella|Tibia|Fibula|(?:Common|Superficial|Deep)_fibular_nerve)/i,focus:/fibular_nerve/i,angle:1.12},
  nerve:{y:.465,span:.88,names:/^(Femur|Patella|Tibia|Fibula|Talus|Saphenous_nerve)/i,focus:/^Saphenous/i,angle:-1.25},
  ankle:{y:.099,span:.233,names:/^(Tibia|Fibula|Talus|Calcaneus|Navicular|Cuboid)/i,focus:/^Talus/i,angle:-.85},
  knee:{y:.438,span:.246,names:/^(Femur|Patella|Tibia|Fibula)/i,focus:/^Patella/i,angle:-.65}
};
async function start(){
 const cfg=settings[kind], canvas=box.querySelector('canvas');
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const draco=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
 const loader=new GLTFLoader().setDRACOLoader(draco);
 const scene=new T.Scene(),group=new T.Group(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,8);
 camera.position.z=3;
 const tissue=new T.MeshStandardMaterial({color:0xb8deef,roughness:.65,transparent:isNerve,opacity:isNerve?.33:1});
 const highlight=new T.MeshStandardMaterial({color:isNerve?0xffdf00:0x34cfe2,emissive:isNerve?0xffbf00:0x084963,roughness:.5});
 const parts=[];
 try{
  const files=isNerve?['skeleton','nervous']:['skeleton'];
  const models=await Promise.all(files.map(f=>loader.loadAsync('/assets/anatomy/'+f+'.glb')));
  for(const {scene:source} of models){
   source.updateMatrixWorld(true);
   source.traverse(m=>{
    if(!m.isMesh||!cfg.names.test(m.name))return;
    const mark=cfg.focus.test(m.name), mesh=new T.Mesh(m.geometry,mark?highlight:tissue);
    mesh.applyMatrix4(m.matrixWorld);
    mesh.position.add(new T.Vector3(.078,-cfg.y,.029));
    if(mark && isNerve){
     // Thin anatomy stays visible even on narrow screens.
     // Expand along normals for readability, without moving the centreline.
     highlight.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
       'vec3 transformed = vec3(position) + normalize(normal) * 0.0021;');
     };
     mesh.renderOrder=2;
     highlight.depthTest=false;
     highlight.depthWrite=false;
     highlight.transparent=true;
    }
    parts.push(mesh);group.add(mesh);
   });
  }
 }finally{draco.dispose()}
 if(!parts.some(p=>p.material===highlight))throw Error('Missing anatomical landmark');
 scene.add(group,new T.HemisphereLight(0xeeffff,0x446582,1.8));
 const light=new T.DirectionalLight(0xffffff,2.1);light.position.set(-2,3,4);scene.add(light);
 const rim=new T.DirectionalLight(0x44caff,2.8);rim.position.set(1,1,-2);scene.add(rim);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const buttons=[...box.querySelectorAll('button')];
 let active=0,visible=false,raf=0,last=0,angle=cfg.angle;
 const plane=kind==='knee'?new T.Mesh(new T.PlaneGeometry(.18,.18),new T.MeshBasicMaterial({color:0xffdd73,transparent:true,opacity:.38,side:T.DoubleSide,depthTest:false})):null;
 if(plane){
  const edge=new T.LineSegments(new T.EdgesGeometry(plane.geometry),new T.LineBasicMaterial({color:0xffe399,transparent:true,depthTest:false}));
  edge.renderOrder=4;plane.add(edge);
  plane.visible=false;plane.renderOrder=3;group.add(plane);
 }
 function paint(){
  group.rotation.y=angle;
  renderer.render(scene,camera);
 }
 function size(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);
  const half=Math.max(isNerve&&active===3?.32:cfg.span,.205*h/w)/2;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  camera.updateProjectionMatrix();paint();
 }
 function tick(t){
  if(t-last>31){angle+=Math.min(t-last,70)*Math.PI/24000;last=t;paint()}
  raf=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(raf);
  if(!active&&visible&&!motion.matches&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
  active=i;
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  box.querySelector('figcaption').textContent=b.dataset.caption;
  angle=Number(b.dataset.angle);
  if(plane){
   plane.visible=i>0;
   plane.rotation.set(i===3?Math.PI/2:0,i===2?Math.PI/2:0,0);
   group.rotation.x=i===3?.64:0;
  }
  size();sync();
 }));
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
 new ResizeObserver(size).observe(canvas);
 observer.observe(canvas);motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 size();box.classList.add('loaded');
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.remove('loaded');visible=false;sync()});
 canvas.addEventListener('webglcontextrestored',()=>{size();box.classList.add('loaded');observer.unobserve(canvas);observer.observe(canvas)});
}
start().catch(e=>console.warn('Atlas 3D indisponible',e));
