import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
const panel=document.getElementById('frPanel');if(panel){
const wrap=document.createElement('section');wrap.className='frCard';wrap.id='frPreview396';wrap.innerHTML='<h2>LEGACY CELL / 3D外装プレビュー</h2><select id="frPreviewSelect" style="width:100%;padding:10px;background:#102736;color:#e9ffff"></select><div id="frPreviewViewport" style="height:290px;width:100%;overflow:hidden;border-radius:12px;background:#07111b"></div><p id="frPreviewInfo" class="frMuted">合成済みCELLを選ぶと形状を確認できます。</p>';panel.insertBefore(wrap,document.getElementById('frNotice'));
const viewport=wrap.querySelector('#frPreviewViewport'),select=wrap.querySelector('select'),info=wrap.querySelector('#frPreviewInfo');const scene=new THREE.Scene();scene.background=new THREE.Color(0x080b10);const camera=new THREE.PerspectiveCamera(45,1,.1,100);camera.position.set(0,3.2,12);camera.lookAt(0,0,0);const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));viewport.appendChild(renderer.domElement);scene.add(new THREE.AmbientLight(0xb7ecff,1.4));const light=new THREE.PointLight(0x9befff,65);light.position.set(3,4,5);scene.add(light);const rim=new THREE.DirectionalLight(0xffffff,2.6);rim.position.set(-4,2,-5);scene.add(rim);const warm=new THREE.DirectionalLight(0xffd9ad,1.5);warm.position.set(5,-3,2);scene.add(warm);const group=new THREE.Group();scene.add(group);
// V396: low-cost display chamber, isolated from the combat renderer.
const plinth=new THREE.Mesh(new THREE.CylinderGeometry(3.1,3.35,.22,48),new THREE.MeshStandardMaterial({color:0x141b22,metalness:.85,roughness:.38}));plinth.position.y=-3.4;scene.add(plinth);
const ringMat=new THREE.MeshBasicMaterial({color:0x55b9c7,transparent:true,opacity:.48});
for(const rad of [2.7,3.15]){const ring=new THREE.Mesh(new THREE.TorusGeometry(rad,.012,5,64),ringMat);ring.rotation.x=Math.PI/2;ring.position.y=-3.27;scene.add(ring);}
const grid=new THREE.GridHelper(32,32,0x28444d,0x15242b);grid.position.y=-3.54;scene.add(grid);
let inspectSpike396=null,drag396=null,manualPitch396=0,dragUntil396=0;
viewport.style.touchAction='none';viewport.addEventListener('pointerdown',e=>{drag396={id:e.pointerId,x:e.clientX,y:e.clientY};viewport.setPointerCapture(e.pointerId);dragUntil396=performance.now()+4000;});
viewport.addEventListener('pointermove',e=>{if(!drag396||e.pointerId!==drag396.id)return;group.rotation.y+=(e.clientX-drag396.x)*.012;manualPitch396=THREE.MathUtils.clamp(manualPitch396+(e.clientY-drag396.y)*.009,-1.1,1.1);drag396.x=e.clientX;drag396.y=e.clientY;dragUntil396=performance.now()+4000;});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(ev,()=>{drag396=null;});
function random(seed){let x=(seed||123456789)>>>0;return ()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296}}
// V325: shared neutral PBR microstructure preserves seeded paint and rarity.
const cellMaps325=new Map();
function finish325(mat,kind){
 if(!cellMaps325.has(kind)){
 const n=256,mask=n-1, heights=new Float32Array(n*n), canv=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c;};
 const a=canv(),b=canv(),c=canv(),ac=a.getContext('2d'),bc=b.getContext('2d'),cc=c.getContext('2d'),ai=ac.createImageData(n,n),bi=bc.createImageData(n,n),ci=cc.createImageData(n,n);
 const seed=['obsidian','armor','iridescent','crystal','circuit','scar','peel','corrosion'].indexOf(kind)+1;
 const clamp=v=>Math.max(0,Math.min(255,Math.round(v)));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const i=y*n+x,j=i*4,u=x/n*Math.PI*2,v=y/n*Math.PI*2;
 let q=Math.imul(x+seed,374761393)^Math.imul(y+seed,668265263);q=Math.imul(q^(q>>>13),1274126177);const g=((q^(q>>>16))>>>0)/4294967295;
 const p=.5+.25*Math.sin(5*u+2*Math.sin(3*v))+.25*Math.cos(7*v+Math.sin(4*u)),line=Math.pow(Math.abs(Math.cos(12*u+2*Math.sin(4*v))),28);
 let val=220+g*20,rough=220,metal=255,tint=[1,1,1],h=g*.025;
 if(kind==='obsidian'){val=180+p*60;rough=150;h+=p*.09;}
 if(kind==='armor'){val=205+p*35;rough=235;h+=line*.07;}
 if(kind==='iridescent'){tint=[.86+.14*Math.sin(u+v),.86+.14*Math.sin(u+v+2.1),.86+.14*Math.sin(u+v+4.2)];rough=160;}
 if(kind==='crystal'){val=235+p*20;rough=180;h+=Math.floor(p*6)*.012;}
 if(kind==='circuit'){val=155+line*100;rough=205;h+=line*.08;}
 if(kind==='scar'){val=235-line*115;rough=230;h-=line*.22;}
 if(kind==='peel'){val=240-p*75;rough=190+p*60;metal=255-p*130;h-=p*.16;}
 if(kind==='corrosion'){val=230-p*90;tint=[1,.96-p*.28,.93-p*.4];rough=200+p*55;metal=255-p*190;h+=p*.2;}
 heights[i]=h;ai.data.set([...tint.map(t=>clamp(val*t)),255],j);ci.data.set([255,clamp(rough),clamp(metal),255],j);
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const j=(y*n+x)*4,dx=heights[y*n+((x+1)&mask)]-heights[y*n+((x-1)&mask)],dy=heights[((y+1)&mask)*n+x]-heights[((y-1)&mask)*n+x],l=Math.hypot(dx,dy,1);bi.data.set([clamp(127.5-dx/l*127.5),clamp(127.5+dy/l*127.5),clamp(127.5+127.5/l),255],j);}
 ac.putImageData(ai,0,0);bc.putImageData(bi,0,0);cc.putImageData(ci,0,0);
 const tex=(cv,srgb)=>{const t=new THREE.CanvasTexture(cv);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
 const packed=tex(c,false);cellMaps325.set(kind,{map:tex(a,true),normalMap:tex(b,false),roughnessMap:packed,metalnessMap:packed});
 }
 Object.assign(mat,cellMaps325.get(kind));mat.normalScale.set(.45,.45);mat.needsUpdate=true;return mat;
}
let animatedOrbits=[],heartbeat=null,trialFinish='',forceHeartbeat=false;function show(cell){
heartbeat=null;
animatedOrbits=[];
while(group.children.length){const o=group.children[0];group.remove(o);o.traverse(v=>{v.geometry?.dispose();if(v.material&&v.material!==undefined){(Array.isArray(v.material)?v.material:[v.material]).forEach(m=>m.dispose())}})}
if(!cell)return;
const p=cell.recipe||{},sum=Math.max(1,Object.values(p).reduce((a,b)=>a+(Number(b)||0),0)),rand=random(cell.seed||42);
const power=Math.min(1,Math.log1p(sum)/Math.log1p(50000)),tier=Math.min(3,Math.floor(sum/250)),radius=.62+power*1.05;
// Seeded anodized-metal finish. Color roll stays stable across reinforcement.
const colorSeed=((Number(cell.seed)||42)>>>0);
const auraAmount=Math.max(0,Number(p.aura)||0),swarmAmount=Math.max(0,Number(p.swarm)||0);
const rangedAmount=Math.max(0,Number(p.basic)||0)+auraAmount; // basic=normal ranged, aura=rare ranged
const seededRoll=(salt)=>((Math.imul((colorSeed^salt)>>>0,1664525)+1013904223)>>>0)/4294967296;
// Odds are rolled once from the CELL seed, not per frame or deployment.
const auraSpinChance=auraAmount<500?0:Math.min(1,.10+(auraAmount-500)*.0001);
const casingChance=rangedAmount<500?0:Math.min(1,.001+(rangedAmount-500)*.00001);
const auraSpin=seededRoll(0x5b23d9a1)<auraSpinChance;
const casingEject=rangedAmount>=500; // TEMP TEST: 100% for eligible CELLs; restore seededRoll(0x19ac7e33)<casingChance after confirmation

const colorRoll=((Math.imul(colorSeed^0x6c8e9cf5,1664525)+1013904223)>>>0)/4294967296;
const colorVariant=((Math.imul(colorSeed^0x39b7a4d1,22695477)+1)>>>0)/4294967296;
const darkAnodized=[
 ['ガンメタブラック',0x26313d],['ディープネイビー',0x172d50],['ダークパープル',0x302044],
 ['ワインレッド',0x4b172a],['フォレストグリーン',0x163d32],['スモークブロンズ',0x493323],
 ['ダークチタン',0x303943],['ミッドナイトブルー',0x12243b]
];
const vividAnodized=[
 ['クリムゾンレッド',0xf01929],['エレクトリックブルー',0x1266ff],['ビビッドグリーン',0x10ed53],
 ['ロイヤルパープル',0x922aff],['アノダイズドゴールド',0xffbb08]
];
const specialPaint=[['純白',0xf7f7f4],['漆黒',0x050607]];
const chromeGlass=[['クロームシルバー',0xe8ebed],['クロームゴールド',0xf0c85e],['無色クリア',0xe7f7ff],['レッドクリア',0xef5874],['ブルークリア',0x5c99f5],['グリーンクリア',0x59d7ac],['パープルクリア',0xaa82df]];
const premiumBronze=[['シャンパンブロンズ',0xa78663],['アンティークブロンズ',0x74543b],['ローズブロンズ',0x9b6c65]];
const isUltraPaint=Boolean(p.paint)&&colorRoll<.001;
const isBronzePaint=Boolean(p.paint)&&colorRoll>=.001&&colorRoll<.006;
const isSpecialPaint=Boolean(p.paint)&&colorRoll>=.006&&colorRoll<.011;
const isRarePaint=Boolean(p.paint)&&colorRoll>=.011&&colorRoll<.016;
const paintPalette=isUltraPaint?chromeGlass:isBronzePaint?premiumBronze:isSpecialPaint?specialPaint:isRarePaint?vividAnodized:darkAnodized;
let paintChoice=paintPalette[Math.floor(colorVariant*paintPalette.length)];
if(trialFinish){const all=[...darkAnodized,...vividAnodized,...specialPaint,...premiumBronze,...chromeGlass];paintChoice=all.find(x=>x[0]===trialFinish)||paintChoice;}
const paintLabel=trialFinish?'試着中 / '+paintChoice[0]:p.paint?(isUltraPaint?'超希少 / ':isBronzePaint?'高級ブロンズ / ':isSpecialPaint?'特別塗装 / ':isRarePaint?'希少アルマイト / ':'ダークアルマイト / ')+paintChoice[0]:'無塗装 / サテンステンレス';
const glassFinish=(isUltraPaint||Boolean(trialFinish))&&paintChoice[0].includes('クリア');
const chromeFinish=(isUltraPaint||Boolean(trialFinish))&&paintChoice[0].includes('クローム');
const metal=glassFinish?new THREE.MeshPhysicalMaterial({color:paintChoice[1],metalness:0,roughness:.08,transmission:.58,thickness:.65,ior:1.45,transparent:true,opacity:.72,depthWrite:false,side:THREE.DoubleSide}):new THREE.MeshStandardMaterial({color:(p.paint||trialFinish)?paintChoice[1]:0x838b8d,metalness:(p.paint||trialFinish)?.98:.83,roughness:(p.paint||trialFinish)?(chromeFinish?.055:.23):.43,flatShading:!chromeFinish});
const dark=new THREE.MeshStandardMaterial({color:0x0b1828,metalness:.8,roughness:.28,flatShading:true});
const glow=new THREE.MeshStandardMaterial({color:0x5eeeff,emissive:0x12bfe8,emissiveIntensity:2.2,metalness:.35,roughness:.2});
finish325(metal,glassFinish?'crystal':chromeFinish?'iridescent':paintChoice[0]==='漆黒'?'obsidian':'armor');
finish325(dark,'obsidian');finish325(glow,'circuit');
const add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);group.add(m);return m};
// Deterministic base hulls: a CELL is not necessarily spherical.
const hullTypes=['orb','spire','delta','disc','prism','fork','diamond'];
const structureSum=Math.max(1,['basic','heavy','aerial','swarm','stalker'].reduce((a,k)=>a+(Number(p[k])||0),0));
const structureRand=random((Number(cell.seed)||42)^0x5f3759df);
const weights=[.6+(p.basic||0)/structureSum,.3+(p.stalker||0)/structureSum,.25+(p.aerial||0)/structureSum,.2+(p.swarm||0)/structureSum,.3+(p.heavy||0)/structureSum,.2+Math.min((p.aerial||0),(p.heavy||0))/structureSum,.2+Math.min((p.stalker||0),(p.basic||0))/structureSum];
const hullRoll=structureRand()*weights.reduce((a,b)=>a+b,0);let cursor=0,hull='orb';
for(let i=0;i<hullTypes.length;i++){cursor+=weights[i];if(hullRoll<=cursor){hull=hullTypes[i];break}}
const hullGeo=()=>{
 if(hull==='spire')return new THREE.CylinderGeometry(radius*.16,radius*.35,radius*3.9,6,1);
 if(hull==='delta')return new THREE.ConeGeometry(radius*1.25,radius*2.65,3,1);
 if(hull==='disc')return new THREE.CylinderGeometry(radius*1.55,radius*1.4,radius*.26,10,1);
 if(hull==='prism')return new THREE.BoxGeometry(radius*1.1,radius*2.5,radius*.75);
 if(hull==='fork')return new THREE.CylinderGeometry(radius*.25,radius*.65,radius*2.6,5,1);
 if(hull==='diamond')return new THREE.OctahedronGeometry(radius*1.4,0);
 return new THREE.IcosahedronGeometry(radius,1);
};
const core=add(hullGeo(),metal,0,0,0);
if(hull==='delta'){core.rotation.x=Math.PI/2;for(const side of [-1,1]){const wing=add(new THREE.BoxGeometry(radius*1.7,radius*.11,radius*.65),metal,side*radius*.83,-radius*.15,radius*.1);wing.rotation.y=side*.4;const engine=add(new THREE.CylinderGeometry(radius*.13,radius*.2,radius*.7,6),glow,side*radius*.45,-radius*.12,-radius*.65);engine.rotation.x=Math.PI/2}}
if(hull==='spire'){for(let i=0;i<3;i++){const blade=add(new THREE.ConeGeometry(radius*.25,radius*1.55,3),i===1?glow:metal,Math.cos(i*Math.PI*2/3)*radius*.38,radius*.65,Math.sin(i*Math.PI*2/3)*radius*.38);blade.rotation.z=(i-1)*.16}}
if(hull==='fork'){for(const side of [-1,1]){const arm=add(new THREE.BoxGeometry(radius*.22,radius*2.5,radius*.24),metal,side*radius*.75,0,0);arm.rotation.z=-side*.22;add(new THREE.OctahedronGeometry(radius*.2,0),glow,side*radius*.9,radius*1.2,0)}}
// Disc hull keeps its flat geometry without a luminous torus outline.
if(hull==='prism'){for(let i=0;i<3;i++){const fin=add(new THREE.BoxGeometry(radius*.12,radius*1.7,radius*.65),i===0?glow:dark,(i-1)*radius*.4,0,radius*.46);fin.rotation.z=(i-1)*.18}}

