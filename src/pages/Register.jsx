import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleRegister = async () => {
    try {
      await axios.post("/api/auth/register", form);

      alert("Registered successfully!");
      window.location.href = "/";

    } catch (err) {
      alert(err.response?.data || "Register failed");
    }
  };

  return (
    <div className="container">
      <h2 className="title">Sign Up</h2>

      <input
        className="input"
        placeholder="Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button className="btn" onClick={handleRegister}>
        Sign Up
      </button>

      <p
        className="link"
        onClick={() => (window.location.href = "/")}
      >
        Already have an account? Login
      </p>
    </div>
  );
}