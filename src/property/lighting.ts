import type {Point} from './projection';
export const clamp=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v));
export function luminance(r:number,g:number,b:number){return .2126*r+.7152*g+.0722*b}
export function illuminationFactor(luma:number,reference:number,strength:number){
 if(!Number.isFinite(luma)||!Number.isFinite(reference)||!Number.isFinite(strength))return 1;
 const ratio=clamp((luma+8)/(reference+8),.32,1.25);
 return 1+(ratio-1)*clamp(strength,0,1);
}
// Low-frequency luminance proxy, not physical intrinsic-image decomposition.
export function lightingField(image:HTMLImageElement,w:number,h:number){
 const scale=Math.min(1,320/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 const ctx=c.getContext('2d',{willReadFrequently:true})!;ctx.filter='blur(2px)';ctx.drawImage(image,-2,-2,c.width+4,c.height+4);return {width:c.width,height:c.height,data:ctx.getImageData(0,0,c.width,c.height).data};
}
export type LightingField=ReturnType<typeof lightingField>;
function inside(x:number,y:number,points:Point[]){
 let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit}return hit;
}
export function shadeSurface(ctx:CanvasRenderingContext2D,field:LightingField,points:Point[],w:number,h:number,strength:number){
 if(strength<=0||points.length<3)return;
 const minX=clamp(Math.floor(Math.min(...points.map(p=>p.x))*w),0,w-1),minY=clamp(Math.floor(Math.min(...points.map(p=>p.y))*h),0,h-1);
 const maxX=clamp(Math.ceil(Math.max(...points.map(p=>p.x))*w),0,w),maxY=clamp(Math.ceil(Math.max(...points.map(p=>p.y))*h),0,h);
 const bw=maxX-minX,bh=maxY-minY;if(!bw||!bh)return;
 const sample=(x:number,y:number)=>{const fx=clamp(Math.floor(x*field.width),0,field.width-1),fy=clamp(Math.floor(y*field.height),0,field.height-1),i=(fy*field.width+fx)*4;return luminance(field.data[i],field.data[i+1],field.data[i+2])};
 const samples:number[]=[];
 for(let y=0;y<field.height;y++)for(let x=0;x<field.width;x++){const nx=(x+.5)/field.width,ny=(y+.5)/field.height;if(inside(nx,ny,points))samples.push(sample(nx,ny))}
 if(samples.length<4)return;samples.sort((a,b)=>a-b);const reference=Math.max(20,samples[Math.floor((samples.length-1)*.85)]);
 const image=ctx.getImageData(minX,minY,bw,bh),data=image.data;
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const nx=(minX+x+.5)/w,ny=(minY+y+.5)/h;if(!inside(nx,ny,points))continue;const f=illuminationFactor(sample(nx,ny),reference,strength);const i=(y*bw+x)*4;data[i]=clamp(Math.round(data[i]*f),0,255);data[i+1]=clamp(Math.round(data[i+1]*f),0,255);data[i+2]=clamp(Math.round(data[i+2]*f),0,255)}
 ctx.putImageData(image,minX,minY);
}