const inner=add(new THREE.OctahedronGeometry(radius*.38,0),dark,0,0,0);inner.rotation.set(.4,.3,.2);
const eye=add(new THREE.OctahedronGeometry(radius*.22,0),glow,0,0,radius*.8);
const auraSeed=((Math.imul(colorSeed^0x71d9e35b,1103515245)+12345)>>>0)/4294967296;
if(forceHeartbeat||((Number(p.aura)||0)>=100&&auraSeed<.001)){const heartMat=new THREE.MeshStandardMaterial({color:0x7b0915,emissive:0xff001d,emissiveIntensity:.35,metalness:.4,roughness:.22});const heart=add(new THREE.IcosahedronGeometry(radius*.23,1),heartMat,0,0,radius*.88);heart.userData.cellHeartCore=true;heartbeat={mesh:heart,mat:heartMat,base:heart.scale.x};}
const direction=()=>{const y=rand()*2-1,a=rand()*Math.PI*2,r=Math.sqrt(1-y*y);return new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r)};
const point=(v,dist)=>v.clone().multiplyScalar(dist);
const heavy=(p.heavy||0)/sum,aerial=(p.aerial||0)/sum,swarm=(p.swarm||0)/sum,stalker=(p.stalker||0)/sum,basic=(p.basic||0)/sum;
const count=(share,max)=>Math.min(max,Math.round(share*(4+power*85)));


