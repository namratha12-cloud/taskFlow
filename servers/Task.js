import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Task title is required"], trim: true, maxlength: 160 },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
  status: { type: String, enum: ["To Do", "In Progress", "Completed"], default: "To Do" },
  startDate: { type: Date },
  dueDate: { type: Date },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", default: null, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

taskSchema.pre("validate", function () {
  if (this.startDate && this.dueDate && this.dueDate < this.startDate) {
    throw new Error("Due date cannot be before start date");
  }
});

taskSchema.pre("save", function () {
  this.updatedAt = new Date();
});

export default mongoose.model("Task", taskSchema);
