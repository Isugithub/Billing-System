import { useState } from "react";
import api from "../api";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const res = await api.post("/auth/signup", { email, password });
      alert(res.data.msg);
    } catch (err) {
      alert(err.response?.data?.msg || err.message || "Signup failed");
    }
  };

  return (
    <div>
      <h2>Admin Signup</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password"
        onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}