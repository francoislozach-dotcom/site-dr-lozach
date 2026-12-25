const box=document.querySelector('.pain-model'),kind=box.dataset.scene;
const canvas=box.querySelector('canvas'),stage=canvas.parentElement;
const choices=[...box.querySelectorAll('.choices button')],notes=[...box.querySelectorAll('.insight')];
const pins=[...box.querySelectorAll('.pin')],motion=matchMedia('(prefers-reduced-motion: reduce)');
let selected=0,refresh=()=>{};
function choose(i){
 selected=i;
 if(kind==='carte' && choices[i] && i!==history.state?.painZone){
  try{history.replaceState({...history.state,painZone:i},'')}catch{}
 }
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 notes.forEach((n,j)=>n.hidden=j!==i);
 pins.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 refresh();
}
[choices,pins].forEach(list=>list.forEach((b,i)=>b.onclick=()=>{choose(i);if(list===pins||kind==='carte')revealPanel()}));
function revealPanel(){
 const panel=box.querySelector('.panel');
 if(panel.getBoundingClientRect().bottom>innerHeight-88 && matchMedia('(max-width:740px)').matches)
  panel.scrollIntoView({block:'end',behavior:motion.matches?'instant':'smooth'});
}
const initial=()=>kind==='carte' && choices[history.state?.painZone]?history.state.painZone:0;
choose(initial());box.classList.add('enhanced');
const configs={
 carte:[510,1175,.42,/^(Hip_bone|Femur|Patella|Tibia[r.]|Fibula[r.]|Talus|Calcaneus|Cuboid|Navicular|.*(cuneiform|metatarsal|of_foot))/i],
 hanche:[827,405,.7,/^(Hip_bone|Femur|Gluteus_(medius|maximus)|Iliacus|Rectus_femoris)/],
 liquide:[449,208,.88,/^(Patella|Femur|Tibia|Fibula)/],
 entorse:[105,218,1.08,/^(Tibia[r.]|Fibula[r.]|Talus|Calcaneus|Navicular|Cuboid|Fibularis_(longus|brevis)|Superficial_fibular_nerve)/],
 menisque:[429,153,.22,/^(Femur|Tibia|Fibula)/],
 cartilage:[0,105,.4,/^$/]
};
async function init(){
 // The cartilage cross-section uses procedural geometry only.
 const modules=[import('./vendor/three/three.module.min.js')];
 if(kind!=='cartilage')modules.push(import('./vendor/three/GLTFLoader.js'),import('./vendor/three/DRACOLoader.js'));
 const [T,{GLTFLoader}={},{DRACOLoader}={}]=await Promise.all(modules);
 const [cy,span,start,match]=configs[kind];
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));
 const scene=new T.Scene(),group=new T.Group(),camera=new T.OrthographicCamera(-1,1,1,-1,1,5000);
 camera.position.z=2200;
 const light=new T.DirectionalLight(0xfffaff,2);light.position.set(-2,3,4);
 const rim=new T.DirectionalLight(0x66ccff,2.4);rim.position.set(1,1,-2);
 scene.add(group,light,rim,new T.HemisphereLight(0xebffff,0x405579,1.8));
 const material=(color,opacity=1)=>new T.MeshStandardMaterial({color,transparent:opacity<1,opacity,roughness:.55,depthWrite:opacity===1,side:T.DoubleSide});
 const bone=material(0xa6c8dc),glass=material(0x8dbcd9,.23),ice=material(0x06ceeb),gold=material(0xffc857),soft=material(0x24779a,.38);
 const mesh=(g,m,x=0,y=0,z=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);group.add(a);return a};
 const anatomy=[];
 if(kind!=='cartilage'){
  const decoder=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
  const loader=new GLTFLoader().setDRACOLoader(decoder);
  const files=['skeleton'];
  if(['hanche','entorse'].includes(kind))files.push('muscular');
  if(kind==='entorse')files.push('nervous');
  try{
   for(const {scene:model} of await Promise.all(files.map(f=>loader.loadAsync('/assets/anatomy/'+f+'.glb')))){
    model.updateMatrixWorld(true);
    model.traverse(o=>{
     if(!o.isMesh||!match.test(o.name))return;
     const a=mesh(o.geometry,bone);a.name=o.name;a.applyMatrix4(o.matrixWorld);
     a.scale.multiplyScalar(1000);a.position.multiplyScalar(1000).add(new T.Vector3(78,-cy,29));anatomy.push(a);
    });
   }
  }finally{decoder.dispose()}
  if(!anatomy.length)throw Error('Modèle absent');
  if(kind==='entorse'){
   for(const a of anatomy.filter(a=>a.name.startsWith('Superficial'))){
    a.material=ice;
    const geo=a.geometry.clone(),position=geo.attributes.position,normal=geo.attributes.normal;
    for(let i=0;i<position.count;i++){
     position.setXYZ(i,position.getX(i)+.001*normal.getX(i),position.getY(i)+.001*normal.getY(i),position.getZ(i)+.001*normal.getZ(i));
    }
    a.geometry=geo;
   }
  }
 }
 const overlays=[];
 function line(points,r,m){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),m);
 }
 if(kind==='entorse'){
  // Ligaments représentés par des faisceaux schématiques.
  overlays.push([line([[-23,-33,-14],[-22,-36,0],[-13,-41,14]],2.6,gold)],[],[],
    [line([[-23,-14,-13],[-18,-9,-3],[-13,-6,5]],3.4,gold)],[]);
 }
 const fluid=[];
 if(kind==='liquide'){
  for(const [x,y,z,w,h,d] of [[-5,30,37,23,27,6],[-27,6,25,7,24,10],[14,6,25,7,24,10],[-5,12,32,20,8,5]]){
   const a=mesh(new T.SphereGeometry(1,36,24),material(0x00dfff,.72),x,y,z);
   a.userData.size=new T.Vector3(w,h,d);fluid.push(a);
  }
  const cyst=mesh(new T.SphereGeometry(1,32,18),gold,18,-16,-36);cyst.scale.set(9,18,8);overlays.push([],[],[cyst]);
 }
 if(kind==='menisque'){
  // Coupes sagittales triangulaires autour de deux arcs de plateau tibial.
  for(const side of [-1,1]){
   const pts=[],faces=[],arc=side===1?2.16:2.6;
   for(let j=0;j<=60;j++){
    const a=arc*(2*j/60-1),k=3*j;
    for(const [r,y] of [[1,-2],[1,4],[.52,-1]])pts.push(2+side*(17+16*r*Math.cos(a)),y,1+22*r*Math.sin(a));
    if(j)for(let l=0;l<3;l++){let u=k+l,v=k+(l+1)%3;faces.push(u-3,v-3,u,v-3,v,u)}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(faces);g.computeVertexNormals();mesh(g,side===1?ice:material(0x458098));
  }
  overlays.push([], [line([[22,4,-21],[29,4,-17],[34,4,-9]],1.35,gold)],
   [line([[27,4,0],[31,4,0],[36,4,0]],1.4,gold)],
   [line([[27,1,-20],[36,1,0],[27,1,20]],1.2,gold)],
   [line([[24,4,-19],[9,9,0],[24,4,19]],2,gold)],
   [mesh(new T.SphereGeometry(3),gold,11,2,-18)]);
 }
 if(kind==='cartilage'){
  // Coupe pédagogique agrandie. Les profondeurs ne sont pas des mesures cliniques.
  function layer(top,bottom,color,depth,width){
   const shape=new T.Shape();shape.moveTo(-47,bottom);shape.lineTo(-47,top);
   if(depth){shape.lineTo(-width,top);shape.bezierCurveTo(-width*.45,top,-width*.7,top-depth,0,top-depth);shape.bezierCurveTo(width*.7,top-depth,width*.45,top,width,top)}
   shape.lineTo(47,top);shape.lineTo(47,bottom);shape.closePath();
   return mesh(new T.ExtrudeGeometry(shape,{depth:36,bevelSize:.6,bevelThickness:.6,bevelSegments:3}),material(color),0,0,-18);
  }
  for(const [i,d] of [2,8,18,23].entries()){
   const w=[5,9,15,19][i],items=[layer(0,-22,0xc0ad8e,i===3?9:0,10)];
   if(i<3)items.push(layer(23,0,0x18bdd7,d,w));
   else for(const x of [-28.5,28.5])items.push(mesh(new T.BoxGeometry(37,23,36),ice,x,11.5));
   overlays.push(items);
  }
 }
 const anchors=[[-24,340,9],[-30,152,5],[-5,-71,24],[-14,-234,0],[-16,-432,0],[0,-475,65]].map(p=>new T.Vector3(...p));
 let zoomed=false,stageWidth=0,moved=false;
 let angle=start,base=start,tilt=0,raf=0,last=0,phase=0,visible=false,drag=null,manual=false;
 function draw(){
  group.rotation.set(tilt,angle,0);group.updateMatrixWorld();
  const amount=selected===0?.12:selected===1?(motion.matches?1:.72+.28*Math.sin(phase*1.6)):.28;
  fluid.forEach(a=>a.scale.copy(a.userData.size).multiplyScalar(amount));
  pins.forEach((p,i)=>{
   if(zoomed)return;
   const pos=anchors[i].clone().applyMatrix4(group.matrixWorld).project(camera);
   const left=(50+pos.x*50)*stageWidth/100;
   const shift=i===5?46:i===4?-37:0;
   p.style.left=(left+shift)+'px';p.style.top=(50-pos.y*50)+'%';
  });
  renderer.render(scene,camera);
 }
 function size(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  stageWidth=w;renderer.setSize(w,h,false);
  const focus=zoomed?anchors[selected].y:0;
  camera.position.y=focus;
  const half=zoomed?Math.max([226,260,184,233,138,130][selected],145*h/w):Math.max(span,(kind==='carte'?350:kind==='cartilage'?122:span*.94)*h/w)/2;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  camera.updateProjectionMatrix();camera.updateMatrixWorld();draw();
 }
 function tick(t){
  if(t-last>32){phase+=Math.min(70,t-last)/1000;last=t;
   angle=base+(kind==='carte'?phase*.29:Math.sin(phase*.65)*(kind==='cartilage'?.37:.5));draw()}
  raf=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(raf);
  if(visible&&!motion.matches&&!document.hidden&&!manual&&!drag){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 const toggle=box.querySelector('.spin');
 function pause(v){manual=v;toggle.textContent=v?'Animer':'Pause';sync()}
 toggle.onclick=()=>{if(manual){base=angle;phase=0}pause(!manual)};
 toggle.hidden=motion.matches;motion.addEventListener('change',()=>{toggle.hidden=motion.matches;sync();draw()});
 refresh=()=>{
  if(kind==='carte'){
   if(zoomed)size();
  }else{
  phase=0;tilt=kind==='cartilage'?.31:kind==='menisque'?(selected===3?.17:.93):0;
  base=angle=({hanche:[-.35,1.35,2.8,.12,0],liquide:[.85,.85,3.55],entorse:[1.12,.6,1.94,.83,.65],menisque:[.15,-.3,0,-1.15,.1,.4]})[kind]?.[selected]??start;
  }
  overlays.forEach((list,i)=>list.forEach(o=>o.visible=i===selected));
  for(const a of anatomy){
   const name=a.name;
   if(kind==='carte'){
    a.material=[/^Hip/,/^Femur/,/^Patella/,/^(Fibula|Tibia)/,/^Talus/,/foot|metatarsal|Navicular|Cuboid|cuneiform|Calcaneus/][selected].test(name)?ice:bone;
   }else if(kind==='hanche'){
    const focus=[/^Iliacus/,/^Gluteus_medius/,/^Gluteus_maximus/,/^Rectus_femoris/,/^Femur/][selected].test(name);
    a.visible=focus||/^(Hip|Femur)/.test(name);a.material=focus?ice:bone;
   }else if(kind==='entorse'){
    const focus=[/^$/, /^Talus/,/^Fibularis/,/^$/, /^Superficial/][selected].test(name);
    a.visible=focus||!/^Fibularis|^Superficial/.test(name);a.material=focus?ice:glass;
   }else if(kind==='menisque'){
    a.material=/^Femur/.test(name)?glass:soft;
    if(/^Femur/.test(name)&&!a.userData.offset){a.position.y+=26;a.userData.offset=true}
   }else a.material=/^Patella/.test(name)?glass:bone;
  }
  draw();sync();
 };
 if(kind==='carte'){
  const controls=document.querySelector('.atlas-controls');
  const views=[...controls.querySelectorAll('[data-view]')];
  const layers=[...controls.querySelectorAll('[data-layer]')];
  const status=controls.querySelector('[role=status]');
  const extra=new Map();
  let active='bone';
  const resetView=()=>views.forEach(v=>v.removeAttribute('aria-pressed'));
  views.forEach(v=>v.onclick=()=>{
   resetView();v.setAttribute('aria-pressed','true');
   base=angle=Number(v.dataset.view)*Math.PI;phase=0;pause(true);draw();
  });
  toggle.addEventListener('click',resetView);
  canvas.addEventListener('pointerdown',resetView);
  const zoom=controls.querySelector('[data-zoom]');
  zoom.onclick=()=>{
   zoomed=!zoomed;
   zoom.setAttribute('aria-pressed',String(zoomed));
   zoom.textContent=zoomed?'Vue entière':'Agrandir';
   pins.forEach(pin=>pin.hidden=zoomed);size();
  };
  const muscles=material(0xc78175), nerves=material(0xffcc48);
  function paint(){
   for(const [name,list] of extra)for(const obj of list)obj.visible=active===name;
   layers.forEach(l=>l.setAttribute('aria-pressed',String(l.dataset.layer===active)));
   for(const obj of anatomy){
    if(active!=='bone')obj.material=glass;
   }
  }
  const update=refresh;
  refresh=()=>{update();paint();draw()};
  layers.forEach(l=>l.onclick=async()=>{
   const key=l.dataset.layer;
   if(key===active)return;
   if(key!=='bone'&&!extra.has(key)){
    const decoder=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
    status.textContent='Chargement…';
    layers.forEach(b=>b.disabled=true);
    try{
     const loader=new GLTFLoader().setDRACOLoader(decoder);
     const {scene:model}=await loader.loadAsync('/assets/anatomy/'+key+'.glb');
     model.updateMatrixWorld(true);
     const list=[];
     model.traverse(o=>{
      if(!o.isMesh)return;
      const a=mesh(o.geometry,key==='nervous'?nerves:muscles);
      a.applyMatrix4(o.matrixWorld);a.scale.multiplyScalar(1000);
      a.position.multiplyScalar(1000).add(new T.Vector3(78,-cy,29));list.push(a);
     });
     extra.set(key,list);status.textContent='';
    }catch{status.textContent='Couche indisponible. Réessayez.';return}
    finally{decoder.dispose();layers.forEach(b=>b.disabled=false)}
   }
   active=key;refresh();
  });
  controls.hidden=false;
  canvas.addEventListener('webglcontextlost',()=>controls.hidden=true);
 }
 canvas.onpointerdown=e=>{moved=false;drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId);sync()};
 canvas.onpointermove=e=>{if(drag){if(Math.abs(e.clientX-drag[0])>5)moved=true;angle=drag[1]+(e.clientX-drag[0])*.012;draw()}};
 canvas.onlostpointercapture=()=>{drag=null;base=angle;phase=0;sync()};
 if(kind==='carte')canvas.onclick=e=>{
  if(moved||zoomed)return;
  const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(Math.abs(x-r.width/2)<r.height*.18){
   const height=510+(1-2*y/r.height)*camera.top;
   choose(height>760?0:height>505?1:height>373?2:height>135?3:height>54?4:5);revealPanel();
  }
 };
 box.classList.add('ready');size();refresh();
 new ResizeObserver(size).observe(stage);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(box);
 document.addEventListener('visibilitychange',sync);
 canvas.addEventListener('webglcontextlost',()=>{visible=false;cancelAnimationFrame(raf);box.classList.remove('ready')});
}
function start(){init().catch(()=>box.classList.remove('ready'))}
if(navigator.connection?.saveData){
 const load=document.createElement('button');load.textContent='Afficher la 3D';load.className='request-model';
 load.onclick=()=>{load.remove();start()};stage.append(load);
}else if('IntersectionObserver' in window){
 const loader=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){loader.disconnect();start()}
 },{rootMargin:'150px'});
 loader.observe(box);
}else start();
