import {useMemo,useEffect,useState} from 'react';
import * as THREE from 'three';
import {materialById,type Material,type Category} from './catalog';
import {type Project,type Patio,type Placed,isPergola} from './project';
import type {ThreeEvent} from '@react-three/fiber';
function texture(color:string,pattern:string){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d')!;
 g.fillStyle=color;g.fillRect(0,0,256,256);
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let i=0;i<8500;i++){g.fillStyle=rnd()>.5?'rgba(255,255,255,.09)':'rgba(0,0,0,.09)';g.fillRect(rnd()*256,rnd()*256,2+rnd()*4,2+rnd()*4);}
 if(pattern!=='plain'){g.strokeStyle='rgba(40,35,28,.35)';g.lineWidth=3;const step=pattern==='grid'?128:64;for(let y=0;y<256;y+=step){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();for(let x=-(y/step%2)*64;x<256;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+step);g.stroke();}}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}
function Box({pos,size,color,roughness=.8}:{pos:[number,number,number];size:[number,number,number];color:string;roughness?:number}){return <mesh position={pos} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={roughness}/></mesh>}
export function Plant({kind='tree'}:{kind?:string}){
 if(kind==='planter'||kind==='flowers')return <group><Box pos={[0,.23,0]} size={[1,.45,.8]} color="#8d6952"/>{Array.from({length:7},(_,i)=><group key={i} position={[(i%3-1)*.25,.48,Math.floor(i/3)*.21-.2]}><mesh><sphereGeometry args={[.17,8,8]}/><meshStandardMaterial color="#587b43"/></mesh><mesh position={[0,.16,0]}><sphereGeometry args={[.085,8,8]}/><meshStandardMaterial color={['#f0be75','#c67684','#e9e3c5'][i%3]}/></mesh></group>)}</group>;
 const tree=kind==='tree';return <group scale={tree?1:.42}><mesh position={[0,1.3,0]} castShadow><cylinderGeometry args={[.13,.22,2.6,9]}/><meshStandardMaterial color="#71513a"/></mesh>{Array.from({length:7},(_,i)=><mesh key={i} position={[Math.cos(i*2.4)*.72,2.55+(i%3)*.38,Math.sin(i*2.4)*.72]} castShadow><icosahedronGeometry args={[.95,2]}/><meshStandardMaterial color={['#41643c','#537744','#65854a'][i%3]} roughness={1}/></mesh>)}</group>;
}
export function ObjectModel({item}:{item:Placed}){const color=item.kind==='premium'?'#414743':'#9b7047';return <group position={[item.x,isPergola(item.kind)?.10:0,item.z]} rotation={[0,item.rotation,0]}>{isPergola(item.kind)?<>{[-1.8,1.8].flatMap(x=>[-1.8,1.8].map(z=><Box key={x+','+z} pos={[x,1.4,z]} size={[.19,2.8,.19]} color={color}/>))}{[-1.8,1.8].map(z=><Box key={z} pos={[0,2.85,z]} size={[4,.22,.22]} color={color}/>)}{Array.from({length:9},(_,i)=><Box key={i} pos={[-1.8+i*.45,3,0]} size={[.13,.16,4]} color={color}/>)}</>:<Plant kind={item.kind}/>}</group>}
function Surface({x,z,w,d,id,onClick}:{x:number;z:number;w:number;d:number;id:Material;onClick?:(x:number,z:number)=>void}){
 const m=materialById(id);const [hover,setHover]=useState(false);const map=useMemo(()=>{const t=texture(m.color,m.pattern);t.repeat.set(w/2,d/2);return t},[m,w,d]);useEffect(()=>()=>map.dispose(),[map]);
 return <mesh position={[x,.055,z]} rotation={[-Math.PI/2,0,0]} receiveShadow onPointerOver={onClick?()=>setHover(true):undefined} onPointerOut={()=>setHover(false)} onClick={onClick?(e)=>{e.stopPropagation();onClick(e.point.x,e.point.z)}:undefined}><planeGeometry args={[w,d]}/><meshStandardMaterial map={map} roughness={.9} emissive={hover?'#333b24':'#000000'}/></mesh>
}
function House(){return <group>
 <Box pos={[0,1.65,0]} size={[10,3.3,9]} color="#d5c8b6"/>
 <Box pos={[0,.22,0]} size={[10.2,.44,9.2]} color="#9b958a"/>
 {Array.from({length:15},(_,i)=><Box key={i} pos={[0,.55+i*.18,-4.52]} size={[10,.035,.045]} color="#bfb09e"/>)}
 <mesh position={[0,4.3,0]} rotation={[0,0,Math.PI/2]} castShadow><cylinderGeometry args={[0,1,1,4,1,false,Math.PI/4]}/><meshStandardMaterial color="#4e514f"/></mesh>
 <mesh position={[0,3.65,-2.35]} rotation={[.43,0,0]} castShadow><boxGeometry args={[10.8,.22,5.5]}/><meshStandardMaterial color="#454b4b"/></mesh>
 <mesh position={[0,3.65,2.35]} rotation={[-.43,0,0]} castShadow><boxGeometry args={[10.8,.22,5.5]}/><meshStandardMaterial color="#454b4b"/></mesh>
 {[-3,3].flatMap(x=>[-4.58,4.58].map(z=><group key={x+','+z}><Box pos={[x,1.9,z]} size={[1.55,1.5,.12]} color="#f4efe3"/><Box pos={[x,1.9,z+Math.sign(z)*.08]} size={[1.33,1.28,.08]} color="#53717a" roughness={.23}/><Box pos={[x,1.9,z+Math.sign(z)*.13]} size={[.065,1.3,.045]} color="#e7e5df"/><Box pos={[x,1.9,z+Math.sign(z)*.13]} size={[1.3,.065,.045]} color="#e7e5df"/></group>))}
 <Box pos={[0,1.12,-4.62]} size={[1.15,2.24,.13]} color="#5f4431"/><Box pos={[0,1.13,4.62]} size={[2.4,2.26,.13]} color="#45616b" roughness={.25}/><Box pos={[0,1.13,4.72]} size={[.09,2.26,.09]} color="#f3eee5"/>
 <Box pos={[0,.12,-5]} size={[2.2,.24,1]} color="#a5a29a"/>
 </group>}
