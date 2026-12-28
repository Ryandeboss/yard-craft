import {materialById,objects,type Material,type ObjectKind} from './catalog';
export type Patio={x:number;z:number;w:number;d:number;material:Material};
export type Placed={id:string;kind:ObjectKind;x:number;z:number;rotation:number};
export type Project={patio:Patio|null;driveway:Material;walkway:Material;items:Placed[]};
export const original:Project={patio:null,driveway:'concrete',walkway:'concrete',items:[]};
export const isPergola=(kind:ObjectKind)=>kind==='standard'||kind==='premium';
export const snap=(n:number)=>Math.round(n*2)/2;
export const validPatio=(p:Patio)=>[p.x,p.z,p.w,p.d].every(Number.isFinite)&&p.w>=2&&p.d>=2&&p.x-p.w/2>=-12&&p.x+p.w/2<=12&&p.z-p.d/2>=5&&p.z+p.d/2<=15;
export const validObject=(o:Placed,p:Project)=>{
 if(![o.x,o.z,o.rotation].every(Number.isFinite))return false;
 const r=objectRadius(o.kind);
 if(o.x-r< -12||o.x+r>12||o.z-r<5||o.z+r>15)return false;
 if(isPergola(o.kind)){
  const a=p.patio;if(!a||Math.abs(o.x-a.x)+r>a.w/2||Math.abs(o.z-a.z)+r>a.d/2)return false;
 } else if(p.patio&&Math.abs(o.x-p.patio.x)<p.patio.w/2+r&&Math.abs(o.z-p.patio.z)<p.patio.d/2+r)return false;
 return !p.items.some(i=>i.id!==o.id&&Math.hypot(i.x-o.x,i.z-o.z)<r+objectRadius(i.kind));
};
export function estimate(p:Project){
 const rows:{name:string;quantity:string;rate:number;total:number;unit:string;dimensions?:string}[]=[];
 const surface=(name:string,id:Material,w:number,d:number)=>{const m=materialById(id);const sqft=Math.round(w*d*10.7639);rows.push({name:name+' · '+m.name,quantity:sqft+' sq ft',rate:m.rate,total:sqft*m.rate,unit:'sq ft',dimensions:(w*3.28084).toFixed(1)+' × '+(d*3.28084).toFixed(1)+' ft'});};
 if(p.patio)surface('Patio',p.patio.material,p.patio.w,p.patio.d);
 if(p.driveway!==original.driveway)surface('Driveway',p.driveway,4,12);
 if(p.walkway!==original.walkway)surface('Walkway',p.walkway,1.5,7);
 for(const o of p.items){const item=objects.find(i=>i.id===o.kind)!;rows.push({name:item.name,quantity:'1 unit',rate:item.rate,total:item.rate,unit:'each'});}
 return {rows,total:rows.reduce((sum,r)=>sum+r.total,0)};
}

export const objectRadius=(kind:ObjectKind)=>isPergola(kind)?2.15:kind==='tree'?1.7:0.75;
export function canWalk(x:number,z:number,p:Project){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>=12.3||Math.abs(z)>=15.6)return false;
 if(Math.abs(x)<5.45&&Math.abs(z)<4.95)return false;
 if([-10,10].some(tx=>Math.hypot(x-tx,z+2)<.65))return false;
 if([-3,-2,2,3].some(tx=>Math.hypot(x-tx,z+5.5)<.75))return false;
 return !p.items.some(o=>{if(isPergola(o.kind)){const dx=x-o.x,dz=z-o.z,c=Math.cos(o.rotation),s=Math.sin(o.rotation);const lx=dx*c-dz*s,lz=dx*s+dz*c;return [-1.8,1.8].some(px=>[-1.8,1.8].some(pz=>Math.hypot(lx-px,lz-pz)<.42));}return Math.hypot(x-o.x,z-o.z)<(o.kind==='tree'?.65:.8);});
}
