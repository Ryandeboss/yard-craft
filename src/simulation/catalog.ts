export const materials = [
{id:'concrete',name:'Standard concrete',rate:10,color:'#b8b5ad',pattern:'plain'},
{id:'stamped',name:'Stamped concrete',rate:16,color:'#a38c78',pattern:'stone'},
{id:'brick',name:'Brick pavers',rate:19,color:'#a45d45',pattern:'brick'},
{id:'stone',name:'Natural stone',rate:27,color:'#9b9990',pattern:'stone'},
{id:'modern',name:'Modern pavers',rate:23,color:'#858b87',pattern:'grid'}
] as const;
export type Material = typeof materials[number]['id'];
export type Category = 'patio'|'driveway'|'walkway'|'landscape'|'pergola';
export const objects = [
{id:'shrub',name:'Decorative shrub',rate:95},{id:'tree',name:'Ornamental tree',rate:350},{id:'flowers',name:'Flower bed',rate:180},{id:'planter',name:'Decorative planter',rate:140},{id:'standard',name:'Standard pergola',rate:3500},{id:'premium',name:'Premium pergola',rate:5500}
] as const;
export type ObjectKind = typeof objects[number]['id'];
export const branding = {name:'Evergreen Outdoor Co.',contact:'Fictional contractor • demo only',color:'#294d39'};
export const materialById = (id:Material) => materials.find(m=>m.id===id)!;
