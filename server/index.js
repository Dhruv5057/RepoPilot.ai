
import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./MongoDB/db.js";
import { initSocket } from "./socket.js";

dotenv.config();

const app = express();

const server = http.createServer(app);
initSocket(server);

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString()
    });
});

const startServer = async () => {
    await connectDB();

    const port = 8080;

    server.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
};

startServer();