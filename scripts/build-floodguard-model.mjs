import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { linearColor, serializeGlb, weaveNormalMap } from './floodguard-glb.mjs';

const {sin,cos,PI,abs,pow,max,min} = Math;
const tau = 2*PI;
const clamp = (x,a,b) => min(b,max(a,x));
const lerp = (a,b,t) => a+(b-a)*t;
const add = (a,b) => a.map((v,i)=>v+b[i]);
const minus = (a,b) => a.map((v,i)=>v-b[i]);
const scale = (a,k) => a.map(v=>v*k);
const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];
const unit = vector => {
  const length = Math.hypot(...vector);
  return length>1e-14 ? scale(vector,1/length) : [0,1,0];
};

const materials = [];
function material(name,hex,roughness,{metal=0,normal=0,logo=false} = {}) {
  const item = {name,doubleSided:true,pbrMetallicRoughness:{
    baseColorFactor:[...linearColor(hex),1],metallicFactor:metal,roughnessFactor:roughness
  }};
  if (normal) item.normalTexture={index:0,scale:normal};
  if (logo) item.pbrMetallicRoughness.baseColorTexture={index:1};
  return materials.push(item)-1;
}
const blue = material('Royal blue coated nylon','1249b7',.58,{normal:.31});
const blueEdge = material('Indigo reinforced nylon','173982',.64,{normal:.34});
const blueCrown = material('Cobalt mirror sleeves','164caa',.54,{normal:.30});
const seam = material('Deep navy piping','0b234f',.53);
const needle = material('Cornflower stitching','829dde',.72);
const orange = material('Signal-orange coated air chambers','ff6719',.52,{normal:.27});
const gore = material('Amber coated side panels','eb691f',.58,{normal:.30});
const orangeTape = material('Burnt-orange seam tape','bc4b1d',.63,{normal:.25});
const brightTape = material('Orange webbing edge','ea8c41',.68,{normal:.30});
const silver = material('Pearl reflective inserts','f2f2eb',.29,{metal:.23,normal:.1});
const silverEdge = material('Reflective trim backing','c5bea9',.62);
const webbing = material('Charcoal woven tie-down straps','242831',.87,{normal:.55});
const buckle = material('Graphite buckle hardware','303642',.43);
const metal = material('Satin zipper hardware','828c9b',.39,{metal:.72});
const rubber = material('Black rubber base and valve seals','252930',.72,{normal:.18});
const logo = material('ARK crest on woven label','ffffff',.77,{logo:true});
const labelEdge = material('Cream edge of the ARK label','ddd8c9',.79);

