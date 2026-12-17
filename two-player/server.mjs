import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { WebSocketServer, WebSocket } from "ws";

const page = readFileSync(new URL("./index.html", import.meta.url));
const client = readFileSync(new URL("./client.js", import.meta.url));
const tickMs = 50;
const bounds = (v, max) => Math.max(20, Math.min(max - 20, v));
const roomCode = /^[A-Za-z0-9_-]{22}$/;

export function startRoomServer({port = 0, host = "127.0.0.1"} = {}) {
  const rooms = new Map();
  const server = createServer((req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (req.method === "GET" && (req.url === "/" || req.url.startsWith("/?"))) {
      res.setHeader("Content-Type", "text/html; charset=utf-8"); res.end(page); return;
    }
    if (req.method === "GET" && req.url === "/client.js") {
      res.setHeader("Content-Type", "text/javascript; charset=utf-8"); res.end(client); return;
    }
    if (req.method === "GET" && req.url === "/health") { res.end("ok"); return; }
    res.writeHead(404).end();
  });
  const sockets = new WebSocketServer({noServer:true, maxPayload:256, perMessageDeflate:false});
  server.on("upgrade", (req, socket, head) => {
    let ok = false;
    try { ok = req.url === "/play" && new URL(req.headers.origin).host === req.headers.host; } catch {}
    if (!ok || sockets.clients.size >= 256) { socket.end("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n"); return; }
    sockets.handleUpgrade(req, socket, head, ws => sockets.emit("connection", ws));
  });
  function send(ws, message) {
    if (ws.readyState === WebSocket.OPEN && ws.bufferedAmount < 16384) ws.send(JSON.stringify(message));
  }
  sockets.on("connection", ws => {
    let code, player;
    let tokens = 40, budgetTime = Date.now();
    const deadline = setTimeout(() => ws.close(1008, "join timeout"), 5000);
    ws.on("error", () => ws.terminate());
    ws.on("message", (data, binary) => {
      const time = Date.now();
      tokens = Math.min(40, tokens + (time-budgetTime)*0.04); budgetTime = time;
      if (--tokens < 0 || binary) { ws.close(1008, "input limit"); return; }
      let m;
      try { m = JSON.parse(data.toString()); } catch { return; }
      if (!m || typeof m !== "object") return;
      if (!player) {
        if (m.type !== "join") return;
        let room;
        if (m.code === null && rooms.size < 100) {
          code = randomBytes(16).toString("base64url");
          rooms.set(code, room = new Map());
        } else if (typeof m.code === "string" && roomCode.test(m.code)) {
          code = m.code; room = rooms.get(code);
        }
        if (!room || room.size >= 2) {
          send(ws, {type:"rejected", reason:room ? "full" : "missing"}); ws.close(1000); return;
        }
        const id = room.has(1) ? 2 : 1;
        player = {id, x:id === 1 ? 200 : 440, y:180, dx:0, dy:0, last:time};
        room.set(id, {ws, player}); clearTimeout(deadline);
        send(ws, {type:"joined", code, id});
      } else if (m.type === "input" && Number.isFinite(m.x) && Number.isFinite(m.y)) {
        const norm = Math.max(1, Math.hypot(m.x, m.y));
        player.dx = m.x/norm; player.dy = m.y/norm; player.last = time;
      }
    });
    ws.on("close", () => {
      clearTimeout(deadline);
      if (!player) return;
      const room = rooms.get(code);
      room?.delete(player.id);
      if (room?.size === 0) rooms.delete(code);
    });
  });
  const ticker = setInterval(() => {
    const now = Date.now();
    for (const room of rooms.values()) {
      const out = [];
      for (const {player:p} of room.values()) {
        if (now-p.last < 350) {
          p.x = bounds(p.x + p.dx*9, 640); p.y = bounds(p.y+p.dy*9, 360);
        }
        out.push({id:p.id,x:p.x,y:p.y});
      }
      for (const {ws} of room.values()) send(ws, {type:"state", players:out});
    }
  }, tickMs);
  server.on("close", () => clearInterval(ticker));
  server.listen(port, host);
  return {server, close() { sockets.clients.forEach(ws => ws.terminate()); server.close(); }};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const {server} = startRoomServer({port:Number(process.env.PORT || 8080), host:process.env.HOST || "127.0.0.1"});
  server.on("listening", () => console.log("FRACTURE room listening on " + server.address().port));
}
