import jwt from "jsonwebtoken";
import Group from "../models/Group.js";
import Message from "../models/Message.js";

export const socketHandler = (io) => {

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {

    socket.on("join_group", async (groupId) => {

      const group = await Group.findOne({
        _id: groupId,
        orgId: socket.user.orgId,
        members: socket.user.userId,
      });

      if (!group) return;

      socket.join(groupId);
    });

    socket.on("send_message", async ({ groupId, text }) => {

      const group = await Group.findOne({
        _id: groupId,
        orgId: socket.user.orgId,
        members: socket.user.userId,
      });

      if (!group) return;

      const message = await Message.create({
        text,
        groupId,
        orgId: socket.user.orgId,
        senderId: socket.user.userId,
      });

      io.to(groupId).emit("receive_message", message);
    });

  });
};
