import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
app.set("view engine", "ejs");

const server = http.createServer(app);
const io = new Server(server);
server.listen(3000, () => {
    console.log('Listening on port 3001');
});
io.on('connection', (socket) => {
    console.log("User connected", socket.id);
    socket.on("message", function (msg) {
        console.log(msg);
        socket.broadcast.emit("messageUpdate", msg);
    })
});
app.get('/', (req, res) => {
    res.render("index");
});
