import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Organization from "../models/Organization.js";
import User from "../models/User.js";

const router = express.Router();

router.post("/register-org-admin", async (req, res) => {
  const { orgName, name, email, password } = req.body;

  const org = await Organization.create({ name: orgName });

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "ADMIN",
    orgId: org._id,
  });

  res.json({ message: "Organization & Admin created" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({
    userId: user._id,
    orgId: user.orgId,
    role: user.role,
  }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.json({ token });
});

export default router;
