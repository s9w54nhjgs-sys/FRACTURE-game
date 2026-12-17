# FRACTURE / LINK TEST

Independent two-player movement room. It does not modify the live FRACTURE client or its Pages build.

- Room creator shares the invite link; a second device opens it and taps to join.
- Arrow/WASD or on-screen arrows move the player. The server sends a shared position snapshot 20 times per second.
- Two players maximum; random invite code, no login or permanent data. The room disappears once both disconnect.
- No combat, items, matchmaking or saved state. A room code is an invitation, not identity verification.

## Test and launch
Use Node 22+. From this folder: `npm ci`, `npm test`, `npm start`. Open http://127.0.0.1:8080 in two tabs. For a phone on the same trusted network, use `HOST=0.0.0.0 npm start` and the test machine's LAN address; the invite can also be copied from the field.

For a separate internet preview, deploy this directory on a Node host that supports WebSocket upgrade, HTTPS and one persistent instance. Set HOST=0.0.0.0; the host supplies PORT. The reverse proxy must preserve the original Host so the cross-origin check matches, and routes /, /client.js and /play must share one origin. Use /health for the host health check. Do not route the existing FRACTURE production site to this server. Real iPhone Safari testing is still required.
