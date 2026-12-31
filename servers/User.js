import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true, maxlength: 80 },
  email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, "Enter a valid email"] },
  password: { type: String, required: [true, "Password is required"], minlength: 8, select: false },
  jobTitle: { type: String, trim: true, maxlength: 80, default: "" },
  bio: { type: String, trim: true, maxlength: 300, default: "" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