const parts = [];
function surface(rows,columns,point,{flip=false,tiles=[1,1]} = {}) {
  const positions=[],normals=[],uv=[],indices=[];
  for (let i=0;i<=rows;i++) {
    const u=i/rows;
    for (let j=0;j<=columns;j++) {
      const v=j/columns;
      positions.push(...point(u,v));
      const u0=max(0,u-.0002),u1=min(1,u+.0002);
      const v0=max(0,v-.0002),v1=min(1,v+.0002);
      const du=minus(point(u1,v),point(u0,v));
      const dv=minus(point(u,v1),point(u,v0));
      normals.push(...unit(flip?cross(du,dv):cross(dv,du)));
      uv.push(u*tiles[0],v*tiles[1]);
      if (i<rows && j<columns) {
        const a=i*(columns+1)+j,b=a+columns+1;
        if (flip) indices.push(a,b,b+1,a,b+1,a+1);
        else indices.push(a,b+1,b,a,a+1,b+1);
      }
    }
  }
  return {positions,normals,uv,indices};
}
function combine(geometries) {
  const positions=[],normals=[],uv=[],indices=[];
  for (const mesh of geometries) {
    const offset=positions.length/3;
    positions.push(...mesh.positions);
    normals.push(...mesh.normals);
    uv.push(...mesh.uv);
    indices.push(...mesh.indices.map(index=>index+offset));
  }
  return {positions,normals,uv,indices};
}
function addPart(name,material,geometries) {
  parts.push({name,material,...(Array.isArray(geometries)?combine(geometries):geometries)});
}
function pipe(point,radius,steps=28,sides=7) {
  return surface(steps,sides,(u,v)=>{
    const p=point(u);
    const tangent=unit(minus(point(min(u+.001,1)),point(max(u-.001,0))));
    const reference=abs(tangent[1])>.94 ? [0,0,1] : [0,1,0];
    const x=unit(cross(reference,tangent));
    const y=unit(cross(x,tangent));
    const rad=typeof radius==='function'?radius(u):radius;
    return add(p,add(scale(x,rad*cos(v*tau)),scale(y,rad*sin(v*tau))));
  });
}
function sphere(center,dimensions,folds=0) {
  return surface(30,28,(u,v)=>{
    const polar=.001+u*(PI-.002);
    const theta=v*tau;
    const ripples=1+folds*sin(15*theta+4*polar)*sin(polar)**2;
    return add(center,[dimensions[0]*cos(polar),dimensions[1]*sin(polar)*cos(theta)*ripples,
      dimensions[2]*sin(polar)*sin(theta)*ripples]);
  },{flip:true,tiles:[6,8]});
}
function box(center,[width,height,depth]) {
  const x=width/2,y=height/2,z=depth/2;
  const faces=[
    [[x,-y,-z],[0,0,2*z],[0,2*y,0]], [[-x,-y,z],[0,0,-2*z],[0,2*y,0]],
    [[-x,y,-z],[2*x,0,0],[0,0,2*z]], [[-x,-y,z],[2*x,0,0],[0,0,-2*z]],
    [[x,-y,z],[-2*x,0,0],[0,2*y,0]], [[-x,-y,-z],[2*x,0,0],[0,2*y,0]]
  ];
  return combine(faces.map(([base,a,b])=>surface(1,1,(u,v)=>add(center,add(base,add(scale(a,u),scale(b,v)))))));
}
function profile(points,x) {
  let i=points.findIndex(next=>next[0]>x)-1;
  if (i<0) i=x<points[0][0]?0:points.length-2;
  const a=points[i],b=points[i+1];
  const before=points[max(0,i-1)],after=points[min(points.length-1,i+2)];
  const w=b[0]-a[0];
  const u=clamp((x-a[0])/w,0,1),u2=u*u,u3=u*u2;
  return a.slice(1).map((value,j)=>{
    const k=j+1;
    const m=(b[k]-before[k])/(b[0]-before[0])*w;
    const n=(after[k]-a[k])/(after[0]-a[0])*w;
    return (2*u3-3*u2+1)*value+(u3-2*u2+u)*m+(-2*u3+3*u2)*b[k]+(u3-u2)*n;
  });
}

const coverProfile = [
  [-1.24,.39,.185,.29],[-1.18,.60,.23,.34],[-1.05,.93,.278,.39],
  [-.88,1.24,.31,.44],[-.67,1.51,.32,.53],[-.53,1.58,.341,.55],[-.39,1.51,.349,.54],
  [-.20,1.24,.36,.54],[.05,1.09,.376,.55],[.42,1.015,.41,.55],
  [.76,.97,.402,.515],[.97,.91,.36,.465],[1.102,.75,.315,.405],[1.17,.44,.22,.32]
];
const front = coverProfile[0][0], back=coverProfile.at(-1)[0];
function cover(x,theta) {
  const [crown,width,hem]=profile(coverProfile,x);
  const side=sin(theta),soft=max(0,sin((x-front)/(back-front)*PI))**.45;
  const rise=pow(max(0,cos(theta)),.78);
  const lean=.016*sin(x*3);
  const fold=(.007*sin(22*x-7*theta+2.4*sin(4*x))+.005*cos(44*x+7*theta+sin(14*x))+
    .0025*sin(73*x-22*theta+1.6*sin(8*x+6*theta)))*soft;
  const crease=.011*sin(36*(x+.53)+26*theta)*Math.exp(-(((x+.55)/.46)**2))*abs(side);
  return [x,hem+(crown-hem)*rise+fold*(.52+.48*rise),
    side*(width*(.82+.18*abs(side))+(fold+crease)*pow(abs(side),.5))+lean*rise];
}
const upper = (x,theta,offset=.003) => {
  const p=cover(x,theta);
  const q=cross(minus(cover(x,theta+.001),cover(x,theta-.001)),minus(cover(x+.001,theta),cover(x-.001,theta)));
  return add(p,scale(unit(q),offset));
};
const half = PI/2-.001;
addPart('Coated nylon · main draped cover',blue,surface(130,66,(u,v)=>cover(lerp(front,back,u),lerp(-half,half,v)),{tiles:[22,17]}));

