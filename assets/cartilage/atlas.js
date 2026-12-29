// Orthographic cutaway. The section plane passes through the axes of the plugs.
let T;
function build(mode) {
  const block=new T.Group(), bone=0xd4ac87, ivory=0xffdb9c, cartilage=0x70defc;
  let seed=279;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const texture=document.createElement('canvas');
  texture.width=512;texture.height=160;
  const pen=texture.getContext('2d');
  pen.fillStyle='#ffebd4';pen.fillRect(0,0,512,160);
  for(let i=0;i<1650;i++){
    pen.fillStyle=i%3?'#87553f99':'#48263788';
    pen.beginPath();pen.ellipse(rand()*512,rand()*160,1+rand()*5,1+rand()*2,rand()*3.14,0,7);pen.fill();
  }
  const map=new T.CanvasTexture(texture);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(.19,.62);map.colorSpace=T.SRGBColorSpace;
  function add(geo,col,x,y,z,porous=false){
    const material=new T.MeshStandardMaterial({color:col,roughness:.52,map:porous?map:null});
    const mesh=new T.Mesh(geo,material);mesh.position.set(x,y,z);block.add(mesh);return mesh;
  }
  function extrude(shape,color,y,h,porous){
    const geo=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:26,bevelSegments:2,bevelSize:.009,bevelThickness:.009});
    geo.rotateX(-Math.PI/2);
    add(geo,color,0,y,0,porous);
  }
  function layer(color,y,h,holes=[],porous=false){
    const s=new T.Shape();s.moveTo(-2.8,0);
    for(const [x,r] of holes){s.lineTo(x-r,0);s.absarc(x,0,r,Math.PI,0,true)}
    s.lineTo(2.8,0);s.lineTo(2.8,1.9);s.quadraticCurveTo(2.8,2.1,2.6,2.1);
    s.lineTo(-2.6,2.1);s.quadraticCurveTo(-2.8,2.1,-2.8,1.9);s.closePath();
    extrude(s,color,y,h,porous);
  }
  function half(x,r,y,h,col,pores=false){
    const s=new T.Shape();s.moveTo(x-r,0);s.absarc(x,0,r,Math.PI,0,true);s.closePath();
    extrude(s,col,y,h,pores);
  }
  const bores=[[0,1.24],[[-.84,.077],[-.42,.077],[0,.077],[.42,.077],[.84,.077]],[[-.82,.38],[0,.38],[.82,.38]],[[0,1.24]]];
  const holes=mode===0?[]:bores[mode];
  layer(bone,-1.62,.45,[],true);
  layer(bone,-1.17,1.01,holes,true);
  layer(0xffe6c6,-.16,.16,holes);
  layer(cartilage,0,.33,[[0,1.24]]);
  if(mode===0){
    const g=new T.IcosahedronGeometry(.103,0);
    const chips=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.65}),300);
    const chip=new T.Object3D();
    let n=0;
    for(let i=0;i<3;i++)for(let a=-6;a<=6;a++)for(let b=0;b<=6;b++){
      if(a*a+b*b>41)continue;
      chip.position.set(a*.18+(rand()-.5)*.084,.055+i*.104+rand()*.019,-b*.18-.057);
      chip.rotation.set(rand()*.6,rand()*6,rand()*.55);
      chip.scale.set(.84+rand()*.35,.46+rand()*.22,.8+rand()*.43);
      chip.updateMatrix();
      chips.setMatrixAt(n,chip.matrix);
      chips.setColorAt(n++,new T.Color(rand()>.4?0x9ffff6:0x50cacf));
    }
    chips.count=n;block.add(chips);
  }else if(mode===1){
    for(const [x,r] of holes){
      half(x,r*.7,-1.19,1.19,0xcc3a43);
      add(new T.SphereGeometry(.094,16,12),0xf45157,x,.068,-.052);
    }
  }else {
    for(const [x,r] of holes){
      const offset=mode===3?.54:x===0?.73:.04;
      half(x,r-.025,-1.12+offset,1.01,ivory,true);
      half(x,r-.025,-.11+offset,.11,0xf5c080);
      half(x,r-.025,offset,.33,0x24ecd6);
    }
  }
  return block;
}
class CartilageAtlas extends HTMLElement {
  connectedCallback(){
    if(this.lazy)return;
    this.lazy=new IntersectionObserver(async ([e])=>{
      if(!e.isIntersecting)return;
      const observer=this.lazy;
      observer.disconnect();
      try{T=await import('../gestes/three-3e690ac7d180b0.js')}catch{}
      if(observer===this.lazy&&this.isConnected)this.init();
    },{rootMargin:'300px'});
    this.lazy.observe(this);
  }
  init(){
    const buttons=[...this.querySelectorAll('button')],stage=this.querySelector('.ca-view');
    const renderer=(()=>{try{return new T.WebGLRenderer({alpha:true,antialias:true})}catch{return null}})();
    let mode=-1,scene,model,frame,last=0,phase=0,shown=false;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    if(renderer){
      stage.append(renderer.domElement);
      renderer.domElement.setAttribute('aria-hidden','true');
      scene=new T.Scene();
      const camera=new T.OrthographicCamera(-4,4,2.35,-2.35,.1,50);
      camera.position.set(0,5.6,10);camera.lookAt(0,-.12,0);
      scene.add(new T.HemisphereLight(0xf6fcff,0xdac6be,1.7));
      const key=new T.DirectionalLight(0xffffff,2.1);key.position.set(-4,7,5);scene.add(key);
      const pivot=new T.Group();scene.add(pivot);
      this.paint=()=>{
        if(!model || !stage.clientWidth)return;
        const w=stage.clientWidth,h=stage.clientHeight;
        renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h,false);
        const size=Math.max(2.25,3.54*h/w);
        Object.assign(camera,{left:-size*w/h,right:size*w/h,top:size,bottom:-size});
        camera.updateProjectionMatrix();renderer.render(scene,camera);
      };
      this.draw=()=>renderer.render(scene,camera);
      this.mount=group=>{group.position.set(0,.27,1);pivot.add(group);pivot.rotation.y=-.23;this.paint()};
      this.rotate=()=>{pivot.rotation.y=-.23+.36*Math.sin(phase);this.draw()};
      this.resize=new ResizeObserver(this.paint);this.resize.observe(stage);
      renderer.domElement.addEventListener('webglcontextlost',()=>this.classList.remove('ca-live'));
      renderer.domElement.addEventListener('webglcontextrestored',()=>{this.paint();this.classList.add('ca-live')});
    }
    const clear=()=>{
      if(!model)return;
      model.removeFromParent();
      const resources=new Set();
      model.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();resources.add(m.geometry);resources.add(m.material);if(m.material.map)resources.add(m.material.map)});
      resources.forEach(r=>r.dispose());
    };
    const choose=i=>{
      if(mode===i)return;
      mode=i;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      this.querySelectorAll('[data-cap]').forEach((el,j)=>el.hidden=j!==i);
      this.querySelector('img').src='/assets/cartilage/cut-'+i+'.svg';
      if(renderer){clear();model=build(i);this.mount(model);this.rotate();this.classList.add('ca-live')}
    };
    buttons.forEach((b,i)=>b.onclick=()=>choose(i));
    choose(Number(this.dataset.start));this.classList.add('ca-active');
    const step=t=>{
      if(t-last>40){phase+=Math.min(80,t-last)*.00038;last=t;this.rotate()}
      frame=requestAnimationFrame(step);
    };
    const update=()=>{
      cancelAnimationFrame(frame);
      if(shown&&renderer&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(step);
    };
    this.observer=new IntersectionObserver(([e])=>{shown=e.isIntersecting;update()});
    this.observer.observe(this);
    reduced.addEventListener('change',update);document.addEventListener('visibilitychange',update);
    this.stop=()=>{shown=false;update();this.resize?.disconnect();this.observer.disconnect();this.observer=null;clear();renderer?.dispose();renderer?.domElement.remove();reduced.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)};
  }
  disconnectedCallback(){this.lazy?.disconnect();this.lazy=null;this.stop?.();this.stop=null}
}
customElements.define('cartilage-atlas',CartilageAtlas);
