import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { getDashboard } from "../modules/dashboard/dashboard.controller.js";

const router = express.Router();

router.get("/", verifyToken, getDashboard);

export default router;
