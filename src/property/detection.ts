import type {Point} from './projection';
export type PixelField={width:number;height:number;data:Uint8ClampedArray};
export function detectionField(image:HTMLImageElement):PixelField{
 const scale=Math.min(1,384/Math.max(image.naturalWidth,image.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(image.naturalWidth*scale));c.height=Math.max(1,Math.round(image.naturalHeight*scale));const ctx=c.getContext('2d',{willReadFrequently:true})!;ctx.drawImage(image,0,0,c.width,c.height);return {width:c.width,height:c.height,data:ctx.getImageData(0,0,c.width,c.height).data};
}
export function regionMask(field:PixelField,seed:Point,tolerance:number){
 const {width:w,height:h,data}=field,n=w*h;const mask=new Uint8Array(n);
 if(!Number.isFinite(seed.x)||!Number.isFinite(seed.y)||seed.x<0||seed.x>1||seed.y<0||seed.y>1||!Number.isFinite(tolerance)||n===0)return mask;
 const sx=Math.min(w-1,Math.floor(seed.x*w)),sy=Math.min(h-1,Math.floor(seed.y*h)),start=sy*w+sx;
 const base=start*4,limit=Math.max(5,Math.min(100,tolerance)),queue=new Int32Array(n),seen=new Uint8Array(n);let head=0,tail=0;
 const visit=(i:number)=>{if(seen[i])return;seen[i]=1;const p=i*4;if(data[p+3]<128)return;const dr=data[p]-data[base],dg=data[p+1]-data[base+1],db=data[p+2]-data[base+2];if(Math.sqrt((dr*dr+dg*dg+db*db)/3)>limit)return;mask[i]=1;queue[tail++]=i};
 visit(start);while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);if(x>0)visit(i-1);if(x<w-1)visit(i+1);if(y>0)visit(i-w);if(y<h-1)visit(i+w)}return mask;
}
// Trace boundary edges of the connected component, retaining concavity; holes are
// deliberately rejected by the editor's review workflow rather than silently filled.
export function regionOutline(field:PixelField,mask:Uint8Array):Point[]{
 const w=field.width,h=field.height,stride=w+1;const edges=new Map<number,number[]>();
 const add=(x:number,y:number,X:number,Y:number)=>{const a=y*stride+x,b=Y*stride+X;const list=edges.get(a)??[];list.push(b);edges.set(a,list)};
 let count=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!mask[i])continue;count++;if(y===0||!mask[i-w])add(x,y,x+1,y);if(x===w-1||!mask[i+1])add(x+1,y,x+1,y+1);if(y===h-1||!mask[i+w])add(x+1,y+1,x,y+1);if(x===0||!mask[i-1])add(x,y+1,x,y)}
 if(count<12||count>mask.length*.85)return [];
 const loops:number[][]=[];while(edges.size){const start=edges.keys().next().value as number;let a=start;const loop:number[]=[];let steps=0;do{loop.push(a);const list=edges.get(a);if(!list?.length)return [];const b=list.pop()!;if(!list.length)edges.delete(a);a=b;if(++steps>mask.length*4)return []}while(a!==start);loops.push(loop)}
 if(loops.length!==1)return [];
 const loop=loops[0],raw=loop.map(i=>({x:(i%stride)/w,y:Math.floor(i/stride)/h}));
 const straight=raw.filter((b,i)=>{const a=raw[(i+raw.length-1)%raw.length],c=raw[(i+1)%raw.length];return Math.abs((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x))>1e-10});
 if(straight.length<3||straight.length>160)return [];return straight;
}
export function detectSurface(field:PixelField,seed:Point,tolerance:number){return regionOutline(field,regionMask(field,seed,tolerance))}
