import {useEffect,useMemo,useState} from 'react';
import * as THREE from 'three';
import {makeSurfaceTexture} from './textures';
import type {Material} from './catalog';
type Maps={map:THREE.Texture;normalMap?:THREE.Texture;roughnessMap?:THREE.Texture};
const supported=new Set<Material>(['concrete','modern']);
let manifest:Promise<Set<string>>|undefined;
function available(){return manifest??=fetch('/assets/pbr/manifest.json').then(async r=>{if(!r.ok)return new Set<string>();const rows=await r.json();if(!Array.isArray(rows))return new Set<string>();return new Set<string>(rows.filter(r=>r.license==='CC0').map(r=>r.material))}).catch(()=>new Set<string>())}
export function useSurfaceMaps(id:Material,color:string,pattern:string,w:number,d:number):Maps{
 const fallback=useMemo(()=>makeSurfaceTexture(color,pattern,w/2,d/2),[color,pattern,w,d]);
 const [loaded,setLoaded]=useState<{id:Material;w:number;d:number;maps:Maps}|null>(null);
 useEffect(()=>()=>fallback.dispose(),[fallback]);
 useEffect(()=>{
  let active=true;const owned:THREE.Texture[]=[];
  if(supported.has(id))void (async()=>{
   if(!(await available()).has(id)||!active)return;
   try{
    const loader=new THREE.TextureLoader();
    const load=async(role:string)=>{const t=await loader.loadAsync('/assets/pbr/'+id+'/'+role+'.jpg');if(!active){t.dispose();throw new Error('cancelled')}owned.push(t);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/2,d/2);t.anisotropy=4;return t};
    const [map,normalMap,roughnessMap]=await Promise.all(['color','normal','roughness'].map(load));map.colorSpace=THREE.SRGBColorSpace;
    if(active)setLoaded({id,w,d,maps:{map,normalMap,roughnessMap}});
   }catch{if(active)setLoaded(null)}
  })();
  return()=>{active=false;owned.forEach(t=>t.dispose());setLoaded(null)};
 },[id,w,d]);
 return loaded?.id===id&&loaded.w===w&&loaded.d===d?loaded.maps:{map:fallback};
}
