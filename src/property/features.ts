import type {ObjectKind} from '../simulation/catalog';
// Detailed procedural 2D sprites, not photographic cutouts.
const cache=new Map<ObjectKind,HTMLCanvasElement>();
export function plantSprite(kind:ObjectKind){
 const existing=cache.get(kind);if(existing)return existing;
 const c=document.createElement('canvas');c.width=400;c.height=400;const g=c.getContext('2d')!;
 let seed=kind==='tree'?31:53;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const tree=kind==='tree',planter=kind==='planter',flower=kind==='flowers';
 const base=350,cy=tree?143:262,rx=tree?142:128,ry=tree?128:74;
 if(tree){const bark=g.createLinearGradient(179,0,220,0);bark.addColorStop(0,'#48382a');bark.addColorStop(.5,'#9c7952');bark.addColorStop(1,'#544331');g.fillStyle=bark;g.beginPath();g.moveTo(181,base);g.quadraticCurveTo(195,225,191,150);g.lineTo(207,150);g.quadraticCurveTo(206,260,222,base);g.closePath();g.fill();for(let i=0;i<12;i++){const a=rand()*Math.PI*2;g.strokeStyle='#66513b';g.lineWidth=4+rand()*6;g.beginPath();g.moveTo(201,230-rand()*45);g.lineTo(200+Math.cos(a)*112,145+Math.sin(a)*93);g.stroke()}}
 if(planter){const p=g.createLinearGradient(105,0,295,0);p.addColorStop(0,'#604536');p.addColorStop(.5,'#a47d5d');p.addColorStop(1,'#684b38');g.fillStyle=p;g.beginPath();g.moveTo(102,298);g.lineTo(298,298);g.lineTo(273,350);g.lineTo(127,350);g.closePath();g.fill();g.fillStyle='#4e4030';g.fillRect(102,294,196,13)}
 const leaves=tree?2400:1300;
 for(let i=0;i<leaves;i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand()),x=200+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;const light=Math.max(0,Math.min(1,.53+(cy-y)/ry*.28+(200-x)/rx*.13+rand()*.23));g.fillStyle='hsl('+Math.round(88+rand()*33)+' '+Math.round(27+rand()*25)+'% '+Math.round(14+light*38)+'%)';g.beginPath();g.ellipse(x,y,2+rand()*5,1+rand()*2.4,rand()*Math.PI,0,Math.PI*2);g.fill()}
 if(flower||planter){for(let i=0;i<42;i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand()),x=200+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;g.fillStyle=['#edc4ce','#f1e5ce','#dca45d','#b76c91'][i%4];for(let j=0;j<5;j++){g.beginPath();g.arc(x+Math.cos(j*1.256)*4,y+Math.sin(j*1.256)*4,3.5,0,Math.PI*2);g.fill()}g.fillStyle='#c7a14d';g.beginPath();g.arc(x,y,2.5,0,Math.PI*2);g.fill()}}
 cache.set(kind,c);return c;
}
export function drawPlant(ctx:CanvasRenderingContext2D,kind:ObjectKind,x:number,y:number,size:number){
 const sprite=plantSprite(kind),tree=kind==='tree';const scale=size*(tree?1.5:1.05)/400;
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);const shadow=ctx.createRadialGradient(0,0,0,0,0,115);shadow.addColorStop(0,'rgba(0,0,0,.27)');shadow.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.scale(1,.25);ctx.fillStyle=shadow;ctx.fillRect(-115,-115,230,230);ctx.restore();ctx.drawImage(sprite,-200,-350);ctx.restore();
}
