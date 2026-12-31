import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { AppError } from "../utils/AppError.js";

export async function getProfile(req, res) {
  res.json({ success: true, user: req.user });
}

export async function updateProfile(req, res) {
  const { name, jobTitle, bio } = req.body;
  if (name !== undefined && !name.trim()) throw new AppError("Name cannot be empty");
  if (name !== undefined) req.user.name = name.trim();
  if (jobTitle !== undefined) req.user.jobTitle = jobTitle.trim();
  if (bio !== undefined) req.user.bio = bio.trim();
  await req.user.save();
  res.json({ success: true, user: req.user });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) throw new AppError("Both current and new passwords are required");
  if (newPassword.length < 8) throw new AppError("New password must be at least 8 characters");
  const user = await User.findById(req.user._id).select("+password");
  if (!(await bcrypt.compare(currentPassword, user.password))) throw new AppError("Current password is incorrect", 401);
  user.password = await bcrypt.hash(newPassword, 12);
  await user.save();
  res.json({ success: true, message: "Password changed successfully" });
}
