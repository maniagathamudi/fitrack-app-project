import React, { useEffect, useState } from "react";

function Steps({ setNotifications = () => {} }) {
  const [steps, setSteps] = useState(0);
  const [input, setInput] = useState("");
  const [goal, setGoal] = useState(10000);

  const token = localStorage.getItem("token");

  // 📅 DAILY RESET
  useEffect(() => {
    const today = new Date().toLocaleDateString();
    const savedDate = localStorage.getItem("steps_date");

    if (savedDate !== today) {
      setSteps(0);
      localStorage.setItem("steps_date", today);
    }
  }, []);

  // 🔄 FETCH STEPS
  useEffect(() => {
    fetchSteps();
  }, []);

  const fetchSteps = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/steps", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setSteps(data.total_steps || 0);
    } catch (err) {
      console.log(err);
    }
  };

  // ➕ ADD STEPS
  const addSteps = async () => {
    if (!input) return;

    try {
      await fetch("http://127.0.0.1:8000/steps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          steps: Number(input),
        }),
      });

      setNotifications((prev) => [
        `🚶 Added ${input} steps`,
        ...prev,
      ]);

      setInput("");
      fetchSteps();
    } catch (err) {
      console.log(err);
    }
  };

  // 📊 CALCULATIONS
  const percentage = Math.min((steps / goal) * 100, 100);
  const calories = Math.floor(steps * 0.04);

  let badge = "🚶 Beginner";
  if (steps >= 10000) badge = "🏆 Goal Achiever";
  else if (steps >= 7000) badge = "🔥 Active";

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "420px",
          padding: "30px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          textAlign: "center",
          color: "white",
          boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h2>👣 Steps Tracker</h2>

        <h1 style={{ margin: "10px 0" }}>{steps} steps</h1>

        {/* 🎯 GOAL */}
        <select
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "15px",
            outline: "none",
          }}
        >
          <option value={5000}>5000</option>
          <option value={8000}>8000</option>
          <option value={10000}>10000</option>
          <option value={15000}>15000</option>
        </select>

        {/* INPUT */}
        <input
          type="number"
          placeholder="Add steps"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            marginBottom: "12px",
            fontSize: "14px",
          }}
        />

        {/* BUTTON */}
        <button
          onClick={addSteps}
          style={{
            width: "100%",
            padding: "12px",
            background: "#22c55e",
            border: "none",
            borderRadius: "8px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Add Steps
        </button>

        {/* PROGRESS */}
        <div
          style={{
            marginTop: "20px",
            height: "12px",
            background: "#ddd",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${percentage}%`,
              height: "100%",
              background: "#22c55e",
              transition: "0.3s",
            }}
          />
        </div>

        <p style={{ marginTop: "10px" }}>
          {Math.round(percentage)}% of {goal} steps goal
        </p>

        {/* 🔥 CALORIES */}
        <p style={{ marginTop: "5px" }}>🔥 Calories: {calories}</p>

        {/* 🏆 BADGE */}
        <p style={{ fontWeight: "bold" }}>{badge}</p>
      </div>
    </div>
  );
}

export default Steps;