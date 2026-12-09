import dotenv from "dotenv";
import dns from "node:dns";
import { createServer } from "node:http";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";
dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin:process.env.CLIENT_URL,
    //origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  },
});
// check jwt
io.use(socketAuth);

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

async function startServer() {
  await connectDB();

  server.listen(PORT,"0.0.0.0", () => {
    console.log(`Server running on Port ${PORT}`);
  });
}

startServer();
