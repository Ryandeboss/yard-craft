import type {Material} from '../simulation/catalog';
import {materials} from '../simulation/catalog';
export type Point={x:number;y:number};
// Map a regular grid into a four-corner perspective approximation. Corners must be clockwise.
export function drawPerspective(ctx:CanvasRenderingContext2D,points:Point[],w:number,h:number,id:Material){
 if(points.length!==4)return false;
 const p=points.map(v=>({x:v.x*w,y:v.y*h}));const crosses=p.map((a,i)=>{const b=p[(i+1)%4],c=p[(i+2)%4];return (b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x)});
 if(!crosses.every(n=>n>1)&&!crosses.every(n=>n< -1))return false;
 const m=materials.find(v=>v.id===id)!;
 const q=(u:number,v:number)=>({x:(1-v)*((1-u)*p[0].x+u*p[1].x)+v*((1-u)*p[3].x+u*p[2].x),y:(1-v)*((1-u)*p[0].y+u*p[1].y)+v*((1-u)*p[3].y+u*p[2].y)});
 ctx.save();ctx.beginPath();p.forEach((a,i)=>i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y));ctx.closePath();ctx.clip();ctx.fillStyle=m.color;ctx.globalAlpha=.92;ctx.fillRect(0,0,w,h);
 if(m.pattern!=='plain'){ctx.globalAlpha=.35;ctx.strokeStyle='#514a40';ctx.lineWidth=Math.max(1,w/1000);const rows=10,cols=12;for(let j=0;j<=rows;j++){const v=j/rows,a=q(0,v),b=q(1,v);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();if(j===rows)continue;for(let i=0;i<=cols;i++){const u=(i+(m.pattern==='grid'?0:j%2*.5))/cols;if(u>1)continue;const c=q(u,v),d=q(u,(j+1)/rows);ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.stroke()}}}
 ctx.restore();return true;
}
