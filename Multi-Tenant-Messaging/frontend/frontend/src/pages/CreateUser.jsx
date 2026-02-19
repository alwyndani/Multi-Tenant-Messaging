import { useState } from "react";
import API from "../api";

export default function CreateUser() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/users", form);
    alert("User Created");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name"
        onChange={(e)=>setForm({...form, name:e.target.value})}/>
      <input placeholder="Email"
        onChange={(e)=>setForm({...form, email:e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form, password:e.target.value})}/>
      <button>Create Member</button>
    </form>
  );
}
