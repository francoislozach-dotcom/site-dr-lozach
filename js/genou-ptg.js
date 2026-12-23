// Right knee: Z-Anatomy / BodyParts3D, CC BY-SA 4.0. Dimensions in mm.
// Generic components for explanation only. Not a surgical planning model.
function implants(T, partial) {
  const group = new T.Group(), upper = new T.Group(), lower = new T.Group(), bearing = new T.Group();
  group.add(upper, lower, bearing);
  const metal = new T.MeshStandardMaterial({color:0x9db6cc,metalness:.82,roughness:.24,side:T.DoubleSide});
  const plastic = new T.MeshStandardMaterial({color:0x54e2f5,roughness:.38});
  const add=(parent,geometry,mat=metal)=>{
    const part=new T.Mesh(geometry,mat);
    parent.add(part);
    return part;
  };
  // Sagittal J profile, swept across each condyle. Front flange only on PTG.
  function condyle(x,width){
    const s=new T.Shape();
    s.moveTo(-26,23);
    s.bezierCurveTo(-31,11,-22,0,-9,0);
    s.lineTo(7,0);
    s.bezierCurveTo(20,0,26,10,27,19);
    if(!partial){s.lineTo(31,35);s.lineTo(27,35)}
    else s.lineTo(22,19);
    s.lineTo(17,9);s.lineTo(-14,9);s.lineTo(-21,16);s.lineTo(-21,23);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:width,bevelSegments:5,bevelSize:1.6,bevelThickness:2,curveSegments:26});
    g.translate(0,0,-width/2);g.rotateY(-Math.PI/2);
    add(upper,g).position.set(x,0,-1);
  }
  condyle(23,partial?18:24);
  if(!partial){
    condyle(-14,24);
    // Trochlear groove linking the two anterior flanges.
    const verts=[],tri=[];
    for(let i=0;i<=36;i++){
      const u=i/36, x=4.5+22*(u-.5),groove=5*Math.sin(Math.PI*u)**2;
      for(let j=0;j<=32;j++){
        const v=j/32;
        verts.push(x,6+v*30,19+12*Math.sqrt(v)-groove+1.5*Math.sin(Math.PI*v));
        if(i&&j){const k=i*33+j;tri.push(k-34,k-1,k,k-34,k,k-33)}
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(tri);geo.computeVertexNormals();add(upper,geo);
  }
  function platform(parent,y,height,inset,mat){
    const s=new T.Shape();
    if(partial){
      s.moveTo(-12,-19);s.quadraticCurveTo(-4,-29,7,-24);
      s.bezierCurveTo(18,-16,18,14,7,21);s.quadraticCurveTo(-3,27,-12,18);s.closePath();
    }else{
      s.moveTo(0,-15);s.bezierCurveTo(-43,-40,-49,7,-26,19);
      s.bezierCurveTo(-12,27,12,27,26,19);
      s.bezierCurveTo(49,7,43,-40,0,-15);
    }
    const g=new T.ExtrudeGeometry(s,{depth:height-1.6,bevelSize:.8,bevelThickness:.8,bevelSegments:4,curveSegments:32});
    g.rotateX(Math.PI/2);
    const o=add(parent,g,mat);o.position.set(partial?23:4,y-.8,-1);o.scale.set(inset,1,inset);
  }
  platform(lower,-8.6,3,1,metal);platform(bearing,-1.7,6.9,.94,plastic);
  add(lower,new T.CylinderGeometry(partial?3:7,partial?2:5,partial?12:30,32)).position.set(partial?23:4,partial?-17:-26,-1);
  return {group,upper,lower,bearing};
}
// Shape the anterior and posterior bone surfaces under the femoral shell.
function prepareFemur(v,partial){
  if(partial && v.x<8)return v;
  const t=Math.max(0,Math.min(1,(v.y-9)/29));
  v.z=Math.max(-17-19*t, Math.min(15+17*t,v.z));
  return v;
}
async function mount(el){
  const [T,{GLTFLoader},{DRACOLoader},{RoomEnvironment}]=await Promise.all(
    ['three.module.min','GLTFLoader','DRACOLoader','RoomEnvironment'].map(f=>import('./vendor/three/'+f+'.js')));
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.localClippingEnabled=true;
  const decoder=new DRACOLoader().setDecoderPath('/assets/anatomy/draco/');
  let source;
  try{source=(await new GLTFLoader().setDRACOLoader(decoder).loadAsync('/assets/anatomy/skeleton.glb')).scene}
  finally{decoder.dispose()}
  source.updateMatrixWorld(true);
  const scene=new T.Scene(),root=new T.Group(),cam=new T.OrthographicCamera(-1,1,1,-1,1,800);
  const env=new T.PMREMGenerator(renderer);
  scene.environment=env.fromScene(new RoomEnvironment(renderer),.04).texture;env.dispose();
  const light=new T.DirectionalLight(0xfff6ea,1.9);light.position.set(-2,3,4);
  const rim=new T.DirectionalLight(0x5bcfff,2.4);rim.position.set(1,1,-2);
  scene.add(root,light,rim,new T.HemisphereLight(0xedffff,0x354558,.8));
  cam.position.set(0,37,390);cam.lookAt(0,0,0);
  const total=implants(T,false),partial=implants(T,true),bones=new T.Group();
  root.add(total.group,partial.group,bones);
  const medial=new T.Plane(),normal=new T.Vector3(-1,0,0);
  source.traverse(m=>{
    if(!m.isMesh||! /^(Femur|Tibia\.|Fibula\.|Tibia[r_]|Fibula[r_])/i.test(m.name))return;
    const g=m.geometry.clone().applyMatrix4(m.matrixWorld);
    g.scale(1000,1000,1000);g.translate(80,-430,30);
    const mat=new T.MeshStandardMaterial({color:0xe4d8c3,roughness:.82,side:T.DoubleSide});
    const bone=new T.Mesh(g,mat);
    const top=/Femur/.test(m.name);
    if(top){
      bone.userData.geometry=[false,true].map(partial=>{
        const geo=g.clone(),p=geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const v=prepareFemur(new T.Vector3().fromBufferAttribute(p,i),partial);
          p.setZ(i,v.z);
        }
        geo.computeVertexNormals();
        return geo;
      });
    }
    bone.userData.cut=new T.Plane(new T.Vector3(0,top?1:-1,0),top?-9:-11.6);
    bone.userData.isFibula=/Fibula/.test(m.name);
    bones.add(bone);
  });
  if(bones.children.length!==3)throw Error('Missing bone');
  const canvas=renderer.domElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let mode='',visible=false,raf=0,last=0,phase=0;
  function paint(){
    root.rotation.y=-.28+.99*Math.sin(phase);
    medial.normal.copy(normal).applyQuaternion(root.quaternion);medial.constant=8;
    renderer.render(scene,cam);
  }
  function select(key){
    if(mode===key)return;
    mode=key;
    const puc=mode==='partial', split=mode==='parts';
    total.group.visible=!puc;partial.group.visible=puc;bones.visible=!split;
    total.upper.position.y=split?21:0;total.lower.position.y=split?-21:0;
    for(const bone of bones.children){
      if(bone.userData.isFibula)continue;
      if(bone.userData.geometry)bone.geometry=bone.userData.geometry[Number(puc)];
      bone.material.clippingPlanes=puc?[bone.userData.cut,medial]:[bone.userData.cut];
      bone.material.clipIntersection=puc;
      bone.material.needsUpdate=true;
    }
    el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===key)));
    el.querySelector('output').textContent=el.querySelector('[data-view="'+key+'"]').dataset.info;
    paint();
  }
  function size(){
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    const half=Math.max(79,61*h/w);
    cam.top=half;cam.bottom=-half;cam.right=half*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();
    renderer.setSize(w,h,false);paint();
  }
  // Keep the 30 Hz cadence on 60, 90, 120 and 144 Hz screens.
  const interval=1000/30;
  let due=0;
  function tick(now){
    if(now>=due-.5){
      phase+=Math.min(now-last,80)*Math.PI/10000;
      last=now;
      due+=interval;
      if(due<=now)due=now+interval;
      paint();
    }
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    if(visible&&!motion.matches&&!document.hidden&&!renderer.getContext().isContextLost()){
      last=performance.now();due=last+interval;raf=requestAnimationFrame(tick);
    }
  }
  const stage=el.querySelector('.ptg-model');
  stage.append(canvas);select('total');size();el.classList.add('ready');
  el.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>select(b.dataset.view)));
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(stage);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();el.classList.remove('ready');sync()});
  canvas.addEventListener('webglcontextrestored',()=>{size();el.classList.add('ready');sync()});
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
}
const box=document.querySelector('[data-ptg]');
const start=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){start.disconnect();mount(box).catch(e=>console.warn('Illustration fixe du genou',e))}
},{rootMargin:'240px'});
start.observe(box);
