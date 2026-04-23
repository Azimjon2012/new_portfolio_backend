import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import projectRoutes from "./routes/projectRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ✅ CORS (разрешаем Vercel)
app.use(cors({
  origin: "*"
}));

app.use(express.json());

// routes
app.use("/projects", projectRoutes);
app.use("/auth", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ ВАЖНО: порт для Render
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});