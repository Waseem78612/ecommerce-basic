import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  },
  // Mongoose automatically creates and manages two fields for every document:
  //"createdAt":date Auto-added (when created)
  //"updatedAt":date Auto-updated (when modified)
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;