import Task from "../models/Task.js";
import Project from "../models/Project.js";
import { AppError } from "../utils/AppError.js";

async function ownedTask(id, userId) {
  const task = await Task.findOne({ _id: id, userId });
  if (!task) throw new AppError("Task not found", 404);
  return task;
}

async function validateProject(projectId, userId) {
  if (!projectId) return;
  const exists = await Project.exists({ _id: projectId, userId });
  if (!exists) throw new AppError("Project not found", 404);
}

export async function createTask(req, res) {
  await validateProject(req.body.projectId, req.user._id);
  const task = await Task.create({ ...req.body, userId: req.user._id });
  res.status(201).json({ success: true, task });
}

export async function getTasks(req, res) {
  const filter = { userId: req.user._id };
  if (req.query.status) filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;
  if (req.query.projectId) filter.projectId = req.query.projectId;
  if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
  const sort = req.query.sort === "createdAt" ? { createdAt: -1 } : { dueDate: 1 };
  const tasks = await Task.find(filter).populate("projectId", "name").sort(sort);
  res.json({ success: true, tasks });
}

export async function getTask(req, res) {
  const task = await ownedTask(req.params.id, req.user._id);
  res.json({ success: true, task });
}

export async function updateTask(req, res) {
  const task = await ownedTask(req.params.id, req.user._id);
  await validateProject(req.body.projectId, req.user._id);
  const allowed = ["title", "description", "priority", "status", "startDate", "dueDate", "projectId"];
  for (const key of allowed) if (req.body[key] !== undefined) task[key] = req.body[key];
  await task.save();
  res.json({ success: true, task });
}

export async function deleteTask(req, res) {
  const task = await ownedTask(req.params.id, req.user._id);
  await task.deleteOne();
  res.json({ success: true, message: "Task deleted" });
}
