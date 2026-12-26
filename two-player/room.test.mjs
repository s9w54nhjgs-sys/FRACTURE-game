import assert from "node:assert/strict";
import { once } from "node:events";
import { setTimeout as pause } from "node:timers/promises";
import test from "node:test";
import { WebSocket } from "ws";
import { startRoomServer } from "./server.mjs";

test("two clients join and see each other's movement while others cannot enter", {timeout:5000}, async t => {
  const {server,close}=startRoomServer();
  t.after(close);
  await once(server,"listening");
  const origin = "http://127.0.0.1:"+server.address().port;
  assert.match(await (await fetch(origin)).text(), /FRACTURE/);
  const connect = async code => {
    const ws = new WebSocket(origin.replace(/^http/,"ws")+"/play",{origin});
    const queue=[];
    ws.on("message", msg => queue.push(JSON.parse(msg)));
    await once(ws,"open");
    ws.send(JSON.stringify({type:"join",code}));
    const next = async (predicate) => {
      for(let i=0;i<100;i++) {
        const ix=queue.findIndex(predicate);
        if(ix>=0) return queue.splice(ix,1)[0];
        await pause(10);
      }
      throw new Error("Timed out waiting for room state");
    };
    return {ws,next};
  };
  const a=await connect(null);
  const {code,id:aId}=await a.next(m=>m.type==="joined");
  const b=await connect(code);
  const {id:bId}=await b.next(m=>m.type==="joined");
  assert.notEqual(aId,bId);
  const full=await connect(code);
  assert.equal((await full.next(m=>m.type==="rejected")).reason,"full");
  a.ws.send(JSON.stringify({type:"input",x:1,y:0}));
  b.ws.send(JSON.stringify({type:"input",x:0,y:1}));
  const aMoved = m=>m.type==="state" && m.players.some(p=>p.id===aId && p.x>200);
  const bMoved = m=>m.type==="state" && m.players.some(p=>p.id===bId && p.y>180);
  await Promise.all([a.next(bMoved), b.next(aMoved)]);
  const other=await connect(null);
  await other.next(m=>m.type==="joined");
  assert.equal((await other.next(m=>m.type==="state")).players.length,1);
  b.ws.close();
  await a.next(m=>m.type==="state" && m.players.length===1);
  const d=await connect(code);
  assert.equal((await d.next(m=>m.type==="joined")).id,bId);
  a.ws.close(); d.ws.close();
  await pause(70);
  const empty=await connect(code);
  assert.equal((await empty.next(m=>m.type==="rejected")).reason,"missing");
});
