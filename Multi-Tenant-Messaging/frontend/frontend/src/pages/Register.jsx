import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    orgName: "",
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/auth/register-org-admin", form);
    alert("Organization Created. Please Login.");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Organization Name"
        onChange={(e)=>setForm({...form, orgName:e.target.value})} />
      <input placeholder="Admin Name"
        onChange={(e)=>setForm({...form, name:e.target.value})} />
      <input placeholder="Email"
        onChange={(e)=>setForm({...form, email:e.target.value})} />
      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form, password:e.target.value})} />
      <button>Create Organization</button>
    </form>
  );
}
