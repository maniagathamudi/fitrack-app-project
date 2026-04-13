import React, { useEffect, useState } from "react";

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({
    type: "workout",
    message: "",
    time: "",
  });

  const token = localStorage.getItem("token");

  const fetchReminders = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/reminders", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setReminders(data);
    } catch (err) {
      console.log(err);
      setReminders([]);
    }
  };

  useEffect(() => {
    if (token) fetchReminders();
  }, [token]);

  const addReminder = async () => {
    if (!form.message || !form.time) {
      alert("Fill all fields");
      return;
    }

    await fetch("http://127.0.0.1:8000/reminders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    setForm({ type: "workout", message: "", time: "" });
    fetchReminders();
  };

  const deleteReminder = async (id) => {
    await fetch(`http://127.0.0.1:8000/reminders/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchReminders();
  };

  return (
    <div style={{ padding: "30px", color: "white" }}>
      
      {/* 🔥 TITLE */}
      <h2 style={{ marginBottom: "20px" }}>⏰ Smart Reminders</h2>

      {/* ➕ FORM */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px",
          background: "rgba(255,255,255,0.1)",
          padding: "15px",
          borderRadius: "12px",
        }}
      >
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          style={inputStyle}
        >
          <option value="workout">Workout</option>
          <option value="meal">Meal</option>
          <option value="water">Water</option>
        </select>

        <input
          placeholder="Enter message..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          style={inputStyle}
        />

        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          style={inputStyle}
        />

        <button onClick={addReminder} style={addBtn}>
          ➕ Add
        </button>
      </div>

      {/* 📋 LIST */}
      {reminders.length === 0 ? (
        <p style={{ opacity: 0.7 }}>No reminders added yet</p>
      ) : (
        reminders.map((r) => (
          <div key={r.id} style={card}>
            
            <div>
              <div style={{ fontSize: "18px", fontWeight: "bold" }}>
                ⏰ {r.time}
              </div>

              <div style={{ marginTop: "5px" }}>
                📌 <b>{r.type}</b> — {r.message}
              </div>
            </div>

            <button
              onClick={() => deleteReminder(r.id)}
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

/* 🎨 STYLES */

const inputStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  outline: "none",
};

const addBtn = {
  background: "#22c55e",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

const card = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "rgba(30, 41, 59, 0.9)",
  padding: "15px",
  marginBottom: "12px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

export default Reminders;