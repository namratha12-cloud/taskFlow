import express from "express";
import { createProject, deleteProject, getProject, getProjects, updateProject } from "../controllers/projectController.js";

const router = express.Router();
router.route("/").post(createProject).get(getProjects);
router.route("/:id").get(getProject).put(updateProject).delete(deleteProject);
export default router;
