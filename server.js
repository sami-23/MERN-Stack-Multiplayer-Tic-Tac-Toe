const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());

app.get('/', (req, res) => {
  res.send('MERN Stack Multiplayer Tic-Tac-Toe Server');
});

let rooms = {};

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('joinRoom', ({ roomId }) => {
    if (!rooms[roomId]) {
      rooms[roomId] = { players: 0 };
    }
    if (rooms[roomId].players < 2) {
      socket.join(roomId);
      rooms[roomId].players++;
      io.to(roomId).emit('playerJoined', { playerCount: rooms[roomId].players });
    }
  });

  socket.on('makeMove', ({ roomId, move }) => {
    socket.to(roomId).emit('moveMade', move);
  });

  socket.on('sendMessage', ({ roomId, message }) => {
    io.to(roomId).emit('receiveMessage', message);
  });

  socket.on('disconnect', () => {
    Object.keys(rooms).forEach(roomId => {
      if (rooms[roomId].players > 0) {
        rooms[roomId].players--;
        io.to(roomId).emit('playerLeft');
      }
      if (rooms[roomId].players === 0) {
        delete rooms[roomId];
      }
    });
    console.log('Client disconnected:', socket.id);
  });
});

server.listen(5000, () => {
  console.log('Server is running on port 5000');
});