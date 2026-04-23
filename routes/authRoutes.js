import express from "express";

const router = express.Router();

const ADMIN_EMAIL = "azimjonismoilov2012@gmail.com"; // ← поставь СВОЙ gmail

router.post("/", (req, res) => {
  const { email } = req.body;

  if (email === ADMIN_EMAIL) {
    return res.json({ role: "admin" });
  }

  res.json({ role: "user" });
});

export default router;