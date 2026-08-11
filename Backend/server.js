import express from "express"
import "dotenv/config"
import cors from "cors"
import http from "http"
import { connectDB } from "./library/db.js"
import userRouter from "./routes/userRoutes.js"
import messageRouter from "./routes/messageRoutes.js"
import { Server } from "socket.io"
import { log } from "console"

// server
const app=express()
const server=http.createServer(app)

// initialize socket.io server
export const io=new Server(server,{
    cors:{origin: "*"}
})

// store online users
export const userSocketMap = {}; // {userId: socketId}

// Socket.io connction handler
io.on("connection",(socket)=>{
    const userId = socket.handshake.query.userId;

    console.log("user connected",userId);

    if (userId) userSocketMap[userId]=socket.id;

    // emit online users to all connected clients
    io.emit("getOnlineUsers",Object.keys(userSocketMap));

    socket.on("disconnect",()=>{
        console.log("user disconnected",userId);
        delete userSocketMap[userId]
        io.emit("getOnlineUsers",Object.keys(userSocketMap))
        
    })
    
})

// middle ware
app.use(express.json({limit: "10mb"}))
app.use(cors())

app.use("/api/status",(req,res)=>
    res.send("server is live"))
app.use("/api/auth",userRouter)
app.use("/api/messages",messageRouter)

// connection to database
await connectDB()

if(process.env.NODE_ENV !== "production"){
    const port = process.env.PORT || 5000
server.listen(port ,()=> console.log("Server is running on "+port));

}

export default server
