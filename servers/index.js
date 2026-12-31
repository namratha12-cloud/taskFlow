import express from "express";
import authRoutes from "./authRoutes.js";
import projectRoutes from "./projectRoutes.js";
import taskRoutes from "./taskRoutes.js";
import userRoutes from "./userRoutes.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.use("/auth", authRoutes);
router.use("/projects", protect, projectRoutes);
router.use("/tasks", protect, taskRoutes);
router.use("/users", protect, userRoutes);
export default router;
