import express from "express";
import * as controller from "../modules/users/user.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/role.middleware.js";

const router = express.Router();

router.put("/update-profile", verifyToken, controller.updateProfile);
router.post("/", verifyToken, isAdmin, controller.createUser);

router.put("/:id", verifyToken, isAdmin, controller.updateUser);

router.get("/:id", verifyToken, controller.getUserById);

router.get("/", verifyToken, isAdmin, controller.getUsers);

export default router;
