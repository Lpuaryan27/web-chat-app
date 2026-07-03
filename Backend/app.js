import express, { urlencoded } from 'express';
import dotenv from 'dotenv';
import connectdb from './utils/init.js';
import userRoute from './route/user.route.js';
import messageRoute from './route/message.route.js';
import cors from 'cors';
import { app,server,io } from './utils/socket.js';
import notificationRoute from './route/notification.route.js';
import './utils/notificationcleanup.js';
// const app = express();
dotenv.config();
const Port = process.env.PORT || 3000;
const allowedOrigins = [
  "https://web-chat-app-tfwd.onrender.com"
];

if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
}

let corsOptions = {
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        
        const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
        
        if (isLocal || allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.some(o => origin.startsWith(o))) {
            callback(null, true);
        } else {
            callback(null, true);
        }
    },
    credentials: true,
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extendes: true}));
app.use('/user', userRoute);
app.use('/message', messageRoute);
app.use('/notification', notificationRoute);
app.get('/', (req,res)=>{
    res.send("hello you are on right");
})

// app.get('/hello',(req,res)=>{
//     res.send("heallo"); 
// })


console.log(Date.now() - 24 * 60 * 60 * 1000);
server.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
    connectdb();
});
