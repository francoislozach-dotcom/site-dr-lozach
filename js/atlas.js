// Right limb meshes from Z-Anatomy / BodyParts3D. See assets/anatomy/ATTRIBUTION.txt.
import * as T from './vendor/three/three.module.min.js';
import {GLTFLoader} from './vendor/three/GLTFLoader.js';
import {DRACOLoader} from './vendor/three/DRACOLoader.js';

const box=document.querySelector('.plate'), kind=box.dataset.kind;
const distal={
 tarsal:/^(Tibial_nerve|(?:Lateral|Medial)_plantar_nerve)/i,
 baxter:/^Lateral_plantar_nerve/i,
 sural:/^Sural_nerve/i,
 superficial:/^(Superficial_fibular_nerve|(?:Medial|Intermediate)_dorsal_cutaneous_nerve|Dorsal_digital_branches_of_superficial)/i,
 deep:/^(Deep_fibular_nerve|Dorsal_digital_branches_of_deep)/i
}[kind];
const footBones=/^(Tibia(?!l)|Fibula(?!r)|Talus|Calcaneus|Navicular|Cuboid|.*_cuneiform_bone|.*_metatarsal_bone|.*_phalanx_of_.*_of_foot)/i;
const baxter=kind==='baxter';
const regional=kind==='meralgia'||kind==='soleus';
const isNerve=regional||!!distal||kind==='sciatic'||kind==='nerve'||kind==='spe';
const settings={
  meralgia:{y:.81,span:.65,names:/^(Hip_bone|Femur|Sartorius_muscle|Iliacus_muscle|Lateral_femoral_cutaneous_nerve)/i,focus:/^Lateral_femoral_cutaneous_nerve/i,angle:.56},
  soleus:{y:.32,span:.54,names:/^(Femur|Tibia(?!l)|Tibial_nerve|Fibula(?!r)|Soleus_muscle)/i,focus:/^Tibial_nerve/i,angle:3.14},
  sciatic:{y:.784,span:.53,names:/^(Hip_bone|Sacrum|Femur|Sciatic_nerve)/i,focus:/^Sciatic_nerve/i,angle:3.14},
  spe:{y:.425,span:.29,names:/^(Femur|Patella|Tibia|Fibula|(?:Common|Superficial|Deep)_fibular_nerve)/i,focus:/fibular_nerve/i,angle:1.12},
  nerve:{y:.465,span:.88,names:/^(Femur|Patella|Tibia|Fibula|Talus|Saphenous_nerve)/i,focus:/^Saphenous/i,angle:-1.25},
  ankle:{y:.099,span:.233,names:/^(Tibia|Fibula|Talus|Calcaneus|Navicular|Cuboid)/i,focus:/^Talus/i,angle:-.85},
  knee:{y:.438,span:.246,names:/^(Femur|Patella|Tibia|Fibula)/i,focus:/^Patella/i,angle:-.65}
};
async function start(){
 const cfg=distal?{y:.1,span:.3,angle:0,focus:distal,
  names:{test:name=>distal.test(name)||footBones.test(name)||(baxter&&/^Abductor_digiti_minimi/.test(name))}}:settings[kind], canvas=box.querySelector('canvas');
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const draco=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
 const loader=new GLTFLoader().setDRACOLoader(draco);
 const scene=new T.Scene(),group=new T.Group(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,8);
 camera.position.z=3;
 const tissue=new T.MeshStandardMaterial({color:0xb8deef,roughness:.65,transparent:isNerve,opacity:isNerve?.33:1});
 const highlight=new T.MeshStandardMaterial({color:isNerve?0xffdf00:0x34cfe2,emissive:isNerve?0xffbf00:0x084963,roughness:.5});
 if(regional)tissue.depthWrite=false;
 const guided=isNerve && box.hasAttribute('data-guided');
 const sweep={value:-2}, conflict={value:-2}, response={value:1};
 const parts=[];
 let pulse;
 const origin=regional?(kind==='meralgia'?new T.Vector3(.096,-cfg.y,-.014):new T.Vector3(.079,-cfg.y,.041)):baxter?new T.Vector3(.076,-.1,.044):new T.Vector3(distal?.09:.078,-cfg.y,distal?.004:.029);
 const parent=baxter?new T.MeshStandardMaterial({color:0x36dbff,emissive:0x0071a3,transparent:true,opacity:.95,depthTest:false,depthWrite:false}):null;
 if(parent)parent.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
   'vec3 transformed = vec3(position) + normalize(normal) * 0.00052;');
 };
 const muscle=regional||baxter?new T.MeshStandardMaterial({color:0xd06869,roughness:.72,transparent:true,opacity:.61,depthWrite:false}):null;
 try{
  const files=regional?['skeleton','nervous',...(kind==='soleus'?['soleus']:['sartorius','iliacus'])]:baxter?['skeleton','nervous','baxter-adm']:isNerve?['skeleton','nervous']:['skeleton'];
  const models=await Promise.all(files.map(f=>loader.loadAsync('/assets/anatomy/'+f+'.glb')));
  for(const {scene:source} of models){
   source.updateMatrixWorld(true);
   source.traverse(m=>{
    if(!m.isMesh||!cfg.names.test(m.name))return;
    const mark=cfg.focus.test(m.name), mesh=new T.Mesh(m.geometry,mark?highlight:tissue);
    mesh.name=m.name;
    mesh.applyMatrix4(m.matrixWorld);
    mesh.position.add(origin);
    if(regional && /^(Soleus|Sartorius|Iliacus)_muscle/.test(m.name)){
     mesh.material=muscle;muscle.opacity=.34;mesh.renderOrder=1;
    }
    if(baxter && mark){mesh.material=parent;mesh.renderOrder=3}
    if(baxter && m.name.startsWith('Abductor_')){mesh.material=muscle;mesh.renderOrder=2}
    if(mark && isNerve && !baxter){
     // Thin anatomy stays visible even on narrow screens.
     // Expand along normals for readability, without moving the centreline.
     highlight.onBeforeCompile=shader=>{
      if(guided){
       // A light band follows only existing nerve geometry, in anatomical coordinates.
       shader.uniforms.guideY=sweep;
       shader.uniforms.conflict=conflict;
       shader.uniforms.response=response;
       shader.vertexShader='varying float guideHeight;\n'+shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n guideHeight=(modelMatrix*vec4(transformed,1.)).y;');
       shader.fragmentShader='varying float guideHeight; uniform float guideY, conflict, response;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
        float d=abs(guideHeight-guideY);
        float relief=.46+.54*max(dot(normalize(normal),normalize(vec3(-.5,.4,1.))),0.);
        outgoingLight=relief*mix(vec3(1.,.43,.006),vec3(1.,.82,.025),smoothstep(.0,.13,d)) +
         vec3(.9,1.2,1.45)*response*(1.-smoothstep(.0,conflict < -1. ? .029 : .013,d));
        float pressure = 1.-smoothstep(.0,.012,abs(guideHeight-conflict));
        outgoingLight=mix(outgoingLight,vec3(1.,.22,.025),pressure*.68);
        #include <opaque_fragment>`);
      }
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
       'vec3 transformed = vec3(position) + normalize(normal) * '+(distal?'0.00115':'0.0021')+';');
     };
     mesh.renderOrder=2;
     highlight.depthTest=false;
     highlight.depthWrite=regional;
     highlight.transparent=true;
    }
    parts.push(mesh);group.add(mesh);
   });
  }
 }finally{draco.dispose()}
 if(regional){
  const {addFibres}=await import('./atlas-fibres.js?v=1');
  addFibres(T,group,origin,kind);
 }
 if(baxter){
  if(!parts.some(p=>p.material===parent)||!parts.some(p=>p.material===muscle))throw Error('Missing heel landmarks');
  pulse=(await import('./baxter.js?v=2')).addBranch(T,group);
 }else if(!parts.some(p=>p.material===highlight))throw Error('Missing anatomical landmark');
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
 let tilt=0,span=cfg.span, level=cfg.y, transition=null, clock=0;
 if(guided && buttons.length){
  const init=buttons[0].dataset;
  span=Number(init.span);level=Number(init.level);angle=Number(init.angle);
 }
 function paint(){
  group.position.y=(cfg.y-level)*Math.cos(tilt);
  group.rotation.y=angle;
  if(distal)group.rotation.x=tilt;
  renderer.render(scene,camera);
 }
 function size(render=true){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  if(render)renderer.setSize(w,h,false);
  const half=Math.max(guided?span:(isNerve&&active===3?.32:cfg.span),(baxter?.086:regional && active===1?(kind==="soleus"?.118:.193):distal && active===0?.34:.205)*h/w)/2;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  camera.updateProjectionMatrix();if(render)paint();
 }
 function tick(t){
  if(t-last>31){
   const dt=Math.min(t-last,70);
   last=t;
   if(transition){
    transition.elapsed+=dt;
    const f=Math.min(1,transition.elapsed/850), k=f*f*(3-2*f);
    angle=transition.a+transition.delta*k;
    level=transition.y+(transition.targetY-transition.y)*k;
    tilt=transition.tilt+(transition.targetTilt-transition.tilt)*k;
    span=transition.s+(transition.targetS-transition.s)*k;
    if(f===1)transition=null;
    size(false);
   }else if(!active)angle+=dt*Math.PI/24000;
   if(guided){
    clock+=dt;
    if(pulse)pulse.value=(clock%3800)/2650-.17;
    conflict.value=-2; response.value=1;
    if(kind==='soleus' && active===1 && !transition){
     // Sensory direction, from distal calf toward knee. Two illustrative passes.
     const t=(clock%10000)/1000, y=.346-level;
     if(t<3.2) sweep.value=y+(t-1.6)*.075;
     else {
      conflict.value=y;
      const d=t<5.2 ? -.015+(t-5.2)*.075 : t<7.4 ? (t-6.3)*.015/1.1 : .015+(t-7.4)*.075;
      sweep.value=y+d;
      response.value=1-.82*T.MathUtils.smoothstep(d,-.006,.009);
     }
    }else sweep.value=span*(.61-1.22*Math.min(1,(clock%4800)/3950));
   }
   paint();
  }
  raf=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(raf);
  if(motion.matches && guided){
   transition=null;
   const b=buttons[active];
   tilt=Number(b.dataset.tilt||0);angle=Number(b.dataset.angle);level=Number(b.dataset.level);span=Number(b.dataset.span);
   sweep.value=-2;conflict.value=-2;if(pulse)pulse.value=-1;size();
  }
  if((guided||!active)&&visible&&!motion.matches&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 const secondary=guided && kind==='spe' ? new T.MeshBasicMaterial({
  color:0x4abde8,transparent:true,opacity:.6,depthWrite:false,depthTest:false
 }) : null;
 if(secondary) secondary.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
   'vec3 transformed = vec3(position) + normalize(normal) * 0.0014;');
 };
 if(guided) document.querySelectorAll('.focus-nerve').forEach(link=>{
  const target=buttons.find(b=>b.textContent===link.dataset.view);
  if(target) link.addEventListener('click',()=>{
   target.click();
   target.focus({preventScroll:true});
  });
 });
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
  if(regional||distal||box.hasAttribute('data-lazy')){
   const nav=document.querySelector('.guide-nav');
   const top=regional||distal?110:(nav?.getBoundingClientRect().bottom || 0);
   if(canvas.getBoundingClientRect().top<top){
    box.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
   }
  }
  active=i;
  if(secondary) for(const part of parts){
   if(part.material===tissue)continue;
   const muted=b.dataset.branch && !part.name.startsWith(b.dataset.branch+'_');
   part.material=muted?secondary:highlight;
   part.renderOrder=muted?1:2;
  }
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  box.querySelector('figcaption').textContent=b.dataset.caption;
  if(guided){
   const diff=Number(b.dataset.angle)-angle;
   transition={elapsed:0,tilt,targetTilt:Number(b.dataset.tilt||0),a:angle,y:level,s:span,delta:Math.atan2(Math.sin(diff),Math.cos(diff)),
    targetY:Number(b.dataset.level),targetS:Number(b.dataset.span)};
   clock=0;
  }else angle=Number(b.dataset.angle);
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
 box.classList.add('loaded');size();
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.remove('loaded');visible=false;sync()});
 canvas.addEventListener('webglcontextrestored',()=>{box.classList.add('loaded');size();observer.unobserve(canvas);observer.observe(canvas)});
}
function renderAtlas(){
 start().catch(e=>console.warn('Atlas 3D indisponible',e));
}
if(box.hasAttribute('data-lazy') && 'IntersectionObserver' in window){
 const lazy=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){lazy.disconnect();renderAtlas()}
 },{rootMargin:'320px'});
 lazy.observe(box);
}else renderAtlas();
