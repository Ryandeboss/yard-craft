import {useMemo,useEffect,useRef} from 'react';
import * as THREE from 'three';
type V=[number,number,number];
function Branch({start,end,r}:{start:V;end:V;r:number}){
 const a=new THREE.Vector3(...start),b=new THREE.Vector3(...end),d=b.clone().sub(a);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());
 return <mesh position={a.add(b).multiplyScalar(.5)} quaternion={q} castShadow><cylinderGeometry args={[r*.48,r,d.length(),7]}/><meshStandardMaterial color="#79634d" roughness={1}/></mesh>;
}
function Leaves({shrub=false}:{shrub?:boolean}){
 const ref=useRef<THREE.InstancedMesh>(null);const count=shrub?330:1000;
 const geo=useMemo(()=>{const g=new THREE.PlaneGeometry(.16,.085);g.rotateX(Math.PI/2);return g},[]);
 const mat=useMemo(()=>new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:1,color:'#ffffff'}),[]);
 useEffect(()=>()=>{geo.dispose();mat.dispose()},[geo,mat]);
 useEffect(()=>{if(!ref.current)return;let seed=19;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};const dummy=new THREE.Object3D(),col=new THREE.Color();for(let i=0;i<count;i++){const a=rnd()*Math.PI*2,b=Math.acos(2*rnd()-1),r=Math.cbrt(rnd());const group=i%7,angle=group*2.399;const cx=shrub?0:Math.cos(angle)*.62,cz=shrub?0:Math.sin(angle)*.62,cy=shrub?.45:2.5+(group%3)*.28;const s=shrub?.55:.92;dummy.position.set(cx+r*s*Math.sin(b)*Math.cos(a),cy+r*s*Math.cos(b),cz+r*s*Math.sin(b)*Math.sin(a));dummy.rotation.set(rnd()*Math.PI,rnd()*6,rnd()*Math.PI);dummy.scale.setScalar(.65+rnd()*1.4);dummy.updateMatrix();ref.current.setMatrixAt(i,dummy.matrix);col.setHSL(.23+rnd()*.08,.32+rnd()*.25,.22+rnd()*.23);ref.current.setColorAt(i,col)}ref.current.instanceMatrix.needsUpdate=true;if(ref.current.instanceColor)ref.current.instanceColor.needsUpdate=true;ref.current.computeBoundingSphere()},[count,shrub]);
 return <instancedMesh ref={ref} args={[geo,mat,count]} castShadow receiveShadow/>;
}
export default function Plant({kind='tree'}:{kind?:string}){
 if(kind==='flowers'||kind==='planter')return <group><mesh position={[0,.18,0]} castShadow receiveShadow><boxGeometry args={[1,.36,.8]}/><meshStandardMaterial color="#80634f" roughness={.95}/></mesh><mesh position={[0,.37,0]}><boxGeometry args={[.88,.04,.68]}/><meshStandardMaterial color="#493d30"/></mesh>{Array.from({length:15},(_,i)=>{const x=(i%5-2)*.17,z=(Math.floor(i/5)-1)*.19,h=.2+(i%3)*.07;return <group key={i} position={[x,.39,z]}><Branch start={[0,0,0]} end={[.03,h,0]} r={.018}/>{[0,1,2,3,4].map(k=><mesh key={k} position={[.03+Math.cos(k*1.256)*.05,h,Math.sin(k*1.256)*.05]} rotation={[0,k*1.256,0]}><sphereGeometry args={[.045,6,4]}/><meshStandardMaterial color={['#e0bc70','#b96e84','#f4e9d2'][i%3]}/></mesh>)}<mesh position={[.03,h+.015,0]}><sphereGeometry args={[.035,6,5]}/><meshStandardMaterial color="#d9a14b"/></mesh></group>})}</group>;
 if(kind==='shrub')return <group><Leaves shrub/></group>;
 return <group><Branch start={[0,0,0]} end={[.05,2.8,0]} r={.17}/>{Array.from({length:7},(_,i)=>{const a=i*2.399;return <Branch key={i} start={[.02,1.2+i*.16,0]} end={[Math.cos(a)*.85,2.6+i%3*.25,Math.sin(a)*.85]} r={.075}/>})}<Leaves/></group>;
}
