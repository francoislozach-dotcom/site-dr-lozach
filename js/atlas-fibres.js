// Educational reconstructions in right Z-Anatomy space (mm), not segmented tissue.
// Endpoints on Hip bone / Fibula and Tibia. Internal controls shape the free edge.
const paths={
 meralgia:[[-117.525,947.991,55.406],[-112,940,60],[-106.5,932,61.8],[-95,917,63],[-70,890,65],[-43,866,61],[-15.026,849.225,55.262]],
 soleus:[[-106.925,361.746,-53.071],[-102,354,-57],[-95,346,-56.4],[-89,341,-51.8],[-82,336,-42],[-73.772,327.975,-33.856]]
};
export function addFibres(T,group,origin,kind){
 const hip=kind==='meralgia';
 const curve=new T.CatmullRomCurve3(paths[kind].map(p=>new T.Vector3(...p)));
 const pos=[],tri=[],col=[],steps=64,segments=32;
 // Oval cross-section. The broad aspect is visible in frontal/posterior view.
 for(let i=0;i<=steps;i++){
  const t=i/steps,p=curve.getPointAt(t),axis=curve.getTangentAt(t);
  const width=new T.Vector3(-axis.y,axis.x,0).normalize();
  const depth=axis.clone().cross(width);
  const flare=1+.36*Math.pow(2*t-1,4);
  for(let j=0;j<segments;j++){
   const a=j*2*Math.PI/segments;
   const point=p.clone().addScaledVector(width,(hip?4.6:3.3)*flare*Math.cos(a))
    .addScaledVector(depth,(hip?1.5:1)*Math.sin(a));
   pos.push(...point.multiplyScalar(.001).toArray());
   const tone=j%2?.68:1;
   col.push(tone*.19,tone*.9,tone);
   if(i){
    const u=i*segments+j,v=i*segments+(j+1)%segments;
    tri.push(u-segments,v-segments,u,u,v-segments,v);
   }
  }
 }
 for(let j=1;j<segments-1;j++){
  const end=steps*segments;
  tri.push(0,j+1,j,end,end+j,end+j+1);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 g.setIndex(tri);g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,transparent:true,
  opacity:.8,roughness:.65,emissive:0x064c60,depthWrite:false}));
 mesh.name=hip?'Inguinal ligament':'Soleal fibrous arch';
 mesh.position.copy(origin);mesh.renderOrder=3;group.add(mesh);
}
