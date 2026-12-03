(()=>{'use strict';
const KEY='fracture_rebirth_v1';
const abilities=[
{name:'磁界追跡',type:'追尾',desc:'金属質の追尾弾を操る。遮蔽物と回避に弱い。'},
{name:'閃光歩法',type:'機動',desc:'短距離の瞬発移動に特化する。'},
{name:'重力干渉',type:'制圧',desc:'周囲の移動経路を歪める。'},
{name:'装甲共鳴',type:'防御',desc:'被弾時に反撃の機会を作る。'},
{name:'残響射撃',type:'射撃',desc:'攻撃の軌跡に遅延衝撃を残す。'},
{name:'虚空の爪',type:'近接',desc:'近距離で連続攻撃を繰り出す。'}
];
const roll=()=>({...abilities[Math.floor(Math.random()*abilities.length)],seed:Math.floor(Math.random()*1e9)});
let data;try{data=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
if(!data||!data.ability)data={generation:1,lives:2,ability:roll(),tags:0,draws:0,bonus:null};
let decoyTags=Math.floor(Math.random()*5);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}};
save();
const css=document.createElement('style');css.textContent=`
#frMenu{position:fixed;inset:0;z-index:30;background:radial-gradient(ellipse at 75% 25%,#153e4c 0%,#08131f 55%,#05080e 100%);color:#e8fcff;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;font-family:system-ui,sans-serif}
#frMenu.frHidden{display:none}#frPanel{width:min(650px,100%);max-height:95%;overflow:auto;border:1px solid #72d7e377;background:#0b1a2ce8;border-radius:18px;padding:clamp(16px,3vw,30px);box-shadow:0 0 65px #008ba822}
#frPanel h1{letter-spacing:.28em;font-size:clamp(23px,5vw,38px);margin:0}#frPanel h2{font-size:16px;margin:15px 0 8px}
.frMuted{color:#a4bac8;font-size:12px;line-height:1.7}.frLine{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.frCard{background:#122b3b;border:1px solid #438a9b77;border-radius:12px;padding:14px;margin:10px 0}
.frBtn{background:#7ce7db;color:#09202a;border:0;border-radius:10px;padding:12px 17px;font-weight:800;font-size:14px;margin:4px;cursor:pointer}.frBtn.alt{background:#17384b;color:#d9fcff;border:1px solid #5da3ae}.frBtn:disabled{opacity:.4}
#frNotice{min-height:22px;color:#ffe0a2;font-size:12px}#frHome{position:fixed;z-index:7;top:calc(58px + env(safe-area-inset-top));right:12px;background:#102c3de0;color:#c8fffa;border:1px solid #73dcd2;border-radius:8px;padding:7px 12px;display:none;pointer-events:auto}
`;document.head.appendChild(css);
const home=document.createElement('button');home.id='frHome';home.textContent='HOME';document.body.appendChild(home);
const menu=document.createElement('div');menu.id='frMenu';menu.innerHTML='<div id="frPanel"><div class="frLine"><div><h1>FRACTURE</h1><div class="frMuted">REBIRTH PROTOCOL / 試作版</div></div><div id="frGen"></div></div><div id="frState"></div><div id="frNotice"></div><div class="frLine"><button class="frBtn" id="frDeploy">出撃する</button><button class="frBtn alt" id="frGacha">キルタグガチャ</button><button class="frBtn alt" id="frTestTags">テスト用タグ +100</button><button class="frBtn alt" id="frReset">テストデータ初期化</button></div><div class="frMuted">サンクチュアリ未実装。抽選結果・残機・タグはこのブラウザに保存。オンライン連携・課金・本番バランスは未実装。</div></div>';document.body.appendChild(menu);
let note='';
if(!Array.isArray(data.gachaHistory))data.gachaHistory=[];
function render(){data=JSON.parse(localStorage.getItem(KEY)||'null')||data;data.gachaHistory??=[];let w=document.getElementById('frLeviWarehouse');if(!w){w=document.createElement('div');w.id='frLeviWarehouse';w.className='frCard';document.getElementById('frPanel').appendChild(w);}w.replaceChildren();const fresh=JSON.parse(localStorage.getItem(KEY)||'{}');const items=fresh.leviathanWarehouse||[];w.appendChild(document.createTextNode('LEVIATHAN 倉庫 / '+items.length));for(const item of items){const btn=document.createElement('button');btn.className='frBtn alt';btn.textContent=item.sealed?'LEGACY EGG / 開封':'装着 #'+String(item.seed).slice(-6);btn.onclick=()=>{if(item.archive?.stored){alert('保管庫から倉庫へ戻してください');return;}if(item.sealed){data=JSON.parse(localStorage.getItem(KEY)||'null')||data;const egg=(data.leviathanWarehouse||[]).find(x=>x.id===item.id);if(!egg||!egg.sealed)return;egg.sealed=false;save();alert('LEVIATHAN SPIKE #'+String(egg.seed).slice(-6)+(egg.heartbeat?' / HEARTBEAT':''));render();return;}if(!confirm('保管中のトゲを現在のCELLに装着しますか？'))return;data=JSON.parse(localStorage.getItem(KEY)||'null')||data;const list=data.leviathanWarehouse||[],idx=list.findIndex(x=>x.id===item.id);if(idx<0)return;const old=(data.cells||[]).find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));if((old?.leviathan?.count||0)>=360){alert('装着上限');return;}const part=list.splice(idx,1)[0];const seed=old?.seed??Math.floor(Math.random()*1e9),c=old||{name:'CELL',recipe:{basic:1},seed};if(!old)(data.cells??=[]).push(c);c.leviathan={color:part.color,heartbeat:part.heartbeat||!!c.leviathan?.heartbeat,count:(c.leviathan?.count||0)+1,archive:c.leviathan?.archive||part.archive,parts:[...(c.leviathan?.parts||[]),part]};if(!c.name.startsWith('LEGACY CELL'))c.baseName=c.name;c.name='LEGACY CELL / LEVIATHAN #'+String(seed).slice(-4);localStorage.setItem('fracture_equipped_cell_seed',String(seed));save();window.dispatchEvent(new Event('fracture-cell-updated'));window.dispatchEvent(new Event('fracture-cell-equipped'));render();};w.appendChild(btn);}let lifeInfo=document.getElementById('frLegacyLife');if(!lifeInfo){lifeInfo=document.createElement('div');lifeInfo.id='frLegacyLife';lifeInfo.className='frCard';document.getElementById('frPanel').insertBefore(lifeInfo,document.getElementById('frNotice'));}const equipped=(data.cells||[]).find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));lifeInfo.textContent='LEGACY 生存権：'+(equipped?.leviathan?.count?'有効 / 最終残機喪失時にLEGACYを犠牲に帰還':'なし')+' ｜ 現世に喪失したLEGACY '+(data.legacyWorldDrops||[]).filter(x=>x.status!=='recovered').length+'件';document.getElementById('frGen').textContent='第 '+data.generation+' 世代';document.getElementById('frState').innerHTML='<div class="frCard"><div class="frLine"><b>現在の個性：'+data.ability.name+'</b><b>'+data.ability.type+'</b></div><div class="frMuted">'+data.ability.desc+'</div></div><div class="frLine"><span>残機：<b>'+data.lives+' / 2</b></span><span>キルタグ：<b>'+data.tags+' / 100</b></span><span>特殊抽選：<b>'+data.draws+' 回</b></span></div><div class="frCard"><b>特殊能力（試作）</b><div class="frMuted">'+(data.bonus?data.bonus.name+' / 残り使用回数 '+data.bonus.uses:'未所持')+'</div></div>';document.getElementById('frState').insertAdjacentHTML('beforeend','<div class="frCard"><b>ガチャ履歴（直近5回）</b><div class="frMuted">'+(data.gachaHistory.length?data.gachaHistory.slice(-5).reverse().map((x,i)=>'・'+x).join('<br>'):'まだ抽選していません')+'</div></div>');document.getElementById('frNotice').textContent=note;document.getElementById('frGacha').disabled=data.tags<100;window.dispatchEvent(new Event('fracture-warehouse-refresh'));}
function show(){window.fractureMenuOpen=true;menu.classList.remove('frHidden');home.style.display='none';render()}
function hide(){window.fractureMenuOpen=false;menu.classList.add('frHidden');home.style.display='block'}
document.getElementById('frDeploy').onclick=()=>{if(window.fractureMatchFinished||document.getElementById('result')?.classList.contains('show')){sessionStorage.setItem('frAutoDeploy','1');location.reload();return;}hide()};
home.onclick=show;
document.getElementById('frGacha').onclick=()=>{
 if(data.tags<100)return;
 if(data.bonus?.uses>0&&!confirm('現在の特殊能力は上書きされます。100タグを使って抽選しますか？'))return;
 data.tags-=100;data.draws++;
 const prize=abilities[Math.floor(Math.random()*abilities.length)];
 data.bonus={name:prize.name,type:prize.type,uses:3};
 data.gachaHistory.push(prize.name+'（第'+data.generation+'世代）');
 data.gachaHistory=data.gachaHistory.slice(-20);
 note='抽選結果：'+prize.name+'！ 3回分の特殊能力を獲得（戦闘使用は未実装）';
 save();render();
};
document.getElementById('frTestTags').onclick=()=>{
 if(!confirm('開発テスト専用：キルタグ100個を追加します。実際のPvP報酬ではありません。'))return;
 data.tags+=100;note='テスト用タグ +100 を付与';save();render();
};
document.getElementById('frReset').onclick=()=>{if(!confirm('試作データをすべて初期化しますか？'))return;data={generation:1,lives:2,ability:roll(),tags:0,draws:0,bonus:null,gachaHistory:[]};note='初期化しました';save();render()};
window.fractureAwardDecoyTag=()=>{const gained=decoyTags+1;data.tags+=gained;note='デコイ撃破：相手の所持タグ '+decoyTags+' 個 ＋ 本人タグ 1 個 = '+gained+' 個獲得';save();render()};
window.fractureReturnHome=()=>{document.getElementById('result')?.classList.remove('show');show();};
window.fractureActiveAbility=()=>({name:data.ability?.name,type:data.ability?.type,generation:data.generation});
window.fractureLivesRemaining=()=>{const fresh=JSON.parse(localStorage.getItem(KEY)||'{}');return Number(fresh.lives??data.lives);};
window.fractureAwardLeviathan=()=>{data=JSON.parse(localStorage.getItem(KEY)||'null')||data;data.lives++;data.leviathanCores=(data.leviathanCores||0)+1;save();note='LEVIATHAN CORE × '+data.leviathanCores+' / 残機 +1';render();};
window.fractureFuseLeviathan=(color,heartbeat=false)=>{data=JSON.parse(localStorage.getItem(KEY)||'null')||data;const old=(data.cells||[]).find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));const seed=old?.seed??Math.floor(Math.random()*1e9);const c=old||{name:'CELL',recipe:{basic:1},seed};if(!old)(data.cells??=[]).push(c);c.leviathan={color,heartbeat:heartbeat||!!c.leviathan?.heartbeat,count:Math.min(360,(c.leviathan?.count||0)+1)};if(!c.name.startsWith('LEGACY CELL'))c.baseName=c.name;c.name='LEGACY CELL / LEVIATHAN #'+String(seed).slice(-4);localStorage.setItem('fracture_equipped_cell_seed',String(seed));save();window.dispatchEvent(new Event('fracture-cell-updated'));window.dispatchEvent(new Event('fracture-cell-equipped'));note='LEGACY CELL 獲得';render();};
window.fractureHasLegacy=()=>{const d=JSON.parse(localStorage.getItem(KEY)||'{}'),c=(d.cells||[]).find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));return !!c?.leviathan?.count;};
window.fractureFinish=(success,kills,dropPosition)=>{data=JSON.parse(localStorage.getItem(KEY)||'null')||data;if(success){note='脱出成功。個性と残機は維持されます。'}else{data.lives=Math.max(0,Number(data.lives||0)-1);const c=(data.cells||[]).find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));if(data.lives<=0&&c?.leviathan?.count){(data.legacyWorldDrops??=[]).push({id:crypto.randomUUID(),seed:c.seed,legacy:JSON.parse(JSON.stringify(c.leviathan)),position:dropPosition||null,droppedAt:Date.now(),source:'sacrifice',status:'world'});delete c.leviathan;c.name=c.baseName||'CELL #'+String(c.seed).slice(-4);data.lives=1;note='LEGACY CELLを喪失して帰還。残機1。';save();window.dispatchEvent(new Event('fracture-cell-updated'));window.dispatchEvent(new Event('fracture-cell-equipped'));render();return;}if(data.lives<=0){const lost=data.tags;data.tags=0;data.generation++;data.lives=2;data.ability=roll();data.bonus=null;
// Preserve the original procedural workshop: each reincarnation receives a newly generated recipe/seed.
const parts=['basic','heavy','aerial','swarm','stalker','paint','aura'];
const recipe={};for(const part of parts)recipe[part]=Math.floor(Math.random()*9)+(Math.random()<.3?Math.floor(Math.random()*15):0);
const seed=Math.floor(Math.random()*1e9);const newCell={name:'転生CELL 第'+data.generation+'世代 #'+String(seed).slice(-4),source:'転生',recipe,seed,shape:parts.slice(0,5).sort((a,b)=>recipe[b]-recipe[a])[0],paint:recipe.paint>0,aura:recipe.aura>0};
(data.cells??=[]).push(newCell);localStorage.setItem('fracture_equipped_cell_seed',String(seed));
window.dispatchEvent(new Event('fracture-cell-updated'));window.dispatchEvent(new Event('fracture-cell-equipped'));
note='永久死亡。キルタグ '+lost+' 個を失い、第 '+data.generation+' 世代に転生しました。'}else note='死亡。残機を1つ失いました。現在の個性は維持されます。'}save();render();};
if(sessionStorage.getItem('frAutoDeploy')==='1'){sessionStorage.removeItem('frAutoDeploy');hide()}else show();
})();