// Morphology engine: continuous material weights, with seeded individual variation.
const mix=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const fortress=Math.min(1,heavy*1.8),predator=Math.min(1,Math.min(stalker,aerial)*3.2),nebula=Math.min(1,swarm*1.8);
const floating=Math.min(1,Math.min(heavy,swarm)*3.5),ribFactor=Math.min(1,stalker*1.8);
const chaos=Math.min(1,Math.min(heavy,aerial,swarm,stalker,basic)*7);
const morphs=[['多層核',basic],['肋骨',stalker],['要塞',heavy],['穿刺',aerial],['星雲',swarm],['捕食',predator],['浮遊要塞',floating],['異形核',chaos]];
const dominant=morphs.slice().sort((a,b)=>b[1]-a[1])[0];
const asym=(rand()-.5)*(.12+chaos*.8),shift=new THREE.Vector3(asym*radius,(rand()-.5)*chaos*radius*.6,0);
core.position.add(shift);inner.position.add(shift);eye.position.add(shift);
core.scale.set(mix(1,1.35,fortress),mix(1,1.15,ribFactor),mix(1,.85,fortress));
if(fortress>.08){
 for(let i=0;i<Math.round(3+fortress*15*power);i++){
 const d=direction(),pos=point(d,radius*(.8+rand()*.65));
 const block=add(new THREE.BoxGeometry(.3+fortress*.7,.2+fortress*.45,.35+fortress*.65),i%4===0?dark:metal,pos.x,pos.y,pos.z);
 block.rotation.set(rand()*3,rand()*3,rand()*3);
 }
}
if(predator>.08){
 for(let i=0;i<Math.round(3+predator*14*power);i++){
 const a=i*Math.PI*2/(3+Math.round(predator*14*power)),side=i%2?1:-1;
 const points=[];
 for(let j=0;j<=9;j++){const t=j/9;const rr=radius*(.8+Math.sin(t*Math.PI)*(.5+predator*.7)-predator*t*.38);
 points.push(new THREE.Vector3(Math.cos(a)*rr,side*radius*(t-.45)*2.2,Math.sin(a)*rr))}
 add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),15,.035+predator*.085,5,false),i%5===0?glow:metal,0,0,0);
 }
}
if(nebula>.06){
 for(let i=0;i<Math.round(nebula*(8+power*90));i++){
 const d=direction(),dist=radius*(1.4+rand()*(1+nebula*1.6)),pos=point(d,dist);
 const shard=add(new THREE.TetrahedronGeometry(.04+rand()*.11,0),i%3===0?glow:metal,pos.x,pos.y,pos.z);
 shard.rotation.set(rand()*3,rand()*3,rand()*3);
 }
}
if(floating>.08){
 for(let i=0;i<Math.round(2+floating*12*power);i++){
 const d=direction(),pos=point(d,radius*(1.6+rand()*.8));
 const chunk=add(new THREE.DodecahedronGeometry(.16+floating*.35*rand(),0),i%3===0?glow:metal,pos.x,pos.y,pos.z);
 chunk.rotation.set(rand()*3,rand()*3,rand()*3);
 }
}
if(chaos>.1){core.rotation.set(rand()*1.3,rand()*1.3,rand()*1.3);eye.position.x+=chaos*radius*.7}