for (const side of [-1,1]) {
  const sideName=side>0?'left':'right';
  addPart('Reinforced hem · '+sideName,blueEdge,surface(86,11,(u,v)=>{
    const x=lerp(front,back,u), p=cover(x,side*half);
    const pleat=.013*sin(x*26+v*6)*v;
    return [x,lerp(p[1],.326+.043*cos(x*2.2),v),p[2]+side*(.022*v+pleat)];
  },{flip:side>0,tiles:[18,2]}));
  addPart('Rolled cover edge · '+sideName,seam,pipe(u=>upper(lerp(front,back,u),side*half,.003),.009,88));
  addPart('Zipper track · '+sideName,seam,pipe(u=>{
    const x=lerp(front+.07,back-.16,u);
    const p=cover(x,side*half);
    return [x,p[1]-.046-.015*cos(x*3),p[2]+side*.019];
  },.010,80));
  const panelBounds=(u)=>{
    const shape=u<.57?u/.57:(1-u)/.43;
    return [1.46-.51*shape,half-.036];
  };
  const gorePoint=(u,v,lift=.006)=>{
    const [low,high]=panelBounds(u);
    return upper(lerp(-.91,.33,u),side*lerp(low,high,v),lift);
  };
  addPart('Sloped orange reinforcement panel · '+sideName,gore,surface(57,27,gorePoint,{flip:side<0,tiles:[11,6]}));
  addPart('Orange panel edge binding · '+sideName,orangeTape,pipe(u=>gorePoint(u,0,.008),.008,65));
  const rear=(u,v,offset=.005)=>{
    const x=lerp(.83,back,u);
    return upper(x,side*lerp(1.03-.22*sin(PI*u),half-.015,v),offset);
  };
  addPart('Orange tail panel · '+sideName,gore,surface(25,18,rear,{flip:side<0,tiles:[4,4]}));
  addPart('Tail seam · '+sideName,orangeTape,pipe(u=>rear(u,0,.007),.007,27));

  const mirrorAt = t => [-.535-.09*t,1.34+.095*t,side*(.255+.295*t)];
  const mirrorPoint=(u,v)=>{
    const p=mirrorAt(u);
    const lobe=.013+.105*pow(sin(PI*u),.65);
    const folds=1+.043*sin(11*tau*v+u*4)+.028*cos(19*u-5*v);
    return [p[0]+lobe*cos(tau*v)*folds,p[1]+lobe*.69*sin(tau*v)*folds,p[2]];
  };
  addPart('Mirror pocket with gathered folds · '+sideName,blueCrown,surface(33,34,mirrorPoint,{flip:side>0,tiles:[3,5]}));
  addPart('Mirror pocket seam · '+sideName,seam,pipe(v=>mirrorPoint(.43,v),.005,38));
}

for (const [side,x] of [[-1,front],[1,back]]) {
  addPart(side<0?'Nose closure gusset':'Tail closure gusset',blueEdge,surface(28,16,(u,v)=>{
    const p=cover(x,lerp(-half,half,u));
    return [x+side*.023*sin(PI*v),lerp(p[1],.26,v),p[2]*(1+.27*sin(v*PI/2))];
  },{flip:side>0,tiles:[4,4]}));
}

const frontBand = (u,v,spread=.040) => upper(lerp(-1.10,-.515,u),lerp(-spread,spread,v)-.04*sin(u*PI),.006);
addPart('High-visibility center closure strip',brightTape,surface(44,8,frontBand,{tiles:[8,1]}));
const frontReflector = (u,v) => frontBand(.12+u*.63,v,.028).map((value,i)=>i===1?value+.004:value);
addPart('Silver center reflector',silver,surface(38,7,frontReflector));

