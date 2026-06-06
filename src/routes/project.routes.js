import express from "express";
import * as controller from "../modules/projects/project.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { isAdmin, isUser } from "../middleware/role.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

const router = express.Router();

router.post("/", verifyToken, isAdmin, controller.createProject);

router.put("/:id", verifyToken, isAdmin, controller.updateProject);

router.delete("/:id", verifyToken, isAdmin, controller.deleteProject);

router.get("/", verifyToken, controller.getProjectList);

router.get("/:id", verifyToken, controller.getProjectById);

router.patch("/status/:id", verifyToken, isUser, controller.updateStatus);

router.post(
  "/upload",
  verifyToken,
  upload.array("attachments", 3),
  controller.uploadFiles,
);

export default router;
