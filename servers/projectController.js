import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { AppError } from "../utils/AppError.js";

async function ownedProject(id, userId) {
  const project = await Project.findOne({ _id: id, userId });
  if (!project) throw new AppError("Project not found", 404);
  return project;
}

export async function createProject(req, res) {
  const project = await Project.create({ ...req.body, userId: req.user._id });
  res.status(201).json({ success: true, project });
}

export async function getProjects(req, res) {
  const projects = await Project.find({ userId: req.user._id }).sort({ createdAt: -1 });
  const counts = await Task.aggregate([{ $match: { userId: req.user._id } }, { $group: { _id: "$projectId", total: { $sum: 1 }, completed: { $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] } } } }]);
  const map = new Map(counts.map((item) => [String(item._id), item]));
  res.json({ success: true, projects: projects.map((project) => {
    const count = map.get(String(project._id)) || { total: 0, completed: 0 };
    return { ...project.toObject(), taskCount: count.total, completedTaskCount: count.completed };
  }) });
}

export async function getProject(req, res) {
  const project = await ownedProject(req.params.id, req.user._id);
  const tasks = await Task.find({ projectId: project._id, userId: req.user._id }).sort({ dueDate: 1 });
  res.json({ success: true, project, tasks });
}

export async function updateProject(req, res) {
  const project = await ownedProject(req.params.id, req.user._id);
  const allowed = ["name", "description", "status"];
  for (const key of allowed) if (req.body[key] !== undefined) project[key] = req.body[key];
  await project.save();
  res.json({ success: true, project });
}

export async function deleteProject(req, res) {
  const project = await ownedProject(req.params.id, req.user._id);
  await Task.deleteMany({ projectId: project._id, userId: req.user._id });
  await project.deleteOne();
  res.json({ success: true, message: "Project deleted" });
}