// 基本素材は量に応じて中心核を多層化。ストーカー主体は他素材を肋骨状の保護フレームに変換。
const baseAmount=p.basic||0,stalkerAmount=p.stalker||0;
if(baseAmount>=80){
 const layers=Math.min(4,Math.floor(baseAmount/180)+1);
 for(let i=0;i<layers;i++){
  const shell=add(new THREE.IcosahedronGeometry(radius*(.48+i*.12),i%2?1:0),i%2?metal:dark,0,0,0);
  shell.rotation.set(rand()*2,rand()*2,rand()*2);
 }
 const heart=add(new THREE.OctahedronGeometry(radius*(.22+Math.min(.3,baseAmount/1500)),1),glow,0,0,0);
 heart.rotation.set(rand(),rand(),rand());
}
if(stalkerAmount>=90&&stalkerAmount>=Math.max(p.heavy||0,p.aerial||0,p.swarm||0)){
 const ribs=Math.min(18,Math.max(5,Math.floor(stalkerAmount/55)+Math.floor((p.heavy||0)/130)));
 const ribLength=radius*(1.6+power*.9);
 const ribMaterial=(p.heavy||0)>80?metal:dark;
 for(let i=0;i<ribs;i++){
  const a=i*Math.PI*2/ribs+(rand()-.5)*.18;
  const side=i%2===0?1:-1;
  const pts=[];
  for(let j=0;j<=12;j++){
   const t=j/12,curve=Math.sin(t*Math.PI);
   const r=radius*(.55+curve*(.7+power*.65));
   pts.push(new THREE.Vector3(Math.cos(a)*r, (t-.5)*ribLength*side,Math.sin(a)*r));
  }
  const bone=add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),22,.055+power*.07,6,false),i%4===0?glow:ribMaterial,0,0,0);
  const tip=pts[pts.length-1],point=add(new THREE.ConeGeometry(.08+power*.08,.25+power*.38,4),i%3===0?glow:metal,tip.x,tip.y,tip.z);
  point.rotation.z=side>0?Math.PI:0;
 }
 // 中心核を守る複数の肋骨を、投入した他素材に応じて装飾
 const accents=Math.min(20,Math.floor(((p.aerial||0)+(p.swarm||0)+(p.heavy||0))/40));
 for(let i=0;i<accents;i++){
  const a=rand()*Math.PI*2,y=(rand()-.5)*ribLength*.8,r=radius*(1.1+rand()*.4);
  const ornament=add(new THREE.OctahedronGeometry(.1+power*.11,0),(p.aerial||0)>(p.heavy||0)?glow:metal,Math.cos(a)*r,y,Math.sin(a)*r);
  ornament.rotation.set(rand()*3,rand()*3,rand()*3);
 }
}
for(let i=0;i<count(heavy,62);i++){const d=direction(),size=(.18+rand()*.33)*(1+power*2.1),pos=point(d,radius*(.8+rand()*.6));const armor=add(new THREE.BoxGeometry(size,size*(.5+rand()),size*(.6+rand())),i%5===0?dark:metal,pos.x,pos.y,pos.z);armor.lookAt(pos.clone().multiplyScalar(2));armor.rotateZ(rand()*Math.PI);armor.userData.cellArmor={base:armor.position.clone(),rotation:armor.rotation.clone(),direction:d.clone(),phase:rand()*6.28}}
// Absolute aerial quantity drives silhouette: 500 and 1300 must look distinctly different.
const aerialAmount=Math.max(0,Number(p.aerial)||0);
const aerialStage=Math.min(5,Math.floor(aerialAmount/350));
const aerialCount=Math.min(65,Math.round(5+Math.sqrt(aerialAmount)*1.2));
const aerialReach=Math.min(5.8,.5+Math.sqrt(aerialAmount)/17);
for(let i=0;i<aerialCount;i++){
 const d=direction(),major=i<Math.max(3,Math.round(aerialCount*.18));
 const len=(major?1.5:.55)*aerialReach*(.72+rand()*.55);
 const pos=point(d,radius*(.76+rand()*.23));
 const spike=add(new THREE.ConeGeometry((.075+power*.12)*(major?1.55:1)*(1+rand()*.6),len,4),i%5===0?glow:metal,pos.x+d.x*len*.44,pos.y+d.y*len*.44,pos.z+d.z*len*.44);
 spike.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);spike.userData.cellSpike={base:spike.position.clone(),direction:d.clone(),phase:rand()*6.28,swarmFloat:Math.min(1,swarmAmount/Math.max(250,swarmAmount+Number(p.aerial)||0))};
}
if(aerialStage>=2){
 const crown=Math.min(9,2+aerialStage*2);
 for(let i=0;i<crown;i++){
 const a=i*Math.PI*2/crown+(rand()-.5)*.18,dir=new THREE.Vector3(Math.cos(a)*.28,.95,Math.sin(a)*.28).normalize();
 const len=aerialReach*(.7+aerialStage*.24);
 const spike=add(new THREE.ConeGeometry(.16+aerialStage*.055,len,5),i%3===0?glow:metal,dir.x*(radius+len*.35),dir.y*(radius+len*.35),dir.z*(radius+len*.35));
 spike.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);spike.userData.cellSpike={base:spike.position.clone(),direction:dir.clone(),phase:rand()*6.28};
 }
}
for(let i=0;i<count(swarm,105);i++){const d=direction(),dist=radius*(1.2+rand()*(.3+power*1.6));const pos=point(d,dist);add(new THREE.IcosahedronGeometry(.035+rand()*.09+power*.025,0),i%3===0?glow:metal,pos.x,pos.y,pos.z)}
for(let i=0;i<count(stalker,27);i++){const d=direction(),len=.6+rand()*(1+power*4.5),pts=[];for(let j=0;j<=9;j++){const t=j/9;pts.push(new THREE.Vector3(d.x*(radius+len*t)+Math.sin(t*8+i)*t*.45,d.y*(radius+len*t)+Math.cos(t*7+i)*t*.45,d.z*(radius+len*t)+Math.sin(t*9+i)*t*.45))}const tube=add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),18,.035+power*.09,6,false),i%3===0?glow:dark,0,0,0)}
for(let i=0;i<Math.round(basic*(3+power*22));i++){const d=direction(),pos=point(d,radius*1.04);const plate=add(new THREE.OctahedronGeometry(.12+power*.24,0),i%4===0?glow:metal,pos.x,pos.y,pos.z);plate.scale.set(1,.3+rand(),1.1+rand()*1.7)}
// No permanent CELL rings: all aura motion comes from orbital light particles.
if(power>.55){for(let i=0;i<3+tier*2;i++){const d=direction(),pos=point(d,radius*(1.45+rand()*.5));const satellite=add(new THREE.OctahedronGeometry(.12+power*.13,0),glow,pos.x,pos.y,pos.z);satellite.rotation.set(rand()*3,rand()*3,rand()*3)}}

