// Coupe de principe, sans échelle. Le plan antérieur passe au centre du défaut.
import * as T from '/js/vendor/three/three.module.min.js';
const panel=document.querySelector('[data-depth]');
function start(){
 const stage=panel.querySelector('.cp-stage'),scene=new T.Scene(),group=new T.Group();
 const camera=new T.OrthographicCamera(-3,3,3,-3,.1,80);
 camera.position.set(0,0,14);
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));
 const lamp=new T.DirectionalLight(0xfffaf0,2.1),rim=new T.DirectionalLight(0x86ebff,2);
 lamp.position.set(-3,5,4);rim.position.set(2,3,-3);
 scene.add(group,lamp,rim,new T.HemisphereLight(0xe4f6ff,0xa18b83,1.3));
 let active=0,phase=0,raf=0,visible=false,last=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const draw=()=>{group.rotation.set(.37,-.21+.34*Math.sin(phase),0);renderer.render(scene,camera)};
 const map=new T.TextureLoader().load('/assets/cartilage/trabecules.webp',draw);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(.45,.45);
 function layer(shape,y,h,color,bone=false){
  const geometry=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:44});
  const material=new T.MeshStandardMaterial({color,roughness:bone?.88:.38,...(bone?{map,bumpMap:map,bumpScale:.04}:{})});
  const mesh=new T.Mesh(geometry,material);
  mesh.rotation.x=-Math.PI/2;mesh.position.set(0,y,.93);group.add(mesh);return mesh;
 }
 function slice(r){
  const s=new T.Shape();s.moveTo(-2,0);s.lineTo(-r,0);
  if(r)s.absarc(0,0,r,Math.PI,0,true);
  s.lineTo(2,0);s.lineTo(2,1.86);s.lineTo(-2,1.86);s.closePath();return s;
 }
 function plug(){const s=new T.Shape();s.absarc(0,0,.79,0,Math.PI,false);s.closePath();return s}
 layer(slice(0),-1.1,.62,0xffddb4,true);
 layer(slice(.8),-.48,1.1,0xffddb4,true);
 layer(slice(.8),.62,.12,0xffe6ca);
 layer(slice(.8),.74,.44,0x75d7eb);
 const graft=layer(plug(),-.48,1.22,0xe9a062,true),cap=layer(plug(),.74,.43,0x39e9c6);
 const fragments=new T.Group();group.add(fragments);
 const geo=new T.IcosahedronGeometry(.046,0),mat=new T.MeshStandardMaterial({color:0xb1f9e9});
 for(let n=0;n<64;n++){
  const a=n*2.4,r=.74*Math.sqrt(n/64),p=new T.Mesh(geo,mat);
  p.position.set(r*Math.cos(a),1.16,.93-Math.abs(r*Math.sin(a)));fragments.add(p);
 }
 const btns=[...panel.querySelectorAll('button')],notes=[...panel.querySelectorAll('figcaption span')];
 function select(i){
  active=i;graft.visible=active>0;cap.visible=fragments.visible=active===2;
  btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));notes.forEach((n,j)=>n.hidden=i!==j);draw();
 }
 function fit(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  const half=Math.max(2.28,2.58*h/w);
  Object.assign(camera,{top:half,bottom:-half,left:-half*w/h,right:half*w/h});
  camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();
 }
 function tick(t){if(last)phase+=Math.min(50,t-last)*.00052;last=t;draw();raf=requestAnimationFrame(tick)}
 function update(){cancelAnimationFrame(raf);last=0;if(visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick)}
 stage.append(renderer.domElement);fit();select(0);panel.classList.add('ready');
 btns.forEach((b,i)=>b.onclick=()=>select(i));
 new ResizeObserver(fit).observe(stage);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(stage);
 document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update);
}
if(panel)new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){obs.disconnect();try{start()}catch{panel.classList.remove('ready')}}},{rootMargin:'150px'}).observe(panel);
