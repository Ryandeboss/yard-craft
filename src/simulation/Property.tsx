import {useMemo,useEffect,useState} from 'react';
import House from './House';
import Plant from './Plant';
import {makeSurfaceTexture} from './textures';
import {useSurfaceMaps} from './pbr';
import {materialById,type Material,type Category} from './catalog';
import {type Project,type Patio,type Placed,isPergola} from './project';
import type {ThreeEvent} from '@react-three/fiber';
function Box({pos,size,color,roughness=.8}:{pos:[number,number,number];size:[number,number,number];color:string;roughness?:number}){return <mesh position={pos} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={roughness}/></mesh>}
export function ObjectModel({item}:{item:Placed}){const color=item.kind==='premium'?'#414743':'#9b7047';return <group position={[item.x,isPergola(item.kind)?.10:0,item.z]} rotation={[0,item.rotation,0]}>{isPergola(item.kind)?<>{[-1.8,1.8].flatMap(x=>[-1.8,1.8].map(z=><Box key={x+','+z} pos={[x,1.4,z]} size={[.19,2.8,.19]} color={color}/>))}{[-1.8,1.8].map(z=><Box key={z} pos={[0,2.85,z]} size={[4,.22,.22]} color={color}/>)}{Array.from({length:9},(_,i)=><Box key={i} pos={[-1.8+i*.45,3,0]} size={[.13,.16,4]} color={color}/>)}</>:<Plant kind={item.kind}/>}</group>}
function Surface({x,z,w,d,id,onClick}:{x:number;z:number;w:number;d:number;id:Material;onClick?:(x:number,z:number)=>void}){
 const m=materialById(id);const [hover,setHover]=useState(false);const maps=useSurfaceMaps(id,m.color,m.pattern,w,d);
 return <mesh position={[x,.055,z]} rotation={[-Math.PI/2,0,0]} receiveShadow onPointerOver={onClick?()=>setHover(true):undefined} onPointerOut={()=>setHover(false)} onClick={onClick?(e)=>{e.stopPropagation();onClick(e.point.x,e.point.z)}:undefined}><planeGeometry args={[w,d]}/><meshStandardMaterial {...maps} roughness={.9} emissive={hover?'#333b24':'#000000'}/></mesh>
}
export default function Property({project,preview,ghost,valid,onGround,onSurface,onObject}:{project:Project;preview:Patio|null;ghost:Placed|null;valid:boolean;onGround:(x:number,z:number)=>void;onSurface:(c:Category)=>void;onObject:(id:string)=>void}){
 const grass=useMemo(()=>{return makeSurfaceTexture('#627e43','grass',15,18)},[]);useEffect(()=>()=>grass.dispose(),[grass]);
 const click=(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();onGround(e.point.x,e.point.z)};
 return <><mesh rotation={[-Math.PI/2,0,0]} receiveShadow onClick={click}><planeGeometry args={[26,34]}/><meshStandardMaterial map={grass} roughness={1}/></mesh><Box pos={[0,-.14,-17.8]} size={[60,.2,3]} color="#737977"/><Box pos={[0,-.13,0]} size={[70,.2,45]} color="#71845a"/><House/><Box pos={[0,.025,-16.65]} size={[26,.05,.7]} color="#bdbab0"/>{[-15,15].map(x=><group key={x} position={[x,0,0]}><Box pos={[0,1.6,0]} size={[3.5,3.2,8]} color="#c6c2b5"/><Box pos={[0,3.22,0]} size={[4,.2,8.5]} color="#59605b"/></group>)}
 <Surface x={8} z={-10} w={4} d={12} id={project.driveway} onClick={()=>onSurface('driveway')}/><Surface x={0} z={-8.5} w={1.5} d={7} id={project.walkway} onClick={()=>onSurface('walkway')}/>
 {project.patio&&<Surface {...project.patio} id={project.patio.material} onClick={(x,z)=>{if(ghost||preview)onGround(x,z);else onSurface('patio')}}/>}
 {[-10,10].map(x=><group key={x} position={[x,0,-2]}><Plant/></group>)}{[-3,-2,2,3].map(x=><group key={x} position={[x,0,-5.5]}><Plant kind="shrub"/></group>)}
 {[-10,0,10].map(x=><group key={'back-tree-'+x} position={[x,0,19]}><Plant/></group>)}{[-14,14].map(x=><group key={'side-tree-'+x} position={[x,0,9]}><Plant/></group>)}<Box pos={[0,.55,15.9]} size={[25,.11,.1]} color="#8b7359"/><Box pos={[0,1.3,15.9]} size={[25,.11,.1]} color="#8b7359"/>{Array.from({length:25},(_,i)=><Box key={i} pos={[-12+i,0.85,16]} size={[.94,1.7,.13]} color="#a58e70"/>)}{[-12.7,12.7].map(x=><group key={x}>{Array.from({length:15},(_,i)=><Box key={i} pos={[x,.85,2+i]} size={[.13,1.7,.94]} color="#a58e70"/>)}</group>)}
 {project.items.map(item=><group key={item.id} onClick={e=>{e.stopPropagation();onObject(item.id)}}><ObjectModel item={item}/></group>)}
 {preview&&<mesh raycast={()=>{}} position={[preview.x,.09,preview.z]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[preview.w,preview.d]}/><meshStandardMaterial color={valid?'#7fbca0':'#d45d4d'} transparent opacity={.65} depthWrite={false}/></mesh>}
 {ghost&&<><ObjectModel item={ghost}/><mesh raycast={()=>{}} position={[ghost.x,.095,ghost.z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[isPergola(ghost.kind)?2.15:.8,32]}/><meshBasicMaterial color={valid?'#5da97c':'#d45d4d'} transparent opacity={.45}/></mesh></>}
 </>;
}
