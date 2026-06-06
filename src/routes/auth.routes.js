import express from "express";
import * as controller from "../modules/auth/auth.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/login", controller.login);

router.get("/profile", verifyToken, controller.profile);

router.put("/change-password", verifyToken, controller.changePassword);

export default router;