// Directional lance array: coherent forward-facing spikes rather than a uniform pincushion.
const forwardStage=Math.min(1,Math.max(0,(aerialAmount-120)/1800));
if(aerialAmount>=120){
 const forward=new THREE.Vector3((rand()-.5)*.35,(rand()-.5)*.28,1).normalize();
 const lanceCount=Math.min(15,Math.max(3,Math.round(Math.sqrt(aerialAmount)/4)));
 for(let i=0;i<lanceCount;i++){
  const scatter=new THREE.Vector3((rand()-.5)*.65,(rand()-.5)*.65,(rand()-.5)*.18);
  const dir=forward.clone().add(scatter.multiplyScalar(.45-forwardStage*.18)).normalize();
  const len=(1.4+forwardStage*3.6)*(i<3?1.55:.6+rand()*.55);
  const base=point(dir,radius*(.65+rand()*.28));
  const lance=add(new THREE.ConeGeometry(.09+forwardStage*.12,len,5),i%4===0?glow:metal,base.x+dir.x*len*.45,base.y+dir.y*len*.45,base.z+dir.z*len*.45);
  lance.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
 }
}
// Atomic orbit effects: multiple tilted elliptical tracks with bright orbiting particles.
const orbitAmount=(Number(p.aura)||0)+(Number(p.swarm)||0)*.65;
if(orbitAmount>=60){
 const orbitCount=Math.min(5,1+Math.floor(Math.sqrt(orbitAmount)/12));
 for(let i=0;i<orbitCount;i++){
  const pivot=new THREE.Group();group.add(pivot);
  pivot.rotation.set(rand()*Math.PI,rand()*Math.PI,rand()*Math.PI);
  const orbitRadius=radius*(1.35+i*.14+rand()*.14);
  // Invisible orbital path: only a tiny satellite and two fading light echoes.
  const ellipse=.65+rand()*.25;
  const particles=[];
  const satellitePhase=rand()*Math.PI*2;
  for(let j=0;j<3;j++){
   const mat=new THREE.MeshBasicMaterial({color:j===0?0xb6faff:0x52c5e7,transparent:true,opacity:j===0?.95:j===1?.32:.1,depthWrite:false});
   const particle=new THREE.Mesh(new THREE.IcosahedronGeometry((.038+power*.045)*(j===0?1.4:j===1?.75:.48),0),mat);
   pivot.add(particle);
   const phase=satellitePhase-j*.16;
   particle.position.set(Math.cos(phase)*orbitRadius,Math.sin(phase)*orbitRadius*ellipse,0);
   particle.userData.cellOrbitParticle={phase,radius:orbitRadius,ellipse,tail:j};
   particles.push({mesh:particle,phase,tail:j});
  }
  const speed=(.006+rand()*.009)*(i%2?-1:1);pivot.userData.cellOrbitSpeed=speed;animatedOrbits.push({pivot,particles,radius:orbitRadius,ellipse,speed});
 }
}
// Detached hovering artifacts: extend beyond the body without becoming a dense spike ball.
const hoverAmount=(Number(p.heavy)||0)*.5+(Number(p.aerial)||0)*.45+(Number(p.swarm)||0)*.65;
if(hoverAmount>=180){
 const pieces=Math.min(12,2+Math.floor(Math.sqrt(hoverAmount)/7));
 for(let i=0;i<pieces;i++){
  const directionVector=direction();
  const distance=radius*(1.4+rand()*.45);
  const position=point(directionVector,distance);
  const artifact=add(i%3===0?new THREE.OctahedronGeometry(.17+power*.18,0):new THREE.BoxGeometry(.18+power*.2,.35+power*.25,.16+power*.2),i%4===0?glow:metal,position.x,position.y,position.z);
  artifact.rotation.set(rand()*3,rand()*3,rand()*3);
  artifact.userData.hover={baseY:position.y,base:position.clone(),direction:directionVector.clone(),phase:rand()*Math.PI*2,speed:.8+rand()*1.3};
 }
}
// Mechanically articulated spike root collars, with red light channels on heartbeat CELLs.
let pulseSpikeIndex=0;
group.traverse(obj=>{
 const sp=obj.userData.cellSpike;
 if(!sp)return;
 const len=obj.geometry.parameters.height||1;
 const root=new THREE.Mesh(new THREE.CylinderGeometry(.085,.13,Math.min(.25,len*.17),6),dark);
 root.position.y=-len*.43;obj.add(root);
 if(heartbeat&&pulseSpikeIndex++<20){
  for(let segment=0;segment<3;segment++){
   const channel=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,len*.145,5),new THREE.MeshBasicMaterial({color:0xff273a,transparent:true,opacity:0,depthWrite:false}));
   channel.position.y=-len*.3+segment*len*.3;
   channel.name='cellPulseSegment'+segment;
   obj.add(channel);
  }
 }
});
// Two-tone paint begins at 500 paint units; stable seeded accent finish.
let accentLabel='';
if((Number(p.paint)||0)>=500){
 const secondIndex=(Math.floor(colorVariant*997)+3)%darkAnodized.length;
 const accentChoice=darkAnodized[secondIndex][1]===paintChoice[1]?darkAnodized[(secondIndex+1)%darkAnodized.length]:darkAnodized[secondIndex];
 const accent=metal.clone();accent.color.setHex(accentChoice[1]);
 accentLabel=' / 2色塗装 '+accentChoice[0];
 let painted=0;
 group.traverse(obj=>{if(obj.isMesh&&obj.material===metal){if((painted++%3)===1)obj.material=accent}});
}
if(cell.leviathan){
 const color=cell.leviathan.color??0xe8f5ff,count=Math.max(1,Math.min(360,cell.leviathan.count||13)),ring=radius+1.05;
 // Local -Z is forward. Each blade shares that heading; only its roll varies.
 const profile=[[-3.0,.012,.015],[-2.0,.18,.13],[-.7,.42,.24],[.55,.66,.33],[1.35,.72,.36],[1.95,.56,.29],[2.18,.28,.15],[2.23,.04,.025]];
 const verts=[],indices=[],sides=8;
 for(const [z,h,w] of profile)for(let j=0;j<sides;j++){const a=j*2*Math.PI/sides;verts.push(Math.cos(a)*w,Math.sin(a)*h,z);}
 for(let k=0;k<profile.length-1;k++)for(let j=0;j<sides;j++){const a=k*sides+j,b=k*sides+(j+1)%sides,c=b+sides,d=a+sides;indices.push(a,b,d,b,c,d);}
 for(let j=1;j<sides-1;j++){indices.push(0,j+1,j);const e=(profile.length-1)*sides;indices.push(e,e+j,e+j+1);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color,metalness:.95,roughness:.19,emissive:color,emissiveIntensity:.12,side:THREE.DoubleSide});
 const archive=cell.leviathan.archive||{},rust=Math.min(1,(archive.rustHours||0)/168);mat.color.lerp(new THREE.Color(0x82492d),rust*.85);mat.roughness=.19+rust*.7;mat.metalness=.95-rust*.65;finish325(mat,rust>.05?'corrosion':(archive.scars||[]).some(s=>s.level>=3)?'peel':(archive.scars||[]).length?'scar':'iridescent');const hull=new THREE.InstancedMesh(geo,mat,count),dummy=new THREE.Object3D();hull.name='leviathanOuterHull';hull.userData.leviathanHull=true;
 for(let i=0;i<count;i++){const a=i*2*Math.PI/count;dummy.position.set(Math.cos(a)*ring,Math.sin(a)*ring,0);dummy.rotation.set(0,0,a-Math.PI/2);dummy.scale.set(Math.min(1,Math.max(.08,2*Math.PI*ring/count/.64)),1,1);dummy.updateMatrix();hull.setMatrixAt(i,dummy.matrix);}
 hull.instanceMatrix.needsUpdate=true;group.add(hull);const scars=archive.scars||[];for(let j=0;j<Math.min(48,scars.length);j++){const sc=scars[j],a=((sc.seed||j)*.61803398875%1)*Math.PI*2;const g=new THREE.BoxGeometry(.035*sc.level,.045*sc.level,.22*sc.level);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x241916,roughness:.94}));m.position.set(Math.cos(a)*(ring+.36),Math.sin(a)*(ring+.36),.55+(j%5)*.22);m.rotation.set(0,.35,a);group.add(m);}
}
group.userData.power=power;group.userData.cellHeartbeat=Boolean(heartbeat);group.userData.cellRangedAmount=rangedAmount;group.userData.cellRangedReload=casingEject;group.userData.cellAuraSpin=auraSpin;group.userData.cellAuraSpinChance=auraSpinChance;group.userData.cellCasingChance=casingChance;group.userData.cellAerial=Math.min(1,(Number(p.aerial)||0)/Math.max(1,structureSum));camera.position.set(0,3.2,Math.max(12,5+radius*2+aerialReach*1.6));camera.lookAt(0,0,0);
info.textContent=cell.name+' / 塗装 '+paintLabel+accentLabel+(heartbeat?' / ♥ 鼓動CELL':'')+' / 骨格 '+({orb:'球状',spire:'縦長尖塔',delta:'三角翼機体',disc:'円盤',prism:'角柱',fork:'双叉',diamond:'結晶多面体'}[hull])+' / 主形態 '+dominant[0]+' / '+sum+'素材 / 形態段階 '+(tier+1)+' / 外装半径 '+radius.toFixed(2)+' / '+Object.entries(p).filter(([,v])=>v>0).map(([k,v])=>k+':'+v).join('・');
}
window.fractureBuildEquippedCell=()=>{
 const data=JSON.parse(localStorage.getItem('fracture_rebirth_v1')||'{}');
 const seed=localStorage.getItem('fracture_equipped_cell_seed');
 const chosen=(data.cells||[]).find(c=>c.recipe&&String(c.seed)===seed);
 if(!chosen)return null;
 const selected=select.value,previousTrial=trialFinish,previousMode=previewMode,previousHeartbeat=forceHeartbeat;
 trialFinish=sessionStorage.getItem('fracture_trial_finish')||'';forceHeartbeat=sessionStorage.getItem('fracture_heartbeat_test')==='1';show(chosen);
 const visual=group.clone(true);
 visual.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone()}});
 const pulse=heartbeat?{name:heartbeat.mesh.name,material:heartbeat.mat}:null;
 const redParts=[];visual.traverse(o=>{if(o.isMesh&&o.material.emissive&&o.material.emissive.getHex()===0xff001d)redParts.push(o)});
 trialFinish=previousTrial;forceHeartbeat=previousHeartbeat;
 const current=(data.cells||[]).filter(c=>c.recipe)[Number(selected)];
 if(previousMode){const recipe=Object.fromEntries(mixInputs.map(n=>[n.dataset.part,Math.max(0,Number(n.value)||0)]));show({name:'製作前・予測形態',recipe,seed:1357911})}
 else show(current||chosen);
 return {visual,redParts};
};
function refresh(){inspectSpike396=null;wrap.classList.remove('frSpikeInspect396');previewMode=false;select.disabled=false;live.textContent='投入配合の予測プレビュー';const d=JSON.parse(localStorage.getItem('fracture_rebirth_v1')||'{}');const items=(d.cells||[]).filter(c=>c.recipe);const old=select.value;select.replaceChildren();items.forEach((c,i)=>{const o=document.createElement('option');o.value=i;o.textContent=c.name;select.appendChild(o)});if(!items.length){info.textContent='外装CELLを合成すると3Dプレビューに表示されます。';show(null);return}const equipped=items.findIndex(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));select.value=old&&Number(old)<items.length?old:equipped>=0?String(equipped):String(items.length-1);show(items[Number(select.value)])}

