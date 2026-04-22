import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "https://project-k97q.onrender.com/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";

    } catch (err) {
      alert(
        typeof err.response?.data === "string"
          ? err.response.data
          : JSON.stringify(err.response?.data)
      );
    }
  };

  return (
    <div className="container">
      <h2 className="title">Login</h2>

      <input
        className="input"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn" onClick={handleLogin}>
        Login
      </button>

      <p
        className="link"
        onClick={() => (window.location.href = "/register")}
      >
        Don't have an account? Sign Up
      </p>
    </div>
  );
}