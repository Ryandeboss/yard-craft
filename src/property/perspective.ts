import {materials,type Material} from '../simulation/catalog';
import {homography,type Point} from './projection';
export type {Point} from './projection';
export type PhotoTextures=Partial<Record<Material,HTMLImageElement>>;
export async function loadPhotoTextures():Promise<PhotoTextures>{
 const result:PhotoTextures={};
 await Promise.all((['concrete','modern'] as const).map(id=>new Promise<void>(resolve=>{const image=new Image();image.onload=()=>{result[id]=image;resolve()};image.onerror=()=>resolve();image.src='/assets/pbr/'+id+'/color.jpg'})));
 return result;
}
function triangle(ctx:CanvasRenderingContext2D,img:HTMLCanvasElement,a:Point,b:Point,c:Point,A:Point,B:Point,C:Point){
 const dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y,det=dx*ey-ex*dy;if(Math.abs(det)<1e-9)return;
 const ux=B.x-A.x,vx=C.x-A.x,uy=B.y-A.y,vy=C.y-A.y;
 const m=(ux*ey-vx*dy)/det,n=(uy*ey-vy*dy)/det,o=(vx*dx-ux*ex)/det,p=(vy*dx-uy*ex)/det;
 ctx.save();ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.lineTo(C.x,C.y);ctx.closePath();ctx.clip();ctx.transform(m,n,o,p,A.x-m*a.x-o*a.y,A.y-n*a.x-p*a.y);ctx.drawImage(img,0,0);ctx.restore();
}
const cache=new WeakMap<HTMLImageElement,Map<string,HTMLCanvasElement>>();
function tiled(image:HTMLImageElement,width:number,depth:number){
 const x=Math.max(1,Math.min(12,Math.round(width/6))),y=Math.max(1,Math.min(12,Math.round(depth/6))),key=x+'x'+y;
 let map=cache.get(image);if(!map){map=new Map();cache.set(image,map)}const existing=map.get(key);if(existing)return existing;
 const c=document.createElement('canvas');c.width=1024;c.height=1024;const ctx=c.getContext('2d')!;
 for(let j=0;j<y;j++)for(let i=0;i<x;i++)ctx.drawImage(image,i*c.width/x,j*c.height/y,c.width/x,c.height/y);
 if(map.size>=8)map.clear();map.set(key,c);return c;
}
export function drawPerspective(ctx:CanvasRenderingContext2D,points:Point[],w:number,h:number,id:Material,photo?:HTMLImageElement,width=12,depth=12){
 const p=points.map(v=>({x:v.x*w,y:v.y*h})),q=homography(p);if(!q)return false;
 const m=materials.find(v=>v.id===id)!;
 ctx.save();ctx.beginPath();p.forEach((a,i)=>i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y));ctx.closePath();ctx.clip();
 // Underlay prevents antialiasing gaps between projected texture triangles.
 ctx.fillStyle=m.color;ctx.globalAlpha=1;ctx.fillRect(0,0,w,h);
 if(photo){const tile=tiled(photo,width,depth),n=14;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i/n,v=j/n,U=(i+1)/n,V=(j+1)/n;const a={x:u*tile.width,y:v*tile.height},b={x:U*tile.width,y:v*tile.height},c={x:U*tile.width,y:V*tile.height},d={x:u*tile.width,y:V*tile.height};const A=q(u,v),B=q(U,v),C=q(U,V),D=q(u,V);triangle(ctx,tile,a,b,c,A,B,C);triangle(ctx,tile,a,c,d,A,C,D)}}
 else if(m.pattern!=='plain'){ctx.globalAlpha=.35;ctx.strokeStyle='#514a40';ctx.lineWidth=Math.max(1,w/1000);const rows=10,cols=12;for(let j=0;j<=rows;j++){const v=j/rows,a=q(0,v),b=q(1,v);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();if(j===rows)continue;for(let i=0;i<=cols;i++){const u=(i+(m.pattern==='grid'?0:j%2*.5))/cols;if(u>1)continue;const c=q(u,v),d=q(u,(j+1)/rows);ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.stroke()}}}
 ctx.restore();return true;
}
