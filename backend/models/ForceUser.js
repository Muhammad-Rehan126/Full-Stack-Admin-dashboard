import mongoose from "mongoose";

const forceUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    force: {
      type: String,
      enum: ["army", "navy", "airforce"],
      default: "army",
    },
    targetPost: { type: String, required: true },
  },
  { timestamps: true }
);

const ForceUser = mongoose.model("ForceUser", forceUserSchema);
export default ForceUser;