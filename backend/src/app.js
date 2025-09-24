import express from "express";
import {createServer} from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose"
import cors from "cors";
import userRoutes from "./routes/users.routes.js"
import { connectToSocket } from "./controlloers/socketManager.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port",(process.env.PORT || 8080))
app.use(cors());
app.use(express.json({"limit" : "40kb"}));
app.use(express.urlencoded({"limit" : "40kb" , extended : true}));
app.use("/api/v1/users",userRoutes)
// app.use("/api/v2/users",newUserRoutes)

const start = async () =>{
    const connectionDb = await mongoose.connect("mongodb+srv://mongodb:mongo1234@cluster0.gpseqj1.mongodb.net/")
    console.log(`MONGO Connected DB Host : ${connectionDb.connection.host}`);
    server.listen(app.get("port"),()=>{
        console.log("App is listening on port 8080");
    })
}

start();