import express from "express";
import Message from "../models/Message.js";
import Group from "../models/Group.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:groupId/messages", authMiddleware, async (req, res) => {
  const group = await Group.findOne({
    _id: req.params.groupId,
    orgId: req.user.orgId,
    members: req.user.userId,
  });

  if (!group) return res.status(403).json({ message: "Access denied" });

  const messages = await Message.find({
    groupId: group._id,
  }).sort({ createdAt: -1 }).limit(50);

  res.json(messages);
});

router.post("/:groupId/messages", authMiddleware, async (req, res) => {
  const group = await Group.findOne({
    _id: req.params.groupId,
    orgId: req.user.orgId,
    members: req.user.userId,
  });

  if (!group) return res.status(403).json({ message: "Access denied" });

  const message = await Message.create({
    text: req.body.text,
    groupId: group._id,
    orgId: req.user.orgId,
    senderId: req.user.userId,
  });

  res.json(message);
});

export default router;
