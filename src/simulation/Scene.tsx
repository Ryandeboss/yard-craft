import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {useEffect,useRef} from 'react';
import {OrbitControls,PointerLockControls,Sky,Environment,Lightformer} from '@react-three/drei';
import * as THREE from 'three';
import Property from './Property';
import type {Category} from './catalog';
import {canWalk,type Project,type Patio,type Placed} from './project';
export type Mode='design'|'walk'|'overview';
export type View='back'|'front'|'drive'|'patio';
const views:Record<View,[number,number,number]>={back:[12,9,16],front:[-10,6,-13],drive:[12,5,-12],patio:[-8,5,12]};
function Navigation({mode,view,serial,onUnlock,project}:{mode:Mode;view:View;serial:number;onUnlock:()=>void;project:Project}){
 const {camera,gl}=useThree();const keys=useRef(new Set<string>());const controls=useRef<any>(null);
 useEffect(()=>{const down=(e:KeyboardEvent)=>{if(mode==='walk'&&document.pointerLockElement===gl.domElement)keys.current.add(e.code)};const up=(e:KeyboardEvent)=>keys.current.delete(e.code);const clear=()=>keys.current.clear();window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);document.addEventListener('pointerlockchange',clear);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);document.removeEventListener('pointerlockchange',clear);clear()}},[mode,gl]);
 useEffect(()=>{if(mode==='walk'){if(!canWalk(camera.position.x,camera.position.z,project)){const spawn=views[view];camera.position.set(THREE.MathUtils.clamp(spawn[0],-11.8,11.8),1.68,THREE.MathUtils.clamp(spawn[2],-15,15));}camera.position.y=1.68;return;}if(mode==='overview'){camera.position.set(19,23,23);camera.lookAt(0,0,0)}else{camera.position.set(...views[view]);camera.lookAt(0,1,view==='front'||view==='drive'?-5:7)}controls.current?.target.set(0,1,mode==='overview'?0:view==='front'||view==='drive'?-5:7);controls.current?.update()},[mode,view,serial,camera]);
 useFrame((_,dt)=>{if(mode!=='walk'||document.pointerLockElement!==gl.domElement)return;const k=keys.current;const f=Number(k.has('KeyW'))-Number(k.has('KeyS'));const s=Number(k.has('KeyD'))-Number(k.has('KeyA'));if(!f&&!s)return;const dir=new THREE.Vector3();camera.getWorldDirection(dir);dir.y=0;dir.normalize();const right=new THREE.Vector3().crossVectors(dir,new THREE.Vector3(0,1,0));const delta=dir.multiplyScalar(f).add(right.multiplyScalar(s)).normalize().multiplyScalar(Math.min(dt,.05)*(k.has('ShiftLeft')?6:3));const next=camera.position.clone().add(delta);if(canWalk(next.x,camera.position.z,project))camera.position.x=next.x;if(canWalk(camera.position.x,next.z,project))camera.position.z=next.z;camera.position.y=1.68});
 return mode==='walk'?<PointerLockControls selector="#walk-lock" onUnlock={onUnlock}/>:<OrbitControls ref={controls} makeDefault enableDamping maxPolarAngle={Math.PI/2-.07} minDistance={3} maxDistance={55}/>;
}
export default function Scene(props:{quality:'standard'|'high';project:Project;preview:Patio|null;ghost:Placed|null;valid:boolean;mode:Mode;view:View;serial:number;onUnlock:()=>void;onGround:(x:number,z:number)=>void;onSurface:(c:Category)=>void;onObject:(id:string)=>void}){
 return <Canvas shadows dpr={props.quality==='high'?[1,1.5]:1} camera={{position:[12,9,16],fov:49,near:.1,far:130}} gl={{preserveDrawingBuffer:true}} fallback={<p>WebGL is unavailable. Open YardCraft on a desktop with graphics acceleration.</p>}>
 <color attach="background" args={['#c7dce6']}/><fog attach="fog" args={['#c7dce6',48,100]}/><Sky distance={100} sunPosition={[35,42,-18]} turbidity={4} rayleigh={1.8}/><Environment resolution={128}><Lightformer form="rect" intensity={2} position={[0,8,0]} rotation={[Math.PI/2,0,0]} scale={12}/><Lightformer form="rect" intensity={.8} position={[-10,4,5]} scale={6}/></Environment><hemisphereLight args={['#e5efff','#777e60',.85]}/><directionalLight position={[15,24,-12]} intensity={1.8} castShadow shadow-mapSize={props.quality==='high'?[2048,2048]:[1024,1024]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-normalBias={.035} shadow-radius={3}/>
 <Property {...props}/><Navigation mode={props.mode} view={props.view} serial={props.serial} onUnlock={props.onUnlock} project={props.project}/>
 </Canvas>
}