// Before crafting, show the expected silhouette with a fixed preview seed.
// The actual synthesis still rolls a new seed and retains that identity.
const mixInputs=[...document.querySelectorAll('#frParts input[data-part]')];
let previewMode=false;
const live=document.createElement('button');live.className='frBtn alt';live.textContent='投入配合の予測プレビュー';wrap.insertBefore(live,viewport);
const trial=document.createElement('select');
trial.style.cssText='width:100%;padding:10px;background:#102736;color:#e9ffff;margin:7px 0';
trial.innerHTML='<option value="">カラー試着OFF（実際の塗装）</option>';
for(const n of ['クロームシルバー','クロームゴールド','無色クリア','レッドクリア','ブルークリア','グリーンクリア','パープルクリア','純白','漆黒','シャンパンブロンズ','アンティークブロンズ','ローズブロンズ','ガンメタブラック','ディープネイビー','ダークパープル','ワインレッド','フォレストグリーン','スモークブロンズ','ダークチタン','ミッドナイトブルー','クリムゾンレッド','エレクトリックブルー','ビビッドグリーン','ロイヤルパープル','アノダイズドゴールド']){const o=document.createElement('option');o.value=n;o.textContent=n;trial.appendChild(o)}
wrap.insertBefore(trial,viewport);
trial.onchange=()=>{trialFinish=trial.value;sessionStorage.setItem('fracture_trial_finish',trialFinish);if(previewMode)forecast();else refresh()};
const deploy=document.createElement('button');deploy.className='frBtn';deploy.textContent='この姿で出撃（試着色は出撃中のみ）';wrap.insertBefore(deploy,viewport);
deploy.onclick=()=>{const d=JSON.parse(localStorage.getItem('fracture_rebirth_v1')||'{}');const items=(d.cells||[]).filter(c=>c.recipe);const chosen=items[Number(select.value)];if(!chosen){info.textContent='まずCELLを合成してから出撃してください';return}localStorage.setItem('fracture_equipped_cell_seed',String(chosen.seed));sessionStorage.setItem('fracture_trial_finish',trialFinish);sessionStorage.setItem('fracture_heartbeat_test',forceHeartbeat?'1':'0');window.dispatchEvent(new Event('fracture-cell-equipped'));document.getElementById('frDeploy')?.click();document.getElementById('frLaunch')?.click();info.textContent='装備CELLを設定しました。出撃ボタンから開始できます。'};
const heartTest=document.createElement('button');heartTest.className='frBtn alt';heartTest.textContent='♥ 鼓動を試聴（演出テスト）';wrap.insertBefore(heartTest,viewport);heartTest.onclick=()=>{forceHeartbeat=!forceHeartbeat;sessionStorage.setItem('fracture_heartbeat_test',forceHeartbeat?'1':'0');heartTest.textContent=forceHeartbeat?'♥ 鼓動テスト中（解除）':'♥ 鼓動を試聴（演出テスト）';if(previewMode)forecast();else refresh()};
const hint=document.createElement('div');hint.className='frMuted';hint.textContent='配合で基本形態を予測。完成品の細部は合成時にランダム決定。';wrap.insertBefore(hint,viewport);
const forecast=()=>{if(!previewMode)return;const recipe=Object.fromEntries(mixInputs.map(n=>[n.dataset.part,Math.max(0,Number(n.value)||0)]));const total=Object.values(recipe).reduce((a,b)=>a+b,0);if(total===0){show(null);info.textContent='素材を入力すると形態を予測します';return}show({name:'製作前・予測形態',recipe,seed:1357911})};
live.onclick=()=>{previewMode=!previewMode;live.textContent=previewMode?'完成CELL一覧に戻る':'投入配合の予測プレビュー';select.disabled=previewMode;if(previewMode)forecast();else refresh()};
mixInputs.forEach(n=>n.addEventListener('input',forecast));

