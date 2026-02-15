import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    mobile: { type: String, required: true, unique: true },
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
    name: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
