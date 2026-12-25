const $ = id => document.getElementById(id);
let codeInLink = new URLSearchParams(location.hash.slice(1)).get("room");
const dotMode = !codeInLink && new URLSearchParams(location.search).get('dot')==='1';
let dotSocket;
function connectDot(host,code) {
  const bot=dotSocket=new WebSocket(host.url);
  const current=()=>bot===dotSocket && ws===host && host.readyState===WebSocket.OPEN;
  bot.onopen=()=>{if(current())bot.send(JSON.stringify({type:'join',code}));else bot.close();};
  bot.onmessage=event=>{
    if(!current())return;
    const m=JSON.parse(event.data);
    if(m.type!=='state'||m.players.length!==2)return;
    const you=m.players.find(p=>p.id===me),dot=m.players.find(p=>p.id!==me);
    if(!you||!dot||bot.bufferedAmount>1024)return;
    const angle=performance.now()/900;
    const x=Math.max(22,Math.min(618,you.x+70*Math.cos(angle)))-dot.x;
    const y=Math.max(22,Math.min(338,you.y+70*Math.sin(angle)))-dot.y;
    const norm=Math.max(18,Math.hypot(x,y));
    bot.send(JSON.stringify({type:'input',x:x/norm,y:y/norm}));
  };
  bot.onclose=()=>{if(current())host.close();};
}
const join = $("join"), share = $("share"), status = $("status"), invite = $("invite");
const ctx = $("arena").getContext("2d");
let ws, room, me, players = [], ended = false;
const drawState = new Map();
const keys = new Map();
if (codeInLink) join.textContent = "招待された部屋に入る";
join.onclick = () => {
  if (ws && ws.readyState < WebSocket.CLOSING) return;
  join.disabled = true; ended = false;
  status.textContent = "接続中…";
  ws = new WebSocket(new URL("/play", location.href).href.replace(/^http/, "ws"));
  ws.onopen = () => ws.send(JSON.stringify({type:"join", code:room ?? codeInLink ?? null}));
  ws.onmessage = event => {
    const m = JSON.parse(event.data);
    if (m.type === "joined") {
      me = m.id; room = m.code; if(dotMode)connectDot(ws,room);else share.disabled = false;
    } else if (m.type === "state") {
      players = m.players;
      const next = dotMode ? (players.length===2?"DOT_01 • 2/2 接続中 ｜ 矢印で移動":"DOT_01 入室中…") : players.length === 2 ? "2/2 接続中。矢印またはWASDで移動。" : "1/2 接続中。招待リンクを相手に送ってね。";
      if (status.textContent !== next) status.textContent = next;
    } else if (m.type === "rejected") {
      ended = true;
      if (m.reason === "missing") { room = undefined; codeInLink = null; history.replaceState(null, "", location.pathname); }
      status.textContent = m.reason === "full" ? "部屋が満員です。" : "部屋が終了しました。新しい招待リンクを使ってね。";
    }
  };
  ws.onclose = () => {
    if(dotMode){dotSocket?.close();dotSocket=undefined;room=undefined;}
    join.disabled = false; share.disabled = true; me = null; players = []; keys.clear();
    if (!ended) status.textContent = "接続が切れました。もう一度お試しください。";
    join.textContent = room || codeInLink ? "再接続" : "部屋を作る";
  };
};
share.onclick = async () => {
  const link = new URL("/", location.href);
  link.hash = new URLSearchParams({room}).toString();
  invite.value = link.href; invite.hidden = false;
  try {
    if (navigator.share) await navigator.share({title:"FRACTURE 2人ルーム", url:link.href});
    else if (navigator.clipboard) await navigator.clipboard.writeText(link.href);
  } catch { /* The visible text field remains available. */ }
};
const mapping = {ArrowUp:"up",KeyW:"up",ArrowLeft:"left",KeyA:"left",
  ArrowDown:"down",KeyS:"down",ArrowRight:"right",KeyD:"right"};
function transmit() {
  if (!me || ws?.readyState !== WebSocket.OPEN || ws.bufferedAmount > 1024) return;
  const pressed = new Set(keys.values());
  const x = Number(pressed.has("right")) - Number(pressed.has("left"));
  const y = Number(pressed.has("down")) - Number(pressed.has("up"));
  ws.send(JSON.stringify({type:"input",x,y}));
}
addEventListener("keydown", e => {
  if (!mapping[e.code] || e.target === invite) return;
  e.preventDefault();
  if (!keys.has(e.code)) { keys.set(e.code,mapping[e.code]); transmit(); }
});
addEventListener("keyup", e => { if (keys.delete(e.code)) transmit(); });
function stop() { keys.clear(); transmit(); }
addEventListener("blur",stop); document.addEventListener("visibilitychange", () => { if(document.hidden) stop(); });
for (const button of document.querySelectorAll("[data-direction]")) {
  button.onpointerdown = e => {
    e.preventDefault(); button.setPointerCapture(e.pointerId);
    keys.set(e.pointerId,button.dataset.direction); transmit();
  };
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = e => {
    if (keys.delete(e.pointerId)) transmit();
  };
}
setInterval(transmit, 75);
function draw() {
  ctx.clearRect(0,0,640,360); ctx.strokeStyle="#1b2c47";
  for (let x=0;x<=640;x+=32) { ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,360);ctx.stroke(); }
  for (let y=0;y<=360;y+=30) { ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(640,y);ctx.stroke(); }
  for (const id of drawState.keys()) if (!players.some(p => p.id===id)) drawState.delete(id);
  for (const p of players) {
    const s=drawState.get(p.id) ?? {x:p.x,y:p.y}; drawState.set(p.id,s);
    s.x+=(p.x-s.x)*.35; s.y+=(p.y-s.y)*.35;
    ctx.fillStyle = p.id===1 ? "#60dcff" : "#dc83ff";
    ctx.beginPath();ctx.arc(s.x,s.y,13,0,2*Math.PI);ctx.fill();
    ctx.textAlign="center";ctx.font="14px system-ui";
    ctx.fillText(p.id===me ? "YOU" : dotMode?"DOT_01":"P"+p.id,s.x,s.y-18);
  }
  requestAnimationFrame(draw);
}
draw();

if(dotMode){
 share.hidden=true;
 join.textContent="DOT_01 と再接続";
 join.click();
}
