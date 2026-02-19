import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGroups } from "../features/groups/groupSlice";
import API from "../api";
import { Link } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const groups = useSelector((state) => state.groups.list);
  const role = useSelector((state) => state.auth.role);

  const [newGroupName, setNewGroupName] = useState("");


  useEffect(() => {
    dispatch(fetchGroups());
  }, [dispatch]);

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    await API.post("/groups", { name: newGroupName });
    setNewGroupName("");
    dispatch(fetchGroups());
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      
      <div style={{ width: "30%" }}>
        <h2>Your Groups</h2>

        {groups.map((g) => (
          <div key={g._id}>
            <Link to={`/group/${g._id}`}>{g.name}</Link>
          </div>
        ))}

        {/* 🔥 ROLE BASED RENDERING */}
        {role === "ADMIN" && (
          <div style={{ marginTop: "20px" }}>
            <h3>Create New Group</h3>
            <input
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              placeholder="Group name"
            />
            <button onClick={handleCreateGroup}>
              Create Group
            </button>
          </div>
        )}
      </div>

      <div>
        <p>Select a group to start chatting.</p>
      </div>


      <button onClick={()=>dispatch(logout())}>
  Logout
</button>

    </div>
  );
}
