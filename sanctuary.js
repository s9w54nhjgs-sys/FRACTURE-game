(()=>{'use strict';
// V396: Sanctuary UI. Existing authoritative local save and crafting handlers are retained.
const KEY='fracture_rebirth_v1',read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}},el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
function init(){
 const panel=document.getElementById('frPanel'),menu=document.getElementById('frMenu');if(!panel||!menu||panel.dataset.sanctuary396)return;panel.dataset.sanctuary396='1';
 const style=el('style');style.textContent=`
#frMenu{background:#070a0e;z-index:20000;padding:max(8px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));overflow:hidden}
#frPanel[data-sanctuary396]{position:relative;display:flex;flex-direction:column;width:min(1220px,100%);height:100%;max-height:none;padding:0;overflow:hidden;border:1px solid #263942;border-radius:12px;background:radial-gradient(ellipse at 75% 30%,#19232b 0%,#0c1116 45%,#080c10 100%);box-shadow:none}
#frPanel[data-sanctuary396] h1{font-size:clamp(17px,3.3vw,30px);letter-spacing:.22em}
#frPanel[data-sanctuary396] h2{font-size:15px;font-weight:700;letter-spacing:.05em;margin:0 0 10px;color:#d5edf1}
#frPanel[data-sanctuary396] .frCard{background:#121b23e8;border:1px solid #30434d;border-radius:7px;padding:12px;margin:0 0 10px;min-width:0}
#frPanel[data-sanctuary396] .frMuted{color:#91a5ae;font-size:11px;line-height:1.6;overflow-wrap:anywhere}
#frPanel[data-sanctuary396] .frBtn{border-radius:5px;background:#9ce2e1;color:#091518;padding:9px 11px;font-size:12px;margin:3px;min-height:34px}
#frPanel[data-sanctuary396] .frBtn.alt{background:#1b2a34;color:#bcd9dd;border:1px solid #3d5660}
#frPanel[data-sanctuary396] .frBtn:disabled{opacity:.35}
#frPanel[data-sanctuary396] input,#frPanel[data-sanctuary396] select{max-width:100%;font-size:13px}
.frSHead396{padding:10px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #2a3c45;background:#080d12;flex:none}
.frSHead396 .frMark396{font:10px monospace;letter-spacing:.14em;color:#7bb3bd}
.frSStats396{display:flex;gap:14px;text-align:right;font:11px monospace;color:#a9d9dc;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.frSBody396{display:grid;grid-template-columns:152px minmax(0,1fr);flex:1;min-height:0}
.frSNav396{display:flex;flex-direction:column;gap:5px;padding:10px;border-right:1px solid #263942;background:#0b1116;overflow:auto;min-height:0}
.frSNav396 button{border:1px solid transparent;background:transparent;color:#9cb0ba;text-align:left;padding:9px 8px;border-radius:5px;cursor:pointer;font:700 11px monospace;letter-spacing:.08em;white-space:nowrap}
.frSNav396 button small{display:block;color:#647c86;font:10px system-ui;letter-spacing:0;margin-top:3px}
.frSNav396 button[aria-selected=true]{border-color:#47747f;background:#1b343d;color:#b3ffff}
.frSPages396{overflow:auto;min-height:0;overscroll-behavior:contain;padding:12px;scrollbar-width:thin;touch-action:pan-y}
.frSPage396[hidden]{display:none!important}
.frSTitle396{font:700 16px monospace;letter-spacing:.15em;color:#c4eff0;margin:0 0 5px}
.frSSub396{font-size:11px;color:#8aa0aa;margin:0 0 12px}
.frSGrid396{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin:0 0 12px}
.frSItem396{min-width:0;text-align:left;border:1px solid #354a55;background:linear-gradient(145deg,#202b33,#10171f);color:#cce6e9;border-radius:6px;padding:9px;overflow:hidden;cursor:pointer;font:inherit}
.frSItem396:hover,.frSItem396[aria-pressed=true]{border-color:#81d4d8;background:#20353c}
.frSItem396 b,.frSItem396 small{display:block;overflow-wrap:anywhere}
.frSItem396 b{font-size:12px}.frSItem396 small{font-size:10px;color:#9eafb8;line-height:1.5;margin-top:4px}
.frSGlyph396{height:42px;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse,#35505a44,transparent 68%);font-size:27px;color:var(--glyph,#96c8d1);text-shadow:0 0 12px var(--glyph,#96c8d1)}
.frSBar396{height:3px;background:#28343c;margin-top:8px;border-radius:3px;overflow:hidden}.frSBar396 i{display:block;height:100%;background:#72c2c7}
.frSRow396{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:7px 0}
.frSFoot396{flex:none;display:flex;align-items:center;gap:12px;justify-content:space-between;padding:6px 12px;border-top:1px solid #263942;background:#080e13}
#frNotice{min-height:0;flex:1;font-size:11px;overflow-wrap:anywhere}
#frPreviewViewport{height:clamp(180px,43vh,330px)!important;border:1px solid #2b4550;border-radius:6px!important;touch-action:none}
#frPreviewViewport canvas{width:100%;height:100%}
#frPreview396.frSpikeInspect396>select,#frPreview396.frSpikeInspect396>button,#frPreview396.frSpikeInspect396>div.frMuted{display:none!important}
.frSPreviewHint396{font:10px monospace;color:#7cb7c2;margin:0 0 8px}
.frSDetail396{border:1px solid #3b5661;background:#0b141b;padding:10px;border-radius:6px;margin:0 0 12px;font-size:12px}
.frSSection396{font:700 12px monospace;letter-spacing:.12em;color:#95c3cc;margin:14px 0 8px}
@media(max-width:640px){.frSBody396{display:flex;flex-direction:column}.frSNav396{flex-direction:row;flex:none;overflow-x:auto;border-right:0;border-bottom:1px solid #263942;padding:5px;gap:3px}.frSNav396 button{padding:7px 8px;font-size:10px}.frSNav396 button small{font-size:9px}.frSPages396{padding:9px;flex:1}.frSHead396{padding:8px 10px}.frSStats396{gap:6px;font-size:10px}.frSGrid396{grid-template-columns:repeat(auto-fit,minmax(105px,1fr))}}
@media(max-height:460px) and (min-width:641px){.frSHead396{padding:5px 12px}.frSNav396{padding:5px}.frSNav396 button{padding:5px 6px}.frSNav396 button small{margin-top:0}.frSPages396{padding:7px}.frSFoot396{padding:3px 8px}#frPreviewViewport{height:210px!important}}
`;document.head.appendChild(style);
 const old=[...panel.children],notice=document.getElementById('frNotice'),deploy=document.getElementById('frDeploy'),state=document.getElementById('frState'),gen=document.getElementById('frGen');
 const preview=document.getElementById('frPreview396')||document.getElementById('frPreviewViewport')?.closest('section');
 const sectionBy=id=>document.getElementById(id)?.closest('section');
 const workshop=sectionBy('frParts'),reinforce=sectionBy('frUpgradeTarget'),craft=sectionBy('cellInventory'),archive=sectionBy('frArchiveList'),shop=old.find(n=>n.querySelector('h2')?.textContent.includes('COMBAT ASSIST')),levi=document.getElementById('frLeviWarehouse'),life=document.getElementById('frLegacyLife'),dev=old.find(n=>n.tagName==='DETAILS'&&n.textContent.includes('DEV CORE CATALOG'));
 const controls=deploy?.parentElement,oldHeader=gen?.parentElement;
 const header=el('header','frSHead396'),brand=el('div');brand.append(el('h1','','FRACTURE'),el('div','frMark396','SANCTUARY // V455'));const stats=el('div','frSStats396');header.append(brand,stats);
 const body=el('div','frSBody396'),nav=el('nav','frSNav396'),pages=el('main','frSPages396');body.append(nav,pages);
 const foot=el('footer','frSFoot396'),footTag=el('span','frMuted','LOCAL PROTOTYPE');foot.append(notice,footTag);if(gen){gen.hidden=true;header.append(gen);}
 panel.append(header,body,foot);
 const defs=[['deploy','DEPLOY','出撃ゲート','現在の機体を確認し、戦場へ。'],['warehouse','WAREHOUSE','倉庫','回収素材・外装・LEGACYを管理。'],['forge','FORGE','合成工房','配合から外装を生成・追加強化。'],['archive','ARCHIVE','保管庫','貴重なLEGACYの保護・修復。'],['lab','LABORATORY','解析室','個体の履歴と所有者記録。'],['armory','ARMORY','交換所','キルタグで戦闘補助を選択。'],['race','RACE','滑空レース','チェックポイントを順番に通過してタイムを競う。']];
 const screens={},buttons={};let current='deploy',selection=null;
 for(const [id,label,jp,desc] of defs){const b=el('button','',label);b.type='button';b.append(el('small','',jp));b.setAttribute('aria-selected','false');b.onclick=()=>open(id);nav.append(b);buttons[id]=b;const p=el('section','frSPage396');p.hidden=true;p.append(el('h2','frSTitle396',label+' // '+jp),el('p','frSSub396',desc));pages.append(p);screens[id]=p;}
 const dbox=el('div','frCard'),deploySummary=el('div','frMuted');dbox.append(deploySummary);if(deploy){deploy.textContent='DEPLOY // 出撃する';dbox.append(deploy);}screens.deploy.append(dbox);if(state)screens.deploy.append(state);if(life)screens.deploy.append(life);
 const raceCards398=el('div');screens.race.append(raceCards398);const raceLink398=el('button','frBtn alt','RACE // 滑空レース');raceLink398.onclick=()=>open('race');dbox.append(raceLink398);
 const previewHost={};for(const id of ['deploy','warehouse','forge','archive','lab']){const h=el('div');h.append(el('p','frSPreviewHint396','3D DISPLAY // ドラッグで視点回転'));screens[id].append(h);previewHost[id]=h;}
 const wh=el('div'),materialGrid=el('div','frSGrid396'),cellGrid=el('div','frSGrid396'),spikeGrid=el('div','frSGrid396'),detail=el('div','frSDetail396','回収品を選択すると詳細を表示します。');
 wh.append(el('div','frSSection396','MATERIAL STOCK / 素材'),materialGrid,el('div','frSSection396','CELL / 外装'),cellGrid,el('div','frSSection396','LEGACY / 回収品'),spikeGrid,detail);screens.warehouse.insertBefore(wh,previewHost.warehouse);if(levi)screens.warehouse.append(levi);
 if(workshop)screens.forge.insertBefore(workshop,previewHost.forge);if(reinforce)screens.forge.append(reinforce);if(craft)screens.forge.append(craft);
 const archiveIntro=el('div','frCard');archiveIntro.append(el('h2','','保護システム'),el('p','frMuted','基本素材1個＝1時間。保護期限後はサビが進行します。月額保護は未接続。'));screens.archive.insertBefore(archiveIntro,previewHost.archive);if(archive)screens.archive.append(archive);
 const labList=el('div');screens.lab.insertBefore(labList,previewHost.lab);
 if(shop)screens.armory.append(shop);if(controls)screens.armory.append(controls);if(dev)screens.armory.append(dev);
 if(oldHeader)oldHeader.remove();for(const n of old){if(n.parentElement===panel&&n!==notice&&n!==header&&n!==body&&n!==foot)n.remove();}
 const labels=[['shield','SHIELD','シールド','#85e7f1','◈'],['basic','BASIC','基本素材','#a3b5bb','◇'],['heavy','HEAVY','重量キューブ','#d6a566','⬢'],['aerial','AERIAL','鋭角スパイク','#81d5ff','▲'],['swarm','SWARM','微粒子','#b1db86','⠿'],['stalker','STALKER','触手繊維','#d29bc7','≈'],['paint','PAINT','カラーペイント','#d3a2ff','✦'],['aura','AURA','オーラ粒子','#e6d491','✧']];
 const card=(name,sub,glyph,color,click)=>{const b=el('button','frSItem396');b.type='button';b.style.setProperty('--glyph',color||'#96c8d1');b.append(el('span','frSGlyph396',glyph),el('b','',name),el('small','',sub));b.onclick=click;return b;};
 const empty=(box,msg)=>box.append(el('div','frMuted',msg));
 const inspect=q=>window.dispatchEvent(new CustomEvent('fracture-sanctuary-inspect',{detail:q}));
 const revealPreview=()=>{if(preview&&previewHost[current])previewHost[current].scrollIntoView({block:'nearest',behavior:'smooth'});};
 function open(id){if(!screens[id])return;current=id;for(const [k,p] of Object.entries(screens)){p.hidden=k!==id;buttons[k].setAttribute('aria-selected',String(k===id));}if(preview&&previewHost[id])previewHost[id].append(preview);pages.scrollTop=0;if(id==='archive'||id==='lab')window.dispatchEvent(new Event('fracture-archive-refresh'));refresh();if(id==='deploy'||id==='forge')inspect({seed:localStorage.getItem('fracture_equipped_cell_seed')});else if(selection&&id==='warehouse')inspect(selection);}
 function materialDetail(k,name,n){selection=null;detail.replaceChildren(el('b','',name+' / '+k.toUpperCase()),el('p','frMuted','合計 '+n.toLocaleString('ja-JP')+' 個 ／ 1ストック1,000個 ／ '+Math.ceil(n/1000)+'ストック'));const full=Math.floor(n/1000),tail=n%1000;if(full)detail.append(el('div','frMuted','満杯ストック × '+full));if(tail)detail.append(el('div','frMuted','端数ストック '+tail+' / 1000'));if(!n)detail.append(el('div','frMuted','在庫なし'));detail.scrollIntoView({block:'nearest',behavior:'smooth'});}
 function cellDetail(c){selection={seed:c.seed};detail.replaceChildren(el('b','',c.name),el('p','frMuted','ID '+String(c.uid||c.seed)+' / 素材 '+Object.values(c.recipe||{}).reduce((a,b)=>a+(Number(b)||0),0)+' / LEGACY '+(c.leviathan?.count||0)+'本'));
 const equip=el('button','frBtn','装備する');equip.disabled=String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed');equip.onclick=()=>{const fresh=read(),item=(fresh.cells||[]).find(x=>x.recipe&&String(x.seed)===String(c.seed));if(!item)return;localStorage.setItem('fracture_equipped_cell_seed',String(item.seed));window.dispatchEvent(new Event('fracture-cell-equipped'));equip.textContent='装備中';equip.disabled=true;refresh();inspect({seed:item.seed});};detail.append(equip);inspect(selection);revealPreview();}
 function spikeDetail(x){selection={spikeId:x.id??x.uid??x.seed};detail.replaceChildren(el('b','',x.sealed?'LEGACY CAPSULE':'LEVIATHAN SPIKE #'+String(x.seed).slice(-6)),el('p','frMuted',(x.archive?.stored?'ARCHIVE / 保護中':'WAREHOUSE')+' / 傷 '+(x.archive?.scars||[]).length+' / サビ '+Number(x.archive?.rustHours||0).toFixed(2)+'h'));const go=el('button','frBtn alt','保管庫・修復');go.onclick=()=>{open('archive');inspect(selection);};detail.append(go);inspect(selection);revealPreview();}
 function labRender(d){labList.replaceChildren();const records=[...(d.leviathanWarehouse||[]).filter(x=>!x.sealed).map(x=>({x,label:'SPIKE #'+String(x.seed).slice(-6),q:{spikeId:x.id??x.uid??x.seed}})),...(d.cells||[]).filter(c=>c.leviathan?.count).map(c=>({x:c.leviathan,label:c.name,q:{seed:c.seed}}))];if(!records.length){empty(labList,'解析対象の開封済みLEGACYがありません。');return;}for(const {x,label,q} of records){const a=x.archive||{},ready=a.public||a.analysisUntil&&Date.now()>=a.analysisUntil;const n=el('div','frCard');n.append(el('b','',label),el('div','frMuted','ID '+(x.uid||'未登録')+' / '+(a.public?'PUBLIC':ready?'ANALYZED':a.analysisUntil?'ANALYZING':'UNKNOWN')));if(ready){const v=a.stats||{};n.append(el('p','frMuted','所有者 '+(a.owners||[]).length+' / 撃破 '+(v.kills||0)+' / 移動 '+Math.round(v.distance||0)+'m / 修復 '+(v.repairs||0)));const hist=el('details');hist.append(el('summary','','履歴を表示'));for(const h of a.history||[])hist.append(el('div','frMuted',new Date(h.at).toLocaleString('ja-JP')+' / '+h.event));for(const o of a.owners||[])hist.append(el('div','frMuted','OWNER / '+o.playerId+' / '+new Date(o.at).toLocaleString('ja-JP')));n.append(hist);}else n.append(el('p','frMuted',a.analysisUntil?'解析完了まで '+Math.max(0,Math.ceil((a.analysisUntil-Date.now())/60000))+' 分':'未解析・保管庫で解析開始可能'));const b=el('button','frBtn alt','3D鑑賞');b.onclick=()=>{inspect(q);revealPreview();};const g=el('button','frBtn alt','保管庫で管理');g.onclick=()=>{open('archive');inspect(q);};n.append(b,g);labList.append(n);}}
 function refresh(){const d=read(),cells=d.cells||[],spikes=d.leviathanWarehouse||[],equipped=cells.find(c=>String(c.seed)===localStorage.getItem('fracture_equipped_cell_seed'));
 stats.replaceChildren(el('span','','GEN '+(d.generation||1)),el('span','','LIFE '+(d.lives??2)),el('span','','TAG '+(d.tags||0)));
 deploySummary.textContent='CELL: '+(equipped?.name||'STANDARD')+' / CORE: '+(d.legacyCore392?.unlocked?d.legacyCore392.name:d.legacyCore392?'UNKNOWN':'NONE')+' / ASSIST: '+(d.combatAssist395||'NONE');
 if(current==='warehouse'){materialGrid.replaceChildren();cellGrid.replaceChildren();spikeGrid.replaceChildren();for(const [k,en,jp,color,glyph] of labels){const n=Math.max(0,Number(k==='shield'?d.shieldMaterials:d.parts?.[k])||0);const b=card(en,jp+' / '+n.toLocaleString('ja-JP')+'個 / '+Math.ceil(n/1000)+'枠',glyph,color,()=>materialDetail(k,jp,n));const bar=el('div','frSBar396'),fill=el('i');fill.style.width=(n?((n%1000||1000)/10):0)+'%';bar.append(fill);b.append(bar);materialGrid.append(b);}for(const c of cells.filter(c=>c.recipe)){const equippedNow=String(c.seed)===String(equipped?.seed);const b=card(c.name,(equippedNow?'装備中 / ':'')+(c.leviathan?.count?'LEGACY '+c.leviathan.count+'本':'CELL')+' / #'+String(c.seed).slice(-6),'⬡','#9ac2d0',()=>cellDetail(c));b.setAttribute('aria-pressed',String(equippedNow));cellGrid.append(b);}if(!cellGrid.children.length)empty(cellGrid,'工房でCELLを合成すると表示されます。');for(const x of spikes){const color=typeof x.color==='number'?'#'+(x.color>>>0).toString(16).padStart(6,'0').slice(-6):'#a2c3ce';spikeGrid.append(card(x.sealed?'LEGACY CAPSULE':'SPIKE #'+String(x.seed).slice(-6),x.sealed?'未開封':x.archive?.stored?'保管庫':'倉庫',x.sealed?'⬟':'◆',color,()=>spikeDetail(x)));}if(!spikeGrid.children.length)empty(spikeGrid,'回収したLEGACYがここに表示されます。');}
 if(current==='lab')labRender(d);
 if(current==='race'){raceCards398.replaceChildren();const configs=[['SKYGARDEN / RESERVOIR','下層 → 上層 → タンク全開口・中央ポータル → 渦 → 潜航艦下'],['FRACTURE / BRIDGE','侵食地帯 → BRIDGE → 爆風転送 → 柱間'],['BRIDGE / TERMINAL SLALOM','ターミナル・上層建築間の固定リングを通過'],['SKY CITY / PILLAR SLALOM','天空下層の柱とギャラリーを縫う'],['RESERVOIR / EXCAVATOR RUN','巨大タンク外周・掘削機の梁・ホイール'],['INFECTION / ASCENT','地表の棘間リング → 浮遊残骸下 → 大棘ポータル'],['SKY CITY / ANCIENT TREE RUN','古代樹内部の水の間 → 庭園 → LEVIATHAN腹側'],['PIPELINE CHAOS','精製設備・配管・鉄骨を縫う低空飛行'],['OCEAN SKIM','潜航艦東側 → 外洋高速区間 → 海岸復帰'],['FALLEN KINGDOM','浮遊岩柱の谷 → 島上空 → 垂れ根の下'],['INFECTION / DEEP DIVE','侵食中心へ急降下 → 巨大肉塊を螺旋上昇'],['VERTICAL LIMIT','高高度上昇 → 長距離急降下 → 引き起こし']];const launch=el('div','frCard');launch.append(el('h2','','RANDOM RACE'),el('p','frMuted','全12候補から最大4区間 / 目標180秒 / 最大12機 / 報酬なし'));const b=el('button','frBtn','START RANDOM CIRCUIT');b.onclick=()=>{if(!confirm('ランダム連結サーキットを開始します。現在の出撃は終了し、未帰還の回収品は失われます。'))return;sessionStorage.setItem('fracture_race_next398','random');sessionStorage.setItem('frAutoDeploy','1');location.reload();};launch.append(b);raceCards398.append(launch);for(const [name,route] of configs){const c=el('div','frCard');c.append(el('h2','',name),el('p','frMuted',route));raceCards398.append(c);}raceCards398.append(el('p','frMuted','12候補から重複なしで4区間を選択。走行時間による区間追加はなし。参加時に主要マップを先読み。紫ポータルの時間差転送は速度・順位を引き継ぐ（爆風転送を除く）。通常出撃と同じ地形・建物。敵AIは停止し、潜航艦とLEVIATHANの演出のみ維持。素材ドロップなし。シールドは被弾後2秒から毎秒10回復。HP回復なし。Bot11機・時間差転送・テスト用待機スキップあり。CORE・COMBAT ASSIST無効。ローカル試作中。'));}
 }
 for(const ev of ['fracture-cell-updated','fracture-warehouse-refresh','fracture-cell-equipped','fracture-assist-changed','fracture-archive-updated'])window.addEventListener(ev,refresh);
 window.addEventListener('fracture-sanctuary-open',()=>open('deploy'));
 document.getElementById('frHome')?.addEventListener('click',()=>open('deploy'));
 // Existing controls remain wired; hide development-only shortcuts behind a foldout.
 const devButtons=el('details','frCard');devButtons.append(el('summary','','DEV TOOLS / 開発テスト'));
 for(const id of ['frTestTags','frReset','cellMaterials','frPartsTest']){const b=document.getElementById(id);if(b)devButtons.append(b);}for(const b of [...(controls?.querySelectorAll('button')||[])])if(b.textContent.includes('DEV CORE'))devButtons.append(b);screens.armory.append(devButtons);
 if(!preview){screens.deploy.append(el('div','frMuted','3Dプレビューを読み込めませんでした。再読み込みしてください。'));}
 open('deploy');
}
if(document.readyState==='complete')init();else document.addEventListener('DOMContentLoaded',init,{once:true});
})();