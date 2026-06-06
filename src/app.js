import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";
// import routes from "./routes";
import {
  authRouter,
  dashboardRouter,
  projectRouter,
  userRouter,
} from "./routes/index.js";

import errorMiddleware from "./middleware/error.middleware.js";
import connectDB from "./config/database.js";

const app = express();

// Security
app.use(helmet());

// Enable CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  }),
);

// Logger
app.use(morgan("dev"));

// Compress responses
app.use(compression());

// Parse JSON
app.use(express.json());

// Parse URL Encoded Data
app.use(express.urlencoded({ extended: true }));

// Parse Cookies
app.use(cookieParser());

// Static Uploads Folder
app.use("/uploads", express.static("uploads"));

// Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Project Management API Running ",
  });
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/project", projectRouter);
app.use("/api/dashboard", dashboardRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// Global Error Handler
app.use(errorMiddleware);

export default app;
