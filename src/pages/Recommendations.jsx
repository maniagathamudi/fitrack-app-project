import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Recommendations() {
  const [data, setData] = useState({ recommendations: [] });

  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [intervalId, setIntervalId] = useState(null);
  const [activeWorkout, setActiveWorkout] = useState("");
  const [calories, setCalories] = useState(0);

  // ✅ NEW: DIET STATE
  const [dietPlans, setDietPlans] = useState([]);

  // 🤖 CHAT STATES
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // =============================
  // FETCH WORKOUT RECOMMENDATIONS
  // =============================
  useEffect(() => {
    fetch("http://127.0.0.1:8000/recommend-workouts", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setData(data || { recommendations: [] }))
      .catch((err) => console.log(err));
  }, [token]);

  // ✅ NEW: FETCH DIET RECOMMENDATIONS
  useEffect(() => {
    fetch("http://127.0.0.1:8000/recommend-diet", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setDietPlans(data || []))
      .catch((err) => console.log(err));
  }, [token]);

  // =============================
  // TIMER FUNCTIONS
  // =============================
  const startTimer = () => {
    if (!activeWorkout) {
      alert("⚠️ Select a workout first");
      return;
    }

    if (isRunning) return;

    setIsRunning(true);

    const id = setInterval(() => {
      setSeconds((prev) => {
        const newTime = prev + 1;
        setCalories(Math.floor(newTime * 0.5));
        return newTime;
      });
    }, 1000);

    setIntervalId(id);
  };

  const stopTimer = async () => {
    clearInterval(intervalId);
    setIsRunning(false);

    if (!activeWorkout) return;

    try {
      await fetch("http://127.0.0.1:8000/workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          exercise_name: activeWorkout.split(" - ")[0],
          duration: Math.floor(seconds / 60) || 1,
        }),
      });

      alert("🔥 Workout saved!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  const resetTimer = () => {
    clearInterval(intervalId);
    setIsRunning(false);
    setSeconds(0);
    setCalories(0);
    setActiveWorkout("");
  };

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // =============================
  // 🤖 AI CHAT FUNCTION
  // =============================
  const sendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMsg = { type: "user", text: chatInput };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("http://127.0.0.1:8000/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: chatInput,
        }),
      });

      const data = await res.json();

      const botMsg = {
        type: "bot",
        text: data?.reply || "⚠️ No response from AI",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "⚠️ Server error" },
      ]);
    }

    setChatInput("");
  };

  // =============================
  // UI
  // =============================
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
      }}
    >
      <h1>🤖 AI Recommended Workouts</h1>
      <p>{data.message}</p>

      {/* WORKOUT SUGGESTIONS */}
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "20px",
        }}
      >
        <h3>🏋️ Suggestions</h3>

        {data?.recommendations?.map((rec, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              background: "white",
              color: "black",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "10px",
            }}
          >
            <span>{rec}</span>

            <button
              onClick={() => {
                setActiveWorkout(rec);
                setSeconds(0);
                setCalories(0);
              }}
              disabled={isRunning}
              style={{
                background: isRunning ? "gray" : "#667eea",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
              }}
            >
              Add
            </button>
          </div>
        ))}
      </div>

      {/* ✅ NEW: DIET RECOMMENDATIONS */}
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "30px",
        }}
      >
        <h3>🥗 AI Diet Recommendations</h3>

        {dietPlans.map((plan) => (
          <div
            key={plan.id}
            style={{
              background: "#0f172a",
              padding: "15px",
              borderRadius: "10px",
              marginTop: "10px",
              border: "1px solid #22c55e",
            }}
          >
            <h4>{plan.title}</h4>
            <p>{plan.description}</p>
            <p>🔥 {plan.daily_calories} kcal</p>
            <p>🎯 {plan.goal_type}</p>
            <p>📅 {plan.duration} days</p>
          </div>
        ))}
      </div>

      {/* TIMER */}
      <div
        style={{
          marginTop: "30px",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))",
          backdropFilter: "blur(10px)",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
        }}
      >
        <h2>⏱ Workout Timer</h2>

        {activeWorkout && <p>🔥 Active: {activeWorkout}</p>}

        <h1>{formatTime()}</h1>
        <p>🔥 Calories: {calories}</p>

        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
      </div>

      {/* CHATBOT */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.1)",
        }}
      >
        <h3>🤖 AI Fitness Assistant</h3>

        <div style={{ height: "200px", overflowY: "auto" }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                textAlign: msg.type === "user" ? "right" : "left",
                margin: "5px 0",
              }}
            >
              <span
                style={{
                  padding: "8px",
                  borderRadius: "10px",
                  background:
                    msg.type === "user" ? "#22c55e" : "#444",
                  color: "white",
                }}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", marginTop: "10px" }}>
          <input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask anything..."
            style={{ flex: 1, padding: "10px" }}
          />

          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default Recommendations;