// Curved osteochondral section. The front plane crosses the axes of the plugs.
let T;
function build(mode,map) {
  const block=new T.Group();
  let seed=279;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const height=(x,z)=>.16-.062*x*x-.095*(z+.83)**2+.013*Math.sin(x*3+z);
  const materials={
    bone:{map,bumpMap:map,bumpScale:.035,roughness:.89},
    plate:{roughness:.57},
    cap:{roughness:.38},
    blood:{roughness:.28}
  };
  // Split long edges before bending to keep the surface and its cut edge continuous.
  function bend(geo,kind,base,depth,plug){
    const src=geo.attributes.position, pts=[],uv=[],rgb=[];
    const c=new T.Color(),cap=kind==='cap',bone=kind==='bone';
    const shift=plug ? .23 : 0;
    function vertex(p,side,face){
      const {x,y,z}=p;
      const t=Math.max(0,Math.min(1,(y-base)/depth));
      const d=Math.hypot(x,z);
      const n=.012*Math.sin(16*x+4*z)*Math.cos(13*z)+.005*Math.sin(32*z-21*x);
      const slope=height(x,z);
      const k=1+.022*y;
      pts.push(x*k,y+slope+(cap?t*n*.48:0),z*k);
      const cut=face>.95&&Math.abs(z)<.012;
      const u=side?x+z*.87:x,v=side?y:-z;
      uv.push(.5+u*.154+shift,.63+v*.44+shift);
      if(bone){
        const shade=plug ? 1.28 : .46+.5*Math.min(1,(y+1.54)/1.54);
        c.setHex(0xfff8ee).multiplyScalar(shade*(side&&!cut?.54:1));
      }else if(cap){
        c.setHex(plug?0x127c74:0x215677).lerp(new T.Color(plug?0x4ed2bd:0x74b9d1),Math.pow(t,.68));
        if(!side&&t>.9)c.lerp(new T.Color(0xe4fdff),.049+.045*Math.sin(x*2+z*2));
        if(!plug)c.multiplyScalar(.84+.16*Math.min(1,Math.abs(d-1.24)*4));
        c.multiplyScalar((1+n*1.6)*(plug ? .91 : 1));
        if(plug && side)c.multiplyScalar(.84+.23*t);
      }else if(kind==='plate'){
        c.setHex(0xc19670).lerp(new T.Color(0xffedcd),t);
        if(!side&&t>.8)c.multiplyScalar(.74+.12*Math.cos(x*7+z*6));
      }else c.setHex(0x9e2131);
      rgb.push(c.r,c.g,c.b);
    }
    const a=new T.Vector3(),b=new T.Vector3(),cc=new T.Vector3();
    function tri(p,q,r,side,face){
      const ab=p.distanceToSquared(q),bc=q.distanceToSquared(r),ca=r.distanceToSquared(p);
      const m=Math.max(ab,bc,ca);
      if(m>.065){
        if(m===bc)[p,q,r]=[q,r,p];else if(m===ca)[p,q,r]=[r,p,q];
        const mid=p.clone().lerp(q,.5);
        tri(p,mid,r,side,face);tri(mid,q,r,side,face);return;
      }
      vertex(p,side,face);vertex(q,side,face);vertex(r,side,face);
    }
    for(let i=0;i<src.count;i+=3){
      a.fromBufferAttribute(src,i);b.fromBufferAttribute(src,i+1);cc.fromBufferAttribute(src,i+2);
      const normal=new T.Triangle(a,b,cc).getNormal(new T.Vector3());
      tri(a,b,cc,Math.abs(normal.y)<.64,normal.z);
    }
    geo.dispose();
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    // Smooth only the articular surface, preserving the section plane.
    const pos=g.attributes.position,normal=g.attributes.normal;
    for(let i=0;i<pos.count;i++){
      if(normal.getY(i)>.91){
        const x=pos.getX(i),z=pos.getZ(i);
        const v=new T.Vector3(.124*x-.039*Math.cos(x*3+z),1,.19*(z+.83)-.013*Math.cos(x*3+z)).normalize();
        normal.setXYZ(i,v.x,v.y,v.z);
      }
    }
    const material=new T.MeshStandardMaterial({...materials[kind],vertexColors:true});
    if(cap)material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float edge = pow(1.0-max(0.0,dot(normal,normalize(vViewPosition))),2.0);
        float band = dot(reflect(-normalize(vViewPosition),normal),normalize(vec3(-.25,.78,-.57)));
        outgoingLight += vec3(.17,.43,.58)*edge + vec3(.27,.34,.36)*smoothstep(.976,.999,band);
        #include <opaque_fragment>`);
    };
    block.add(new T.Mesh(g,material));
  }
  function extrude(shape,kind,y,h,plug=false){
    const bevel=kind==='cap' ? .029 : 0;
    const geo=new T.ExtrudeGeometry(shape,{depth:h-2*bevel,curveSegments:16,bevelEnabled:bevel>0,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel});
    geo.rotateX(-Math.PI/2);geo.translate(0,y+bevel,0);
    bend(geo,kind,y,h,plug);
  }
  function layer(kind,y,h,holes=[]){
    const s=new T.Shape();s.moveTo(-2.87,0);
    for(const [x,r] of holes){s.lineTo(x-r,0);s.absarc(x,0,r,Math.PI,0,true)}
    s.lineTo(2.87,0);s.bezierCurveTo(2.86,1.74,2.48,2.47,.12,2.51);
    s.bezierCurveTo(-2.14,2.48,-2.87,2.15,-2.87,0);s.closePath();
    extrude(s,kind,y,h);
  }
  function half(x,r,y,h,kind){
    const s=new T.Shape();s.moveTo(x-r,0);s.absarc(x,0,r,Math.PI,0,true);s.closePath();
    extrude(s,kind,y,h,true);
  }
  const holes=[[],[[-.97,.057],[-.49,.055],[0,.058],[.49,.054],[.97,.057]],[[-.82,.38],[0,.38],[.82,.38]],[[0,1.24]]][mode];
  const bottom=mode===1?-.82:-1.17;
  layer('bone',-1.54,1.54+bottom);
  layer('bone',bottom,-.115-bottom,holes);
  layer('plate',-.115,.115,holes);
  layer('cap',0,.35,mode===2?holes:[[0,1.24]]);
  if(mode===0){
    const shard=new T.IcosahedronGeometry(.103,1);
    const v=shard.attributes.position;
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),z=v.getZ(i);
      const scale=1+.22*Math.sin(52*x+71*y-27*z);
      v.setXYZ(i,x*scale,y*scale,z*scale);
    }
    shard.computeVertexNormals();
    const chips=new T.InstancedMesh(shard,new T.MeshStandardMaterial({roughness:.39}),320);
    const chip=new T.Object3D();
    let n=0;
    for(let i=0;i<3;i++)for(let a=-6;a<=6;a++)for(let b=0;b<=6;b++){
      if(a*a+b*b>41)continue;
      const x=a*.177+(rand()-.5)*.11,z=-b*.18-.064+rand()*.064;
      chip.position.set(x,height(x,z)+.044+i*.103+rand()*.046,z);
      chip.rotation.set(rand()*.7,rand()*6,rand()*.66);
      chip.scale.set(.79+rand()*.52,.42+rand()*.28,.83+rand()*.4);
      chip.updateMatrix();chips.setMatrixAt(n,chip.matrix);
      chips.setColorAt(n++,new T.Color(0x4bbcad).lerp(new T.Color(0xcffff2),rand()*.65).multiplyScalar(.56+i*.23));
    }
    chips.count=n;block.add(chips);
  }else if(mode===1){
    const drop=new T.SphereGeometry(1,24,16),red=new T.MeshStandardMaterial({color:0xb52531,roughness:.22});
    for(const [x,r] of holes)half(x,r*.77,bottom,-bottom,'blood');
    for(const [x,z] of [...holes.map(([x])=>[x,-.06]),[-.71,-.51],[-.18,-.56],[.32,-.47],[.77,-.55],[.04,-.96]]){
      const bead=new T.Mesh(drop,red);bead.position.set(x,height(x,z),z);
      bead.scale.set(.062+.052*rand(),.025+.049*rand(),.075+rand()*.04);block.add(bead);
    }
  }else{
    for(const [x,r] of holes){
      const offset=mode===3?.48:x===0?.65:0;
      half(x,r-.025,-1.15+offset,1.035,'bone');
      half(x,r-.025,-.115+offset,.115,'plate');
      half(x,r-.046,offset,.35,'cap');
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
    let map;
    if(renderer){
      map=new T.TextureLoader().load('/assets/cartilage/trabecules.webp',()=>{if(this.isConnected)this.draw?.()});
      map.colorSpace=T.SRGBColorSpace;
      map.wrapS=map.wrapT=T.MirroredRepeatWrapping;
      map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
      stage.append(renderer.domElement);
      renderer.domElement.setAttribute('aria-hidden','true');
      scene=new T.Scene();
      const camera=new T.OrthographicCamera(-4,4,2.35,-2.35,.1,50);
      camera.position.set(0,5.6,10);camera.lookAt(0,-.12,0);
      scene.add(new T.HemisphereLight(0xe0f3ff,0x956456,1.18));
      const key=new T.DirectionalLight(0xfff9f0,1.87);key.position.set(-4,7,5);scene.add(key);
      const rim=new T.DirectionalLight(0x8bdcff,.72);rim.position.set(3,3,-6);scene.add(rim);
      const pivot=new T.Group();scene.add(pivot);
      this.paint=()=>{
        if(!model || !stage.clientWidth)return;
        const w=stage.clientWidth,h=stage.clientHeight;
        renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h,false);
        const size=Math.max(2.12,3.33*h/w);
        Object.assign(camera,{left:-size*w/h,right:size*w/h,top:size,bottom:-size});
        camera.updateProjectionMatrix();renderer.render(scene,camera);
      };
      this.draw=()=>renderer.render(scene,camera);
      this.mount=group=>{group.position.set(0,.56,1.08);pivot.add(group);pivot.rotation.y=-.23;this.paint()};
      this.rotate=()=>{pivot.rotation.y=-.18+.32*Math.sin(phase);this.draw()};
      this.resize=new ResizeObserver(this.paint);this.resize.observe(stage);
      renderer.domElement.addEventListener('webglcontextlost',()=>this.classList.remove('ca-live'));
      renderer.domElement.addEventListener('webglcontextrestored',()=>{this.paint();this.classList.add('ca-live')});
    }
    const clear=()=>{
      if(!model)return;
      model.removeFromParent();
      const resources=new Set();
      model.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();resources.add(m.geometry);resources.add(m.material);});
      resources.forEach(r=>r.dispose());
    };
    const choose=i=>{
      if(mode===i)return;
      mode=i;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      this.querySelectorAll('[data-cap]').forEach((el,j)=>el.hidden=j!==i);
      this.querySelector('img').src='/assets/cartilage/cut-'+i+'.svg';
      if(renderer){clear();model=build(i,map);this.mount(model);this.rotate();this.classList.add('ca-live')}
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
    this.stop=()=>{shown=false;update();this.resize?.disconnect();this.observer.disconnect();this.observer=null;clear();map?.dispose();renderer?.dispose();renderer?.domElement.remove();reduced.removeEventListener('change',update);document.removeEventListener('visibilitychange',update)};
  }
  disconnectedCallback(){this.lazy?.disconnect();this.lazy=null;this.stop?.();this.stop=null}
}
customElements.define('cartilage-atlas',CartilageAtlas);
