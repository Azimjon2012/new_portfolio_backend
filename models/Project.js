import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  github: String,
  live: String,

  // ✅ ДОБАВИЛИ
  likes: [{ type: String }],
  dislikes: [{ type: String }],
});

export default mongoose.model("Project", projectSchema);