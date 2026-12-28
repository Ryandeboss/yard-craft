import { Canvas } from '@react-three/fiber';
export default function Scene() {
 return <Canvas camera={{position:[7,6,9],fov:45}} shadows fallback={<p>WebGL is not supported.</p>} onCreated={({camera})=>camera.lookAt(0,0,0)}>
 <color attach="background" args={['#dce9eb']} />
 <ambientLight intensity={1.5}/><directionalLight position={[5,9,4]} intensity={2} castShadow/>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[12,10]}/><meshStandardMaterial color="#77955e"/></mesh>
 <mesh position={[0,0.11,0]} receiveShadow castShadow><boxGeometry args={[5,0.22,3.5]}/><meshStandardMaterial color="#c3b8a3"/></mesh>
 <mesh position={[-3,0.5,-2]} castShadow><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#9b7955"/></mesh>
 <gridHelper args={[12,12,'#617b50','#82976d']} position={[0,0.012,0]}/>
 </Canvas>;
}
