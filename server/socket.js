import { Server } from "socket.io";
import { jobProgress } from "./utils/jobStore.js";

let io;

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

            io.on("connection", (socket) => {
            console.log("Connected:", socket.id);

                    socket.on("join", (jobId) => {
            if (!jobId) return;

            socket.join(jobId);

            console.log("Joined room:", jobId);

            const state = jobProgress.get(jobId);

            if (state) {
                socket.emit("progress", state);

                if (state.progress === 100) {
                    socket.emit("done");
                }
            }
        });

            socket.on("disconnect", () => {
                console.log("Disconnected:", socket.id);
            });
        });

        return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error("Socket not initialized!");
    }

    return io;
};