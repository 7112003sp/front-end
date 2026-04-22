import { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

export default function Dashboard() {
  const [scores, setScores] = useState([]);
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);

  const token = localStorage.getItem("token");

  const BASE_URL = "https://project-k97q.onrender.com";

  const fetchScores = async () => {
    const res = await axios.get(`${BASE_URL}/api/score`, {
      headers: { authorization: token }
    });
    setScores(res.data);
  };

  const addScore = async () => {
    try {
      await axios.post(
        `${BASE_URL}/api/score/add`,
        { value },
        { headers: { authorization: token } }
      );
      fetchScores();
    } catch (err) {
      alert(
        typeof err.response?.data === "string"
          ? err.response.data
          : JSON.stringify(err.response?.data)
      );
    }
  };

  const subscribe = async () => {
    await axios.post(
      `${BASE_URL}/api/auth/subscribe`,
      {},
      { headers: { authorization: token } }
    );
    alert("Subscribed!");
  };

  const runDraw = async () => {
    const res = await axios.get(`${BASE_URL}/api/draw/run`, {
      headers: { authorization: token }
    });
    setResult(res.data);
  };

  useEffect(() => {
    fetchScores();
  }, []);

  return (
    <div className="container">
      <h2 className="title">Dashboard</h2>

      <button className="btn btn-secondary" onClick={subscribe}>
        Subscribe
      </button>

      <input
        className="input"
        placeholder="Enter score (1–45)"
        onChange={(e) => setValue(e.target.value)}
      />

      <button className="btn" onClick={addScore}>
        Add Score
      </button>

      <ul className="list">
        {scores.map((s, i) => (
          <li key={i}>{s.value}</li>
        ))}
      </ul>

      <button className="btn" onClick={runDraw}>
        Run Monthly Draw 🎯
      </button>

      {result && (
        <div className="result">
          <p><b>Draw:</b> {result.drawNumbers.join(", ")}</p>
          <p><b>Matches:</b> {result.matches}</p>
          <p><b>Prize:</b> ₹{result.prize}</p>
        </div>
      )}
    </div>
  );
}