const chamberProfile = [
  [-1.29,.19,.12,.026,.032],[-1.235,.211,.24,.176,.13],[-1.13,.221,.333,.208,.178],
  [-.98,.223,.409,.221,.209],[-.78,.224,.439,.217,.215],[-.61,.227,.453,.204,.184],
  [-.33,.224,.432,.186,.178],[.03,.221,.429,.179,.181],[.36,.222,.443,.185,.187],
  [.62,.223,.452,.192,.192],[.83,.224,.465,.215,.217],[1.01,.219,.445,.211,.195],
  [1.13,.213,.391,.189,.161],[1.21,.205,.294,.14,.127],[1.256,.181,.204,.028,.029]
];
const tip=chamberProfile[0][0],tail=chamberProfile.at(-1)[0];
function chamber(x,angle,side,lift=0) {
  const [y,z,ry,rz]=profile(chamberProfile,x);
  const gates=.005*sin(26*x-2*cos(angle))+.004*sin(45*x+8*angle)+.002*cos(77*x-11*angle);
  const wrinkle=(.46+.54*sin(angle)**2)*gates*sin((x-tip)/(tail-tip)*PI)**.4;
  return [x,y+cos(angle)*(ry+wrinkle+lift),side*(z+sin(angle)*(rz+wrinkle+lift))];
}
function perimeter(theta,x,z) {
  return [Math.sign(cos(theta))*abs(cos(theta))**.70*x,Math.sign(sin(theta))*abs(sin(theta))**.70*z];
}
addPart('Protective floor · reinforced skid surface',rubber,surface(11,90,(u,v)=>{
  const [x,z]=perimeter(v*tau,1.23,.53);
  const s=.81+.19*sin(PI*u);
  return [x*s,.038+.116*u,z*s];
},{flip:true,tiles:[4,16]}));
addPart('Continuous lower basin skin',gore,surface(9,94,(u,v)=>{
  const [x,z]=perimeter(v*tau,1.22,.51);
  return [x*(.89+.1*sin(PI*u)),.135+.21*u,z*(.91+.12*sin(PI*u))];
},{flip:true,tiles:[4,24]}));
addPart('Lower reinforced weld bead',seam,pipe(t=>{
  const [x,z]=perimeter(t*tau,1.18,.544);
  return [x,.065,z];
},.012,96));

for (const side of [-1,1]) {
  const name=side>0?'left':'right';
  addPart('Inflatable side chamber · '+name,orange,surface(118,58,(u,v)=>chamber(lerp(tip,tail,u),v*tau,side),{
    flip:side<0,tiles:[22,10]
  }));
  addPart('Chamber end caps · '+name,orange,[-1.289,1.255].map(x=>{
    const [y,z]=profile(chamberProfile,x);
    return surface(3,20,(u,v)=>lerpVector([x,y,z*side],chamber(x,v*tau,side),.01+.99*u),{flip:x<0});
  }));
  addPart('Welded chamber segment seams · '+name,orangeTape,[-1.12,-.64,.70,1.11].map((x,i)=>
    pipe(v=>chamber(x+.028*cos(v*tau+i),v*tau,side,.003),.009,46)));
  addPart('Lower navy scuff binding · '+name,seam,pipe(u=>{
    const x=lerp(tip+.04,tail-.03,u);
    return chamber(x,2.12+.26*sin(x*3.1),side,.006);
  },.012,90));
  addPart('Chamber edge stitching · '+name,brightTape,pipe(u=>
    chamber(lerp(-1.145,1.11,u),1.96+.24*sin(lerp(-1.145,1.11,u)*3.1),side,.006),.004,87));

  addPart('Reflector fabric backing · '+name,silverEdge,[-.865,1.012].map((x,i)=>
    surface(22,12,(u,v)=>chamber(x+(u-.5)*.055+(v-.5)*.080*(i===0?1:-1),.97+(.5-v)*.79+(u-.5)*.10,side,.005),{flip:side>0})));
  addPart('Curved silver reflectors · '+name,silver,[-.865,1.012].map((x,i)=>
    surface(22,12,(u,v)=>chamber(x+(u-.5)*.043+(v-.5)*.077*(i===0?1:-1),.97+(.5-v)*.72+(u-.5)*.08,side,.009),{flip:side>0})));

  const strap = (x,u,v,raise=0)=>{
    const turn=lerp(-.045,1.97,u);
    const [sx,sy,sz]=chamber(x+(v-.5)*.050,turn,side,.012+raise);
    const wrap=pow(1-u,6);
    const mount=cover(sx,side*1.08);
    return [sx,lerp(sy,mount[1],wrap),lerp(sz,mount[2]+side*.016,wrap)];
  };
  addPart('Adjustable tie-down webbing · '+name,webbing,[.29,.70].map(x=>
    surface(29,8,(u,v)=>strap(x,u,v),{flip:side<0,tiles:[8,2]})));
  const bars=[];
  for (const x of [.29,.70]) {
    const p=strap(x,.69,.5,.009);
    bars.push(box(p,[.075,.064,.023]));
    bars.push(box(add(p,[0,.038,side*.007]),[.066,.013,.030]));
    bars.push(box(add(p,[0,-.033,side*.007]),[.066,.012,.030]));
  }
  addPart('Adjustment buckles and bars · '+name,buckle,bars);
  addPart('Black buckle release slits · '+name,rubber,[.29,.70].map(x=>
    box(add(strap(x,.69,.5,.009),[0,0,side*.015]),[.035,.025,.008])));
  addPart('Attachment patches · '+name,blueEdge,[.29,.70].map(x=>
    surface(15,10,(u,v)=>upper(x+(u-.5)*.12,side*lerp(.96,1.50,v),.008),{flip:side<0,tiles:[2,2]})));

  const valve=chamber(1.12,1.16,side);
  const bearing=t=>add(valve,[.014*t,.008*t,side*(.003+.031*t)]);
  addPart('Chamber inflation valve gasket · '+name,rubber,pipe(t=>bearing(t*.58),.030,4,22));
  addPart('Threaded inflation valve cap · '+name,buckle,sphere(bearing(.84),[.022,.023,.021],.044));

  const loop = u=>[.15+(u-.5)*.20,.155+.083*sin(PI*u),side*.652];
  addPart('Grab loop and webbing stitches · '+name,webbing,pipe(loop,.017,29,8));
  addPart('Grab loop seam anchors · '+name,orangeTape,[.052,.249].map(x=>
    box([x,.153,side*.648],[.037,.055,.016])));
}
function lerpVector(a,b,t) { return a.map((value,i)=>lerp(value,b[i],t)); }

