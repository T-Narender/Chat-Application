import {Server} from "socket.io";
import http from "http";
import express from "express";


const app = express();
const server=http.createServer(app);


const io=new Server(server, {
  cors: {
    origin:["http://localhost:5173"]
  }
});

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
} 

//used to store online users 
const userSocketMap={};

io.on("connection",(socket)=>{
  console.log("A user connected:", socket.id);

  const userId = socket.handshake.query.userId;
  if(userId) userSocketMap[userId] = socket.id;// Store the user ID and socket ID mapping 

  // it is used to send events to all connected clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    delete userSocketMap[userId]; // Remove the user from the map on disconnect
    io.emit("getOnlineUsers", Object.keys(userSocketMap)); // Emit updated online users
  });
});

export {io,app,server};