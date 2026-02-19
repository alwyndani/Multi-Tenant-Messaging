import express from "express";
import Group from "../models/Group.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, async (req, res) => {
  const group = await Group.create({
    name: req.body.name,
    orgId: req.user.orgId,
    createdBy: req.user.userId,
    members: [req.user.userId],
  });

  res.json(group);
});

router.get("/", authMiddleware, async (req, res) => {
  const groups = await Group.find({
    orgId: req.user.orgId,
    members: req.user.userId,
  });

  res.json(groups);
});

router.post("/:groupId/members", authMiddleware, adminOnly, async (req, res) => {
  const group = await Group.findOne({
    _id: req.params.groupId,
    orgId: req.user.orgId,
  });

  if (!group) return res.status(404).json({ message: "Group not found" });

  const user = await User.findOne({
    _id: req.body.userId,
    orgId: req.user.orgId,
  });

  if (!user) return res.status(404).json({ message: "User not found" });

if (!group.members.includes(user._id)) {
  group.members.push(user._id);
}

await group.save();

  res.json(group);
});

export default router;
