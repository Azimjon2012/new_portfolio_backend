import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// GET all projects
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// POST project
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
    });

    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;