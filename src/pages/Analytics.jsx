import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
  CartesianGrid, LineChart, Line
} from "recharts";

function Analytics() {
  const [workouts, setWorkouts] = useState([]);
  const [goals, setGoals] = useState([]);
  const [dates, setDates] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [monthly, setMonthly] = useState([]);
  const [stepsData, setStepsData] = useState([]);
  const [insights, setInsights] = useState([]);
  const [predictions, setPredictions] = useState([]); // ✅ NEW

  const token = localStorage.getItem("token");

  useEffect(() => {
    loadLocalData();
    fetchStats();
    fetchStepsHistory();
  }, []);

  const loadLocalData = () => {
    try {
      const allKeys = Object.keys(localStorage);
      let foundWorkouts = [];

      allKeys.forEach((key) => {
        try {
          const data = JSON.parse(localStorage.getItem(key));
          if (Array.isArray(data) && data.length > 0) {
            if (data[0]?.title || data[0]?.duration) {
              foundWorkouts = data;
            }
          }
        } catch {}
      });

      setWorkouts(foundWorkouts);
      setGoals(JSON.parse(localStorage.getItem("goals")) || []);
      setDates(JSON.parse(localStorage.getItem("workout_dates")) || []);
    } catch {}
  };

  const fetchStats = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/progress-stats", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      setWeekly((data.weekly || []).map((v, i) => ({
        day: `Day ${i + 1}`,
        workouts: v,
      })));

      setMonthly((data.monthly || []).map((v, i) => ({
        week: `Week ${i + 1}`,
        workouts: v,
      })));
    } catch {}
  };

  const fetchStepsHistory = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/steps/history", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      const history = data.history || {};

      let formatted = Object.keys(history).map((date) => ({
        day: date.slice(5),
        steps: Number(history[date]) || 0,
      }));

      if (formatted.length <= 1) {
        const today = new Date();
        formatted = Array.from({ length: 7 }, (_, i) => {
          const d = new Date();
          d.setDate(today.getDate() - (6 - i));
          const key = d.toISOString().split("T")[0];

          return {
            day: key.slice(5),
            steps: Number(history[key]) || 0,
          };
        });
      }

      setStepsData(formatted);
      generateInsights(formatted);
      setPredictions(generatePredictions(formatted)); // ✅ NEW

    } catch {
      setStepsData([]);
    }
  };

  // ---------------- AI INSIGHTS ----------------
  const generateInsights = (data) => {
    if (!data.length) return;

    let messages = [];

    const maxDay = data.reduce((a, b) =>
      a.steps > b.steps ? a : b
    );

    const minDay = data.reduce((a, b) =>
      a.steps < b.steps ? a : b
    );

    const avg =
      data.reduce((sum, d) => sum + d.steps, 0) / data.length;

    messages.push(`🔥 Most active: ${maxDay.day}`);
    messages.push(`📉 Least active: ${minDay.day}`);

    if (maxDay.steps >= 10000)
      messages.push("🎯 Goal achieved!");

    if (avg < 5000)
      messages.push("🚶 Walk more daily");
    else
      messages.push("💪 Good consistency!");

    setInsights(messages);
  };

  // ---------------- 🔮 AI PREDICTION ----------------
  const generatePredictions = (data) => {
    if (!data.length) return [];

    const total = data.reduce((sum, d) => sum + d.steps, 0);
    const avg = total / data.length;

    const trend =
      data[data.length - 1].steps - data[0].steps;

    const predicted = Math.round(avg + trend / 2);

    let result = [];

    result.push(`📈 Tomorrow prediction: ${predicted} steps`);

    if (predicted >= 10000) {
      result.push("🔥 You may reach your goal!");
    } else {
      result.push("⚠️ Try to walk more tomorrow");
    }

    return result;
  };

  const workoutData = workouts.map((w, i) => ({
    name: w?.title || `Workout ${i + 1}`,
    duration: Number(w?.duration) || 0,
  }));

  const goalData = goals.map((g, i) => ({
    name: g?.goal_type || `Goal ${i + 1}`,
    value: Number(g?.target_value) || 1,
  }));

  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];

  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  return (
    <div style={container}>
      <h1 style={title}>Analytics 📊</h1>

      {/* CARDS */}
      <div style={cardContainer}>
        <div style={card}><p>Total Workouts</p><h2>{workouts.length}</h2></div>
        <div style={card}><p>Total Goals</p><h2>{goals.length}</h2></div>
        <div style={card}><p>Total Duration</p>
          <h2>{workoutData.reduce((s, w) => s + w.duration, 0)} mins</h2>
        </div>
      </div>

      {/* STEPS */}
      <div style={box}>
        <h3>🚶 Steps History</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={stepsData}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="day" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="steps" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* INSIGHTS */}
      <div style={box}>
        <h3>🧠 AI Insights</h3>
        {insights.map((msg, i) => (
          <p key={i} style={{ color: "#22c55e" }}>{msg}</p>
        ))}
      </div>

      {/* 🔮 PREDICTION */}
      <div style={box}>
        <h3>🔮 AI Prediction</h3>
        {predictions.map((p, i) => (
          <p key={i} style={{ color: "#f59e0b" }}>{p}</p>
        ))}
      </div>

      {/* WEEKLY */}
      <div style={box}>
        <h3>Weekly Progress</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weekly}>
          <CartesianGrid stroke="#444" />
          <XAxis dataKey="day" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Bar dataKey="workouts" fill="#6366f1" />
         </BarChart>
        </ResponsiveContainer>
      </div>

      {/* MONTHLY */}
      <div style={box}>
        <h3>Monthly Progress</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthly}>
  <CartesianGrid stroke="#444" />
  <XAxis dataKey="week" stroke="#ccc" />
  <YAxis stroke="#ccc" />
  <Tooltip />
  <Bar dataKey="workouts" fill="#22c55e" />
</BarChart>
        </ResponsiveContainer>
      </div>

      {/* WORKOUT */}
      <div style={box}>
        <h3>Workout Duration</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={workoutData}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="duration" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* PIE */}
      <div style={box}>
        <h3>Goals Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={goalData} dataKey="value" outerRadius={100}>
              {goalData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* HEATMAP */}
      <div style={box}>
        <h3>Workout Activity</h3>
        <div style={heatmap}>
          {last30Days.map((day, i) => (
            <div
              key={i}
              style={{
                ...heatBox,
                background: dates.includes(day)
                  ? "#22c55e"
                  : "#374151",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* STYLES SAME */
const container = { padding: "30px", background: "#0f172a", minHeight: "100vh" };
const title = { textAlign: "center", color: "white", marginBottom: "30px" };
const cardContainer = { display: "flex", gap: "20px" };
const card = { background: "#1e293b", color: "white", padding: "20px", borderRadius: "12px", flex: 1, textAlign: "center" };
const box = { background: "#1e293b", padding: "20px", borderRadius: "12px", marginTop: "20px" };
const heatmap = { display: "flex", flexWrap: "wrap", gap: "6px" };
const heatBox = { width: "18px", height: "18px", borderRadius: "4px" };

export default Analytics;