'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { WebSocketServer, WebSocket } = require('ws');

const root = __dirname;
const port = Number(process.env.PORT || 8000);
const rooms = new Map();
const allowedFiles = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/styles/main.css', 'styles/main.css'],
  ['/scripts/game.js', 'scripts/game.js']
]);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};
const allowedCars = new Set([
  'pulse_gt',
  'vortex_v8',
  'cyber_blade',
  'hyper_nova'
]);

function send(socket, message) {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  }
}

function sendError(socket, message) {
  send(socket, { type: 'error', message });
}

function serializePlayer(player) {
  return {
    id: player.id,
    name: player.name,
    carId: player.carId,
    color: player.color,
    distance: player.distance,
    x: player.x,
    speed: player.speed
  };
}

function broadcastRoom(room) {
  const players = Array.from(room.players.values(), serializePlayer);
  const update = {
    type: 'room',
    code: room.code,
    hostId: room.hostId,
    players
  };
  for (const socket of room.players.keys()) send(socket, update);
}

function leaveRoom(socket) {
  const room = socket.room;
  const player = socket.player;
  if (!room || !player) return;

  room.players.delete(socket);
  socket.room = null;
  socket.player = null;
  if (room.players.size === 0) {
    rooms.delete(room.code);
    return;
  }
  if (room.hostId === player.id) {
    room.hostId = room.players.values().next().value.id;
  }
  if (room.players.size < 2) room.started = false;
  broadcastRoom(room);
}

function makeRoomCode() {
  let code;
  do {
    code = crypto.randomBytes(4).toString('hex').slice(0, 6).toUpperCase();
  } while (rooms.has(code));
  return code;
}

function attachPlayer(socket, room, name, isHost) {
  const player = {
    id: crypto.randomUUID(),
    name: name.trim().slice(0, 20) || 'Гонщик',
    carId: 'pulse_gt',
    color: '#06b6d4',
    distance: 0,
    x: 0,
    speed: 0,
    lastStateAt: 0
  };
  if (isHost) room.hostId = player.id;
  socket.room = room;
  socket.player = player;
  room.players.set(socket, player);
  send(socket, {
    type: 'joined',
    code: room.code,
    playerId: player.id,
    host: isHost,
    players: Array.from(room.players.values(), serializePlayer)
  });
  broadcastRoom(room);
}

function sanitizeRaceState(player, rawState) {
  if (!rawState || typeof rawState !== 'object') return false;
  const distance = Number(rawState.distance);
  const x = Number(rawState.x);
  const speed = Number(rawState.speed);
  if (!Number.isFinite(distance) || !Number.isFinite(x) || !Number.isFinite(speed)) return false;

  player.name = typeof rawState.name === 'string' ? rawState.name.trim().slice(0, 20) || 'Гонщик' : player.name;
  player.carId = allowedCars.has(rawState.carId) ? rawState.carId : 'pulse_gt';
  player.color = typeof rawState.color === 'string' && /^#[0-9a-f]{6}$/i.test(rawState.color)
    ? rawState.color
    : '#06b6d4';
  player.distance = Math.max(0, Math.min(3000, distance));
  player.x = Math.max(-4.2, Math.min(4.2, x));
  player.speed = Math.max(0, Math.min(450, speed));
  return true;
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = new URL(request.url, 'http://localhost').pathname;
  } catch (error) {
    response.writeHead(400).end('Bad request');
    return;
  }
  const relativePath = allowedFiles.get(pathname);
  if (!relativePath) {
    response.writeHead(404).end('Not found');
    return;
  }

  const filePath = path.join(root, relativePath);
  fs.readFile(filePath, (error, content) => {
    if (error) {
      console.error(`Failed to read ${relativePath}:`, error);
      response.writeHead(500).end('Unable to load game');
      return;
    }
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(filePath)],
      'Cache-Control': 'no-store'
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  });
});

const webSockets = new WebSocketServer({ noServer: true, maxPayload: 4096 });

server.on('upgrade', (request, socket, head) => {
  let pathname;
  try {
    pathname = new URL(request.url, 'http://localhost').pathname;
  } catch (error) {
    socket.destroy();
    return;
  }
  const origin = request.headers.origin;
  let originHost = request.headers.host;
  try {
    if (origin) originHost = new URL(origin).host;
  } catch (error) {
    socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
    socket.destroy();
    return;
  }
  if (pathname !== '/multiplayer' || (origin && originHost !== request.headers.host)) {
    socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
    socket.destroy();
    return;
  }
  webSockets.handleUpgrade(request, socket, head, (client) => {
    webSockets.emit('connection', client, request);
  });
});

webSockets.on('connection', (socket) => {
  socket.on('message', (buffer, isBinary) => {
    if (isBinary || buffer.length > 4096) {
      sendError(socket, 'Некорректное сообщение');
      return;
    }

    let message;
    try {
      message = JSON.parse(buffer.toString());
    } catch (error) {
      sendError(socket, 'Не удалось прочитать сообщение');
      return;
    }

    if (message.type === 'create' || message.type === 'join') {
      if (socket.player) {
        sendError(socket, 'Ты уже находишься в комнате');
        return;
      }
      const name = typeof message.name === 'string' ? message.name : 'Гонщик';
      if (message.type === 'create') {
        const code = makeRoomCode();
        const room = { code, hostId: null, players: new Map(), started: false };
        rooms.set(code, room);
        attachPlayer(socket, room, name, true);
        return;
      }

      const code = typeof message.code === 'string' ? message.code.toUpperCase() : '';
      const room = rooms.get(code);
      if (!room) {
        sendError(socket, 'Комната с таким кодом не найдена');
        return;
      }
      if (room.started) {
        sendError(socket, 'Эта гонка уже началась');
        return;
      }
      if (room.players.size >= 4) {
        sendError(socket, 'В комнате уже 4 игрока');
        return;
      }
      attachPlayer(socket, room, name, false);
      return;
    }

    if (!socket.player || !socket.room) {
      sendError(socket, 'Сначала создай комнату или войди в неё');
      return;
    }

    if (message.type === 'start') {
      const room = socket.room;
      if (socket.player.id !== room.hostId) {
        sendError(socket, 'Запустить гонку может только создатель комнаты');
        return;
      }
      if (room.players.size < 2) {
        sendError(socket, 'Для сетевой гонки нужен ещё хотя бы один игрок');
        return;
      }
      room.started = true;
      for (const participant of room.players.keys()) {
        send(participant, { type: 'race-start', startAt: Date.now() + 1200 });
      }
      return;
    }

    if (message.type === 'state') {
      if (!socket.room.started) return;
      const now = Date.now();
      if (now - socket.player.lastStateAt < 80) return;
      if (!sanitizeRaceState(socket.player, message.state)) {
        sendError(socket, 'Некорректные данные гонщика');
        return;
      }
      socket.player.lastStateAt = now;
      const update = { type: 'player-state', player: serializePlayer(socket.player) };
      for (const participant of socket.room.players.keys()) {
        if (participant !== socket) send(participant, update);
      }
      return;
    }

    if (message.type === 'leave') {
      leaveRoom(socket);
      send(socket, { type: 'left' });
      return;
    }

    sendError(socket, 'Неизвестная команда');
  });

  socket.on('close', () => leaveRoom(socket));
  socket.on('error', (error) => console.error('WebSocket client error:', error.message));
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Neon Racer running on http://0.0.0.0:${port}`);
  console.log('For LAN multiplayer, share this machine’s local IP and port with other players.');
});
