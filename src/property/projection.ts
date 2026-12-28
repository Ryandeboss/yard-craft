export type Point={x:number;y:number};
// Project a unit square to four ordered corners. Unlike bilinear interpolation,
// this preserves straight perspective lines and converging parallel edges.
export function homography(p:Point[]){
 if(p.length!==4)return null;
 const cross=p.map((a,i)=>{const b=p[(i+1)%4],c=p[(i+2)%4];return (b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x)});
 if(!cross.every(n=>n>1e-7)&&!cross.every(n=>n< -1e-7))return null;
 const [a,b,c,d]=p,dx=b.x-c.x,dy=b.y-c.y,ex=d.x-c.x,ey=d.y-c.y,sx=a.x-b.x+c.x-d.x,sy=a.y-b.y+c.y-d.y,det=dx*ey-ex*dy;
 if(Math.abs(det)<1e-9)return null;
 const g=(sx*ey-ex*sy)/det,k=(dx*sy-sx*dy)/det;
 if([1,1+g,1+k,1+g+k].some(n=>n<1e-6))return null;
 return (u:number,v:number)=>{const z=1+g*u+k*v;return {x:((b.x-a.x+g*b.x)*u+(d.x-a.x+k*d.x)*v+a.x)/z,y:((b.y-a.y+g*b.y)*u+(d.y-a.y+k*d.y)*v+a.y)/z}};
}