export default function Property({project,preview,ghost,valid,onGround,onSurface,onObject}:{project:Project;preview:Patio|null;ghost:Placed|null;valid:boolean;onGround:(x:number,z:number)=>void;onSurface:(c:Category)=>void;onObject:(id:string)=>void}){
 const grass=useMemo(()=>{const t=texture('#718f4e','plain');t.repeat.set(30,34);return t},[]);useEffect(()=>()=>grass.dispose(),[grass]);
 const click=(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onGround(e.point.x,e.point.z)};
 return <><mesh rotation={[-Math.PI/2,0,0]} receiveShadow onClick={click}><planeGeometry args={[26,34]}/><meshStandardMaterial map={grass} roughness={1}/></mesh><Box pos={[0,-.14,-17.8]} size={[42,.2,3]} color="#7c8280"/><House/>
 <Surface x={8} z={-10} w={4} d={12} id={project.driveway} onClick={()=>onSurface('driveway')}/><Surface x={0} z={-8.5} w={1.5} d={7} id={project.walkway} onClick={()=>onSurface('walkway')}/>
 {project.patio&&<Surface {...project.patio} id={project.patio.material} onClick={(x,z)=>{if(ghost||preview)onGround(x,z);else onSurface('patio')}}/>}
 {[-10,10].map(x=><group key={x} position={[x,0,-2]}><Plant/></group>)}{[-3,-2,2,3].map(x=><group key={x} position={[x,0,-5.5]}><Plant kind="shrub"/></group>)}
 {Array.from({length:25},(_,i)=><Box key={i} pos={[-12+i,0.85,16]} size={[.94,1.7,.13]} color="#a58e70"/>)}{[-12.7,12.7].map(x=><group key={x}>{Array.from({length:15},(_,i)=><Box key={i} pos={[x,.85,2+i]} size={[.13,1.7,.94]} color="#a58e70"/>)}</group>)}
 {project.items.map(item=><group key={item.id} onClick={e=>{e.stopPropagation();onObject(item.id)}}><ObjectModel item={item}/></group>)}
 {preview&&<mesh raycast={()=>{}} position={[preview.x,.09,preview.z]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[preview.w,preview.d]}/><meshStandardMaterial color={valid?'#7fbca0':'#d45d4d'} transparent opacity={.65} depthWrite={false}/></mesh>}
 {ghost&&<><ObjectModel item={ghost}/><mesh raycast={()=>{}} position={[ghost.x,.095,ghost.z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[isPergola(ghost.kind)?2.15:.8,32]}/><meshBasicMaterial color={valid?'#5da97c':'#d45d4d'} transparent opacity={.45}/></mesh></>}
 </>;
}
