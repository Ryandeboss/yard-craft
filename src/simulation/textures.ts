import * as THREE from 'three';
export function makeSurfaceTexture(color:string,pattern:string,repeatX=1,repeatY=1){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d')!;
 let seed=37;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 g.fillStyle=color;g.fillRect(0,0,512,512);
 const noise=(n:number,scale:number,opacity:number)=>{for(let i=0;i<n;i++){g.fillStyle=rnd()>.5?'rgba(255,255,255,'+opacity+')':'rgba(0,0,0,'+opacity+')';g.fillRect(rnd()*512,rnd()*512,1+rnd()*scale,1+rnd()*scale)}};
 if(pattern==='grass'){
  for(let i=0;i<25000;i++){g.strokeStyle=['#49683a','#648446','#839c56','#a0ad68','#365a32'][Math.floor(rnd()*5)];g.globalAlpha=.24+rnd()*.35;const x=rnd()*512,y=rnd()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*5,y-2-rnd()*7);g.stroke()}g.globalAlpha=1;
 }else if(pattern==='siding'){
  for(let y=0;y<512;y+=35){g.fillStyle='#0002';g.fillRect(0,y,512,3);g.fillStyle='#fff5';g.fillRect(0,y+3,512,2)}noise(3000,3,.035);
 }else if(pattern==='shingle'){
  for(let y=0;y<512;y+=45){for(let x=-((y/45)%2)*45;x<512;x+=90){g.fillStyle=rnd()>.5?'#ffffff0c':'#00000018';g.fillRect(x,y,90,45);g.strokeStyle='#0004';g.strokeRect(x,y,90,45)}}noise(17000,2,.13);
 }else{
  noise(15000,3,.1);noise(3000,10,.04);
  if(pattern!=='plain'){const step=pattern==='grid'?256:pattern==='brick'?85:128;const width=pattern==='grid'?256:pattern==='brick'?170:180;for(let y=0;y<512;y+=step){for(let x=pattern==='grid'?0:-((y/step)%2)*width/2;x<512;x+=width){g.fillStyle=rnd()>.5?'#ffffff0a':'#00000012';g.fillRect(x,y,width,step);g.strokeStyle='#423c3555';g.lineWidth=4;g.strokeRect(x,y,width,step);g.strokeStyle='#ffffff30';g.lineWidth=1;g.strokeRect(x+3,y+3,width-6,step-6)}}}
 }
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeatX,repeatY);t.anisotropy=4;return t;
}
