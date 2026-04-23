import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import projectRoutes from "./routes/projectRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express(); // ✅ СНАЧАЛА создаём app

// middlewares
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

// routes
app.use("/projects", projectRoutes);
app.use("/auth", authRoutes); // ✅ ТЕПЕРЬ здесь

// test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});