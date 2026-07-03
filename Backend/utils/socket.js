import { Server} from "socket.io";
import {createServer} from 'http';
import express from 'express';
import { Socket } from "dgram";
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const server = createServer(app);

const allowedOrigins = [
  "https://web-chat-app-tfwd.onrender.com"
];

if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

const io = new Server(server,{
    cors:{
        origin: function (origin, callback) {
            if (!origin) return callback(null, true);
            
            const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
            
            if (isLocal || allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.some(o => origin.startsWith(o))) {
                callback(null, true);
            } else {
                callback(null, true);
            }
        },
        methods:['GET','POST','Get','Post'],
        credentials:true
    }
});


export function getReciverSoketId(userId){
    return userSocketMap[userId];
}

const userSocketMap = {};

io.on('connection', (socket) => {
    // console.log("User is connected: ", socket.id);
    const userId = socket.handshake.query.userId;
    if(userId){
        userSocketMap[userId] = socket.id;
    }
    socket.on('userConnected', (userData) => {
        socket.join(userData._id);
        // console.log(`User joined room: ${userData._id}`)
        socket.emit('connected', { message: 'You are now connected!' });
    });
    // socket.on('join chat',(room)=>{
    //     socket.join(room);
    //     console.log('user join: ' + room);
    // })
    socket.on('disconnect', () => {
        // console.log("User disconnected:", socket.id);
        delete userSocketMap[userId];
    });
});




export {app,server,io};
