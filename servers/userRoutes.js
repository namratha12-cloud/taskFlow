import express from "express";
import { changePassword, getProfile, updateProfile } from "../controllers/userController.js";

const router = express.Router();
router.route("/profile").get(getProfile).put(updateProfile);
router.put("/change-password", changePassword);
export default router;
