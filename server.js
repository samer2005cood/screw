const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// تخلي السيرفر يقرأ الملفات اللي جوه فولدر public
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('لاعب جديد اتصل باللعبة!');
    
    // هنا هنكتب منطق اللعبة الجماعية لاحقاً
});

server.listen(3000, () => {
    console.log('السيرفر شغال على الرابط: http://localhost:3000');
});