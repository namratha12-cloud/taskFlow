import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { AppError } from "../utils/AppError.js";

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, jobTitle: user.jobTitle, bio: user.bio, createdAt: user.createdAt };
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) throw new AppError("Name, email and password are required");
  if (password.length < 8) throw new AppError("Password must be at least 8 characters");
  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) throw new AppError("An account with this email already exists", 409);
  const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: await bcrypt.hash(password, 12) });
  res.status(201).json({ success: true, token: signToken(user._id), user: publicUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError("Email and password are required");
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError("Invalid email or password", 401);
  res.json({ success: true, token: signToken(user._id), user: publicUser(user) });
}

export async function me(req, res) {
  res.json({ success: true, user: publicUser(req.user) });
}
