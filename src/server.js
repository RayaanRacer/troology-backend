import dotenv from "dotenv";
import express from "express";
import app from "./app.js";
import connectDB from "./config/database.js";
import http from "http";
import { initializeSocket } from "./socket.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    initializeSocket(server);
    server.listen(PORT, () => {
      console.log(`
==========================================
 Server Running Successfully
 Environment : ${process.env.NODE_ENV || "development"}
 Port        : ${PORT}
==========================================
      `);
    });
  } catch (error) {
    console.error(" Failed to start server");
    console.error(error.message);
    process.exit(1);
  }
};

startServer();

// Handle Uncaught Exceptions
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err.message);
  process.exit(1);
});

// Handle Unhandled Promise Rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);

  server.close(() => {
    process.exit(1);
  });
});
