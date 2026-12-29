// Right limb from the site's Z-Anatomy collection, with original spatial transforms.
const panel=document.querySelector('[data-region]');
async function start(){
 const [T,{GLTFLoader},{DRACOLoader}]=await Promise.all(['three.module.min','GLTFLoader','DRACOLoader'].map(m=>import('/js/vendor/three/'+m+'.js')));
 const kind=panel.dataset.region,full=kind==='axe',sport=kind==='sport';
 const decoder=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
 const loader=new GLTFLoader().setDRACOLoader(decoder);
 let models;
 try{models=await Promise.all((sport?['skeleton','muscular']:['skeleton']).map(m=>loader.loadAsync('/assets/anatomy/'+m+'.glb')))}
 finally{decoder.dispose()}
 const stage=panel.querySelector('.cp-stage'),renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(1.8,devicePixelRatio));
 const scene=new T.Scene(),group=new T.Group(),cam=new T.OrthographicCamera(-1,1,1,-1,1,2800);
 cam.position.z=1400;
 const spot=new T.DirectionalLight(0xfffaf2,2.1),rim=new T.DirectionalLight(0x54d9ff,3);
 spot.position.set(-2,3,4);rim.position.set(1,1,-2);
 scene.add(group,spot,rim,new T.HemisphereLight(0xbdeaff,0x293d5d,1.4));
 const meshes=[];
 const filters=full?/^(Hip_bone|Femur|Patella|Tibia[r.]|Fibula|Talus)/:sport?/^(Femur|Patella|Tibia[r.]|Fibula|Vastus|Rectus_femoris|Semimembranosus|Semitendinosus|Long_head_of_biceps|Short_head_of_biceps)/:/^(Femur|Patella|Tibia[r.]|Fibula)/;
 for(const {scene:model} of models){
  model.updateMatrixWorld(true);
  model.traverse(o=>{
   if(!o.isMesh||!filters.test(o.name))return;
   const obj=new T.Mesh(o.geometry,new T.MeshStandardMaterial({roughness:.43,side:T.DoubleSide}));
   obj.applyMatrix4(o.matrixWorld);obj.scale.multiplyScalar(1000);
   obj.position.multiplyScalar(1000).add(new T.Vector3(78,full?-469:sport?-554:-446,29));
   obj.name=o.name;group.add(obj);meshes.push(obj)
  })
 }
 if(!meshes.length)throw Error('Missing anatomy');
 const key=full?[/^Femur/,/^Tibia[r.]/,/^Talus/]:sport?[/^(Vastus|Rectus)/,/^(Semi|Long|Short)/,/^Patella/]:[/^Patella/,/^Femur/,/^Femur/];
 if(key.some(re=>!meshes.some(m=>re.test(m.name))))throw Error('Missing structure');
 stage.append(renderer.domElement);panel.classList.add('ready');
 const buttons=[...panel.querySelectorAll('button')],motion=matchMedia('(prefers-reduced-motion: reduce)');
 const notes=[...panel.querySelectorAll('figcaption span')];
 let base=0,phase=0,last=0,visible=false,raf=0,drag=null,tilt=0;
 function draw(){
  group.rotation.set(tilt,base+(motion.matches||drag?0:Math.sin(phase)*(full?.24:.42)),0);
  renderer.render(scene,cam);
 }
 function choose(index){
  phase=0;tilt=(!full&&!sport&&index===2)?-.48:0;
  base=(full?[.17,-.37,.78]:sport?[.44,2.84,-1.27]:[.6,-.15,2.94])[index];
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  notes.forEach((n,i)=>n.hidden=i!==index);
  for(const m of meshes){
   const active=key[index].test(m.name),soft=/^(Vastus|Rectus|Semi|Long|Short)/.test(m.name);
   m.visible=!(soft&&!active);
   const translucent=(!sport&&!full&&index===1&&/^Patella/.test(m.name))||(!sport&&!full&&index===2&&!active);
   m.material.color.setHex(active?(soft?0xd86761:0x20d2f4):0x95acbf);
   m.material.transparent=translucent;m.material.opacity=translucent?.13:1;m.material.depthWrite=!translucent;
   m.material.needsUpdate=true;
  }
  draw()
 }
 function fit(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  const half=Math.max(full?490:sport?223:91,(full?157:sport?105:78)*h/w);
  Object.assign(cam,{top:half,bottom:-half,left:-half*w/h,right:half*w/h});
  cam.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
 }
 function tick(t){
  if(t-last>32){phase+=Math.min(65,t-last)*.00061;last=t;draw()}
  raf=requestAnimationFrame(tick)
 }
 function update(){
  cancelAnimationFrame(raf);
  if(visible&&!motion.matches&&!document.hidden&&!drag)raf=requestAnimationFrame(tick);
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i));
 stage.onpointerdown=e=>{drag=[e.clientX,group.rotation.y];stage.setPointerCapture(e.pointerId);update()};
 stage.onpointermove=e=>{if(drag){base=drag[1]+(e.clientX-drag[0])*.012;draw()}};
 stage.onlostpointercapture=()=>{phase=0;drag=null;update()};
 motion.addEventListener('change',update);document.addEventListener('visibilitychange',update);
 new ResizeObserver(fit).observe(stage);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(stage);
 choose(0);fit()
}
if(panel)new IntersectionObserver(([entry],observer)=>{
 if(entry.isIntersecting){observer.disconnect();start().catch(()=>panel.classList.remove('ready'))}
},{rootMargin:'200px'}).observe(panel)
