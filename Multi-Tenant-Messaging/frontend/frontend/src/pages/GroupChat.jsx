import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMessages, addMessage } from "../features/messages/messageSlice";
import { connectSocket } from "../socket/socket";
import { useParams } from "react-router-dom";

export default function GroupChat() {
  const { groupId } = useParams();
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.messages.list);
  const token = localStorage.getItem("token");

  const [socket, setSocket] = useState(null);
  const [text, setText] = useState("");

  useEffect(() => {
    dispatch(fetchMessages(groupId));

    const s = connectSocket(token);
    s.emit("join_group", groupId);

    s.on("receive_message", (msg) => {
      dispatch(addMessage(msg));
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, [groupId]);

  const sendMessage = () => {
    socket.emit("send_message", { groupId, text });
    setText("");
  };

  return (
    <div>
      {messages.map((m) => (
        <div key={m._id}>{m.text}</div>
      ))}
      <input value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
