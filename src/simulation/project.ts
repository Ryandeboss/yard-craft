import {materialById,objects,type Material,type ObjectKind} from './catalog';
export type Patio={x:number;z:number;w:number;d:number;material:Material};
export type Placed={id:string;kind:ObjectKind;x:number;z:number;rotation:number};
export type Project={patio:Patio|null;driveway:Material;walkway:Material;items:Placed[]};
export const original:Project={patio:null,driveway:'concrete',walkway:'concrete',items:[]};
export const isPergola=(kind:ObjectKind)=>kind==='standard'||kind==='premium';
export const snap=(n:number)=>Math.round(n*2)/2;
export const validPatio=(p:Patio)=>p.w>=2&&p.d>=2&&p.x-p.w/2>=-12&&p.x+p.w/2<=12&&p.z-p.d/2>=5&&p.z+p.d/2<=15;
export const validObject=(o:Placed,p:Project)=>{
 const r=isPergola(o.kind)?2.15:o.kind==='tree'?1.1:0.65;
 if(o.x-r< -12||o.x+r>12||o.z-r<5||o.z+r>15)return false;
 if(isPergola(o.kind)){
  const a=p.patio;if(!a||Math.abs(o.x-a.x)+r>a.w/2||Math.abs(o.z-a.z)+r>a.d/2)return false;
 } else if(p.patio&&Math.abs(o.x-p.patio.x)<p.patio.w/2+r&&Math.abs(o.z-p.patio.z)<p.patio.d/2+r)return false;
 return !p.items.some(i=>i.id!==o.id&&Math.hypot(i.x-o.x,i.z-o.z)<r+(isPergola(i.kind)?2.15:i.kind==='tree'?1.1:0.65));
};
export function estimate(p:Project){
 const rows:{name:string;quantity:string;rate:number;total:number}[]=[];
 const surface=(name:string,id:Material,area:number)=>{const m=materialById(id);const sqft=Math.round(area*10.7639);rows.push({name:name+' · '+m.name,quantity:sqft+' sq ft',rate:m.rate,total:sqft*m.rate});};
 if(p.patio)surface('Patio',p.patio.material,p.patio.w*p.patio.d);
 if(p.driveway!==original.driveway)surface('Driveway',p.driveway,4*12);
 if(p.walkway!==original.walkway)surface('Walkway',p.walkway,1.5*7);
 for(const o of p.items){const item=objects.find(i=>i.id===o.kind)!;rows.push({name:item.name,quantity:'1 unit',rate:item.rate,total:item.rate});}
 return {rows,total:rows.reduce((sum,r)=>sum+r.total,0)};
}
