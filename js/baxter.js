// Teaching reconstruction in the right foot's source frame (mm). Not surgical coordinates.
// PMID 12197005, Diagnostics 10(3):160. Only the main course to ADM is represented.
export const pathMM=[
 [-60.05,50,-50],[-63,45,-49],[-66,39,-46.5],[-68.6,34,-43.8],
 [-70,31,-41],[-70.1,29,-39.2],[-70.2,27,-38],
 [-71.2,25,-37.4],[-72.4,24,-37.2],[-73.1,23.55,-37.2],
 [-74,22.94,-37.2],[-75,22.61,-37.2],[-76,22.73,-37.2],[-77,22.91,-37.2],
 [-79,22.98,-37.2],[-81,22.76,-37.2],[-83,22.12,-37.2],[-85,20.78,-37.2],
 [-87,19.87,-37.2],[-90,19.7,-37.2],[-93,20,-37.2]
];
export function addBranch(T,group){
 const curve=new T.CatmullRomCurve3(pathMM.map(p=>new T.Vector3(...p).multiplyScalar(.001)));
 const geometry=new T.TubeGeometry(curve,128,.00071,12,false);
 const material=new T.MeshStandardMaterial({color:0xffe04d,emissive:0xffb400,emissiveIntensity:.75,roughness:.5,transparent:true,depthTest:false,depthWrite:false});
 const pulse={value:-1};
 material.onBeforeCompile=s=>{
  s.uniforms.progress=pulse;
  s.vertexShader='varying float arc;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n arc=uv.x;');
  s.fragmentShader='varying float arc; uniform float progress;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   float glow=1.-smoothstep(.0,.125,abs(progress-arc));
   outgoingLight=vec3(1.,.75,.04)*(.68+.32*abs(normal.z))+glow*vec3(.72,.86,1.);
   #include <opaque_fragment>`);
 };
 const line=new T.Mesh(geometry,material);
 line.position.set(.076,-.1,.044);line.renderOrder=4;group.add(line);
 return pulse;
}