const noseZipper = t=>{
  const x=lerp(-1.20,-.91,t);
  return upper(x,.19+.14*sin(t*PI),.010);
};
addPart('Reinforced front zipper · double bead',seam,[pipe(noseZipper,.010,41),pipe(u=>add(noseZipper(u),[.014,0,.029]),.006,41)]);
const stitchGeometry=[];
for (let i=0;i<26;i++) {
  const start=i/27;
  stitchGeometry.push(pipe(u=>add(noseZipper(start+u*.014),[.010,0,.014]),.0022,2,4));
}
addPart('Front closure stitchwork',needle,stitchGeometry);
addPart('Front zipper slider and pull tab',metal,[
  box(noseZipper(.24),[.034,.032,.029]),
  box(add(noseZipper(.24),[-.022,-.025,.006]),[.022,.047,.013])
]);

for (const side of [-1,1]) {
  const label = (u,v,inset,lift)=>{
    const width = .252-inset;
    return upper(.53+(u-.5)*width,side*(lerp(.62+inset,1.23-inset,v)),lift);
  };
  addPart('Original ARK crest label',logo,surface(21,16,(u,v)=>label(side>0?u:1-u,v,.012,.018)));
  const outline=t=>{
    const a=t*4,index=min(3,Math.floor(a)),f=a-index;
    const edges=[[f,0],[1,f],[1-f,1],[0,1-f]];
    return label(...edges[index],.013,.019);
  };
  addPart('Woven badge perimeter stitch',labelEdge,pipe(outline,.0022,56,5));
}

const images = [
  {name:'Coated nylon weave',bytes:weaveNormalMap(),sampler:0},
  {name:'Original ARK crest from the supplied brand asset',bytes:await readFile(new URL('../public/assets/ark-symbol.png',import.meta.url)),sampler:1}
];
const target = new URL('../public/models/floodguard.glb',import.meta.url);
await mkdir(new URL('.',target),{recursive:true});
const glb=serializeGlb(parts,materials,images);
await writeFile(target,glb);
const triangles=parts.reduce((sum,part)=>sum+part.indices.length/3,0);
console.log('FLOODGUARD GLB · '+parts.length+' components · '+triangles+' triangles · '+Math.round(glb.length/1024)+' KiB');
