import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  text: String,
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group",
  },
  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
  },
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);
