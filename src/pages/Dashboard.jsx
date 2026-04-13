import { useEffect, useState } from "react";

function Dashboard({ setNotifications }) {
  const [workouts, setWorkouts] = useState([]);
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDuration, setEditDuration] = useState("");

  const [progress, setProgress] = useState(null);

  const [streak, setStreak] = useState(0);
  const [profile, setProfile] = useState(null);

  const [aiTip, setAiTip] = useState("");

  const token = localStorage.getItem("token");

  // ==============================
  // PROFILE
  // ==============================
  useEffect(() => {
    fetch("http://127.0.0.1:8000/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUserEmail(data.user.sub))
      .catch((err) => console.log(err));
  }, [token]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("profile"));
    if (stored) setProfile(stored);
  }, []);

  // ==============================
  // FETCH WORKOUTS
  // ==============================
  const fetchWorkouts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/workouts", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      const safeData = Array.isArray(data) ? data : [];

      setWorkouts(safeData);
      localStorage.setItem("workouts", JSON.stringify(safeData));
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // FETCH PROGRESS
  // ==============================
  const fetchProgress = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/progress/today", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setProgress(data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // AI
  // ==============================
  const fetchAI = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/recommend-workouts", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setAiTip(data.message);
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // 🔥 NEW: REMINDER ALERTS
  // ==============================
  const fetchReminderAlerts = async () => {
  try {
    const res = await fetch("http://127.0.0.1:8000/reminders/check", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (data.alerts && data.alerts.length > 0) {
      setNotifications((prev) => [
        ...data.alerts.map(a => ({ message: a.message })),
        ...prev,
      ]);
    }
  } catch (err) {
    console.log(err);
  }
};

  // ==============================
  // STREAK
  // ==============================
  const calculateStreak = () => {
    const dates =
      JSON.parse(localStorage.getItem("workout_dates")) || [];

    if (dates.length === 0) return setStreak(0);

    const sorted = dates.sort();
    let currentStreak = 1;

    for (let i = sorted.length - 1; i > 0; i--) {
      const d1 = new Date(sorted[i]);
      const d2 = new Date(sorted[i - 1]);

      const diff = (d1 - d2) / (1000 * 60 * 60 * 24);

      if (diff === 1) currentStreak++;
      else break;
    }

    setStreak(currentStreak);
    localStorage.setItem("streak", currentStreak);
  };

  // ==============================
  // SMART NOTIFICATIONS (FIXED FORMAT)
  // ==============================
  const checkSmartNotifications = () => {
    const today = new Date().toISOString().split("T")[0];

    const dates =
      JSON.parse(localStorage.getItem("workout_dates")) || [];

    const goals =
      JSON.parse(localStorage.getItem("goals")) || [];

    let messages = [];

    if (!dates.includes(today)) {
      messages.push("⚠️ You missed workout today!");
    }

    if (streak >= 3) {
      messages.push(`🔥 ${streak} day streak! Keep going!`);
    }

    goals.forEach((g) => {
      if (g.deadline) {
        const diff =
          (new Date(g.deadline) - new Date()) /
          (1000 * 60 * 60 * 24);

        if (diff <= 2 && diff >= 0) {
          messages.push(`🎯 Goal "${g.goal_type}" deadline near!`);
        }
      }
    });

    if (messages.length > 0) {
      setNotifications((prev) => [
        ...messages.map((m) => ({ message: m })),
        ...prev,
      ]);
    }
  };

  // ==============================
  // INITIAL LOAD
  // ==============================
  useEffect(() => {
    fetchWorkouts();
    fetchProgress();
    calculateStreak();
    fetchAI();

    // 🔔 REMINDER CALL
    fetchReminderAlerts();

    const interval = setInterval(fetchReminderAlerts, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    checkSmartNotifications();
  }, [streak]);

  // ==============================
  // ADD WORKOUT
  // ==============================
  const addWorkout = async () => {
    if (!title || !duration) return alert("Fill all fields");

    try {
      await fetch("http://127.0.0.1:8000/workout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          exercise_name: title,
          duration: Number(duration),
        }),
      });

      const today = new Date().toISOString().split("T")[0];

      let dates =
        JSON.parse(localStorage.getItem("workout_dates")) || [];

      if (!dates.includes(today)) {
        dates.push(today);
      }

      localStorage.setItem("workout_dates", JSON.stringify(dates));

      setTitle("");
      setDuration("");

      await fetchWorkouts();
      fetchProgress();
      calculateStreak();

      // ✅ FIXED
      setNotifications((prev) => [
        { message: "Workout added 💪" },
        ...prev,
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // DELETE
  // ==============================
  const deleteWorkout = async (id) => {
    try {
      await fetch(`http://127.0.0.1:8000/workout/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      await fetchWorkouts();
      fetchProgress();

      // ✅ FIXED
      setNotifications((prev) => [
        { message: "Workout deleted ❌" },
        ...prev,
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // UPDATE
  // ==============================
  const updateWorkout = async () => {
    if (!editTitle || !editDuration)
      return alert("Fill all fields");

    try {
      await fetch(`http://127.0.0.1:8000/workout/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          exercise_name: editTitle,
          duration: Number(editDuration),
        }),
      });

      setEditingId(null);
      setEditTitle("");
      setEditDuration("");

      await fetchWorkouts();
      fetchProgress();

      // ✅ FIXED
      setNotifications((prev) => [
        { message: "Workout updated ✏️" },
        ...prev,
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // UI
  // ==============================
  return (
    <div
      style={{
        padding: "30px",
        color: "white",
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
      }}
    >
      <h1>Dashboard ✅</h1>

      <h2>
        Welcome, {profile?.name || userEmail} 👋
      </h2>

      <div
        style={{
          background: "linear-gradient(135deg, #10b981, #06b6d4)",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h3>🤖 AI Fitness Coach</h3>
        <p>{aiTip || "Loading AI suggestion..."}</p>
      </div>

      {profile && (
        <div style={{ marginTop: "10px" }}>
          <p>🎯 Goal: {profile.goal}</p>
          <p>⚖️ Weight: {profile.weight} kg</p>
        </div>
      )}

      {progress && (
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <div style={cardStyle}>
  <h3>🏋️ Workouts</h3>
  <p>{progress?.total_workouts ?? workouts.length}</p>
</div>

<div style={cardStyle}>
  <h3>🔥 Calories</h3>
  <p>
    {progress?.total_calories ??
      workouts.reduce((sum, w) => sum + (w.duration * 5 || 0), 0)}
  </p>
</div>

          <div style={cardStyle}>
            <h3>🔥 Streak</h3>
            <p>{streak} days</p>
          </div>
        </div>
      )}

      <h3 style={{ marginTop: "30px" }}>Add Workout</h3>

      <input
        placeholder="Workout title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <button onClick={addWorkout}>Add</button>

      <h3 style={{ marginTop: "20px" }}>Your Workouts</h3>

      {workouts.length === 0 ? (
  <p style={{ opacity: 0.7 }}>No workouts added</p>
) : (
  workouts.map((w) => (
    <div key={w.id} style={workoutCard}>
      
      <div>
        <div style={{ fontWeight: "bold", fontSize: "16px" }}>
          🏋️ {w.exercise_name}
        </div>

        <div style={{ marginTop: "5px", opacity: 0.8 }}>
          ⏱ {w.duration} mins
        </div>
      </div>

      <button
        onClick={() => deleteWorkout(w.id)}
        style={deleteBtn}
      >
        Delete
      </button>
    </div>
    ))
    )}
    </div>
  );
}

const cardStyle = {
  background: "white",
  color: "black",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
};
const workoutCard = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "rgba(30, 41, 59, 0.9)",
  padding: "15px",
  marginBottom: "12px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Dashboard;