import {useEffect,useMemo} from 'react';
import * as THREE from 'three';
import {makeSurfaceTexture} from './textures';
type V=[number,number,number];
function Detail({pos,size,color,map,rotation=[0,0,0],roughness=.8}:{pos:V;size:V;color:string;map?:THREE.Texture;rotation?:V;roughness?:number}){
 return <mesh position={pos} rotation={rotation} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} map={map} roughness={roughness}/></mesh>;
}
function Window({x,y,z,side=0,w=1.5,h=1.35}:{x:number;y:number;z:number;side?:number;w?:number;h?:number}){
 return <group position={[x,y,z]} rotation={[0,side,0]}>
 <Detail pos={[0,0,.01]} size={[w+.2,h+.2,.16]} color="#e6e4da"/>
 <Detail pos={[0,0,.11]} size={[w,h,.08]} color="#253a43" roughness={.25}/>
 {[-1,1].map(i=><Detail key={i} pos={[i*w*.25,0,.17]} size={[w*.5-.1,h-.12,.025]} color="#78929c" roughness={.18}/>)}
 <Detail pos={[0,0,.21]} size={[.065,h,.06]} color="#ebe9e0"/>
 <Detail pos={[0,0,.21]} size={[w,.055,.06]} color="#ebe9e0"/>
 <Detail pos={[0,-h/2-.13,.18]} size={[w+.33,.11,.32]} color="#d2cfc1"/>
 </group>;
}
function Gable({x}:{x:number}){
 const g=useMemo(()=>{const s=new THREE.Shape();s.moveTo(-4.5,0);s.lineTo(4.5,0);s.lineTo(0,2.2);s.closePath();return new THREE.ShapeGeometry(s)},[]);
 useEffect(()=>()=>g.dispose(),[g]);
 return <mesh geometry={g} position={[x,3.3,0]} rotation={[0,Math.PI/2,0]} castShadow><meshStandardMaterial color="#d9d3c5" side={THREE.DoubleSide}/></mesh>;
}
export default function House(){
 const maps=useMemo(()=>{const siding=makeSurfaceTexture('#e2dfd3','siding',1,1);const roof=makeSurfaceTexture('#454c50','shingle',5,3);const foundation=makeSurfaceTexture('#aaa59b','stone',4,1);return {siding,roof,foundation}},[]);
 useEffect(()=>()=>Object.values(maps).forEach(t=>t.dispose()),[maps]);
 const angle=Math.atan2(2.2,4.5),len=Math.hypot(2.2,4.5)+.55;
 return <group>
 <Detail pos={[0,1.75,0]} size={[10,3.1,9]} color="#ffffff" map={maps.siding}/>
 <Detail pos={[0,.2,0]} size={[10.14,.4,9.14]} color="#ffffff" map={maps.foundation}/>
 <Gable x={-5}/><Gable x={5}/>
 {[-1,1].map(s=><group key={s}>
 <Detail pos={[0,4.4,s*2.25]} size={[10.8,.16,len]} rotation={[-s*angle,0,0]} color="#ffffff" map={maps.roof}/>
 <Detail pos={[0,3.22,s*4.73]} size={[10.8,.19,.22]} color="#e7e4da"/>
 <Detail pos={[0,3.12,s*4.86]} size={[10.8,.13,.14]} color="#626a66"/>
 <Detail pos={[4.87,1.72,s*4.7]} size={[.09,3.0,.10]} color="#777e78"/>
 {[-4.93,4.93].map(x=><Detail key={x} pos={[x,1.86,s*4.56]} size={[.17,2.9,.12]} color="#efede3"/>)}
 </group>)}
 <Detail pos={[0,5.49,0]} size={[10.85,.12,.24]} color="#41484a"/>
 {[-3.1,3.1].map(x=><group key={x}><Window x={x} y={1.9} z={-4.55} side={Math.PI}/><Window x={x} y={1.9} z={4.55}/></group>)}
 {[-1,1].map(s=><group key={s}><Window x={s*5.05} y={1.95} z={-1.8} side={s*Math.PI/2}/><Window x={s*5.05} y={1.95} z={1.8} side={s*Math.PI/2}/></group>)}
 <Detail pos={[0,1.42,-4.61]} size={[1.34,2.5,.18]} color="#e9e6db"/>
 <Detail pos={[0,1.38,-4.72]} size={[1.08,2.33,.12]} color="#655345"/>
 <Detail pos={[0,1.93,-4.80]} size={[.74,.82,.035]} color="#627e89" roughness={.2}/>
 <Detail pos={[.38,1.17,-4.82]} size={[.08,.18,.09]} color="#bda77b" roughness={.3}/>
 <Detail pos={[0,.15,-4.98]} size={[2,.30,.9]} color="#b8b5ab"/>
 <Detail pos={[0,.06,-5.5]} size={[2.1,.12,.4]} color="#b8b5ab"/>
 <Detail pos={[0,1.42,4.60]} size={[2.62,2.5,.16]} color="#e9e6db"/>
 {[-.59,.59].map(x=><Detail key={x} pos={[x,1.42,4.72]} size={[1.12,2.27,.075]} color="#708a91" roughness={.18}/>)}
 <Detail pos={[0,1.42,4.79]} size={[.09,2.4,.07]} color="#f0eee6"/>
 <Detail pos={[0,.14,4.88]} size={[2.7,.28,.6]} color="#bbb9b1"/>
 {[-1.12,1.12].map(x=><group key={x} position={[x,2.15,4.73]}><Detail pos={[0,0,0]} size={[.14,.32,.14]} color="#333c3a"/><Detail pos={[0,0,.09]} size={[.09,.2,.06]} color="#e7d2a1"/></group>)}
 <Detail pos={[3.1,4.7,-1.6]} size={[.82,2.1,.75]} color="#9d7260"/>
 <Detail pos={[3.1,5.8,-1.6]} size={[.97,.18,.9]} color="#5f6560"/>
 </group>;
}
