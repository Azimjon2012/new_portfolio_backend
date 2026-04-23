import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// ✅ GET all projects
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// ✅ CREATE project
router.post("/", async (req, res) => {
  try {
    const { title, description, image, github, live } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const project = new Project({
      title,
      description,
      image,
      github,
      live,
      likes: [],
      dislikes: [],
    });

    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =======================
// 👍 LIKE (1 user = 1 like)
// =======================
router.post("/:id/like", async (req, res) => {
  try {
    const { userEmail } = req.body;

    if (!userEmail) {
      return res.status(401).send("Login required");
    }

    const project = await Project.findById(req.params.id);

    // если уже лайкнул → ничего не делаем
    if (project.likes.includes(userEmail)) {
      return res.json(project);
    }

    // убрать дизлайк если был
    project.dislikes = project.dislikes.filter(e => e !== userEmail);

    // добавить лайк
    project.likes.push(userEmail);

    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =======================
// 👎 DISLIKE
// =======================
router.post("/:id/dislike", async (req, res) => {
  try {
    const { userEmail } = req.body;

    if (!userEmail) {
      return res.status(401).send("Login required");
    }

    const project = await Project.findById(req.params.id);

    if (project.dislikes.includes(userEmail)) {
      return res.json(project);
    }

    // убрать лайк если был
    project.likes = project.likes.filter(e => e !== userEmail);

    // добавить дизлайк
    project.dislikes.push(userEmail);

    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;