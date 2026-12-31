import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Project name is required"], trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 1000, default: "" },
  status: { type: String, enum: ["Planning", "In Progress", "On Hold", "Completed"], default: "Planning" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Project", projectSchema);