select.addEventListener('change',()=>{const d=JSON.parse(localStorage.getItem('fracture_rebirth_v1')||'{}');show((d.cells||[]).filter(c=>c.recipe)[Number(select.value)])});document.getElementById('frMix')?.addEventListener('click',()=>setTimeout(refresh,0));document.getElementById('frHome')?.addEventListener('click',refresh);window.addEventListener('fracture-cell-updated',refresh);function showSpike396(part){
 show(null);inspectSpike396=part;wrap.classList.add('frSpikeInspect396');const color=part.color??0xe8f5ff,archive=part.archive||{},rust=Math.min(1,(archive.rustHours||0)/168);
 if(part.sealed){
 const shellMat=finish325(new THREE.MeshStandardMaterial({color:0x24323b,metalness:.9,roughness:.28,emissive:0x15252b,emissiveIntensity:.3}),'obsidian');
 const capsule=new THREE.Mesh(new THREE.CapsuleGeometry(.72,1.75,6,12),shellMat);group.add(capsule);
 const seamMat=new THREE.MeshBasicMaterial({color:0x79d9e5,transparent:true,opacity:.8});
 for(const y of [-.78,.78]){const seam=new THREE.Mesh(new THREE.TorusGeometry(.725,.025,6,24),seamMat);seam.rotation.x=Math.PI/2;seam.position.y=y;group.add(seam);}
 const bandMat=new THREE.MeshStandardMaterial({color:0x52636d,metalness:.95,roughness:.3});
 for(const y of [-1.01,1.01]){const band=new THREE.Mesh(new THREE.CylinderGeometry(.68,.68,.15,12),bandMat);band.position.y=y;group.add(band);}
 }
 else{const profile=[[-3,.012,.015],[-2,.18,.13],[-.7,.42,.24],[.55,.66,.33],[1.35,.72,.36],[1.95,.56,.29],[2.18,.28,.15],[2.23,.04,.025]],verts=[],indices=[],sides=8;
 for(const [z,h,w] of profile)for(let j=0;j<sides;j++){const a=j*2*Math.PI/sides;verts.push(Math.cos(a)*w,Math.sin(a)*h,z);}
 for(let k=0;k<profile.length-1;k++)for(let j=0;j<sides;j++){const a=k*sides+j,b=k*sides+(j+1)%sides,c=b+sides,d=a+sides;indices.push(a,b,d,b,c,d);}
 for(let j=1;j<sides-1;j++){indices.push(0,j+1,j);const e=(profile.length-1)*sides;indices.push(e,e+j,e+j+1);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();const mat=new THREE.MeshStandardMaterial({color,metalness:.95-rust*.65,roughness:.19+rust*.7,side:THREE.DoubleSide,emissive:color,emissiveIntensity:.12});mat.color.lerp(new THREE.Color(0x82492d),rust*.85);finish325(mat,rust>.05?'corrosion':(archive.scars||[]).length?'scar':'iridescent');const blade=new THREE.Mesh(geo,mat);blade.rotation.x=Math.PI/2;blade.position.y=-.38;group.add(blade);}
 camera.position.set(0,2.5,10.5);camera.lookAt(0,0,0);group.rotation.set(0,.45,0);manualPitch396=0;
 info.textContent=(part.sealed?'LEGACY CAPSULE / 未開封':'LEVIATHAN SPIKE #'+String(part.seed).slice(-6))+' / サビ '+Number(archive.rustHours||0).toFixed(2)+'h / 傷 '+(archive.scars||[]).length+' / '+(archive.stored?'ARCHIVE':'WAREHOUSE');
}
window.addEventListener('fracture-sanctuary-inspect',e=>{const d=JSON.parse(localStorage.getItem('fracture_rebirth_v1')||'{}');const q=e.detail||{};if(q.spikeId!=null){const p=(d.leviathanWarehouse||[]).find(x=>String(x.id??x.uid??x.seed)===String(q.spikeId));if(p)showSpike396(p);return;}refresh();const items=(d.cells||[]).filter(c=>c.recipe),i=items.findIndex(c=>String(c.seed)===String(q.seed??localStorage.getItem('fracture_equipped_cell_seed')));if(i>=0){select.value=String(i);show(items[i]);}});
const resize=()=>{const w=viewport.clientWidth||320,h=viewport.clientHeight||290;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(viewport.clientWidth)resize()}).observe(viewport);resize();refresh();let frame=0;function animate(){requestAnimationFrame(animate);if(!window.fractureMenuOpen||document.hidden||wrap.getBoundingClientRect().width===0)return;if(++frame%2)return;if(heartbeat){const t=(frame*.016)%2.15;const beat=Math.exp(-Math.pow((t-.18)/.095,2))+.72*Math.exp(-Math.pow((t-.48)/.11,2));heartbeat.mat.emissiveIntensity=.3+beat*5;heartbeat.mesh.scale.setScalar(1+beat*.28)}if(!drag396&&performance.now()>dragUntil396){group.rotation.y+=.009;manualPitch396*=.97;}group.rotation.x=manualPitch396+Math.sin(frame*.006)*.08;for(const o of animatedOrbits){o.pivot.rotation.z+=o.speed*.35;for(const p of o.particles){p.phase+=o.speed;p.mesh.position.set(Math.cos(p.phase)*o.radius,Math.sin(p.phase)*o.radius*o.ellipse,0)}}group.traverse(o=>{const sp=o.userData.cellSpike;if(sp){const breathing=Math.sin(frame*.018+sp.phase)*.035;o.position.copy(sp.base).addScaledVector(sp.direction,breathing);o.scale.y=1+breathing*.35;
 if(heartbeat){
  const cycle=(frame*.016)%2.15;
  for(let segment=0;segment<3;segment++){
   const channel=o.getObjectByName('cellPulseSegment'+segment);
   if(!channel)continue;
   const delay=segment*.065+sp.phase*.025;
   channel.material.opacity=Math.min(1,Math.exp(-Math.pow((cycle-.18-delay)/.075,2))+.75*Math.exp(-Math.pow((cycle-.48-delay)/.08,2)));
  }
 }
}});group.children.forEach(c=>{if(c.userData.hover){const h=c.userData.hover;c.position.y=h.baseY+Math.sin(frame*.025*h.speed+h.phase)*.12;c.rotation.y+=.004}});renderer.render(scene,camera)}animate();
}