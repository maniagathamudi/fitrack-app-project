import { useState, useEffect } from "react";
import axios from "axios";

const WorkoutPlan = () => {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    scheduled_date: ""
  });

  const token = localStorage.getItem("token");

  // FETCH PLANS
  const fetchPlans = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/workout-plans", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPlans(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // ADD PLAN ✅ FIXED
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 VALIDATION
    if (!form.title || !form.description || !form.scheduled_date) {
      alert("Please fill all fields");
      return;
    }

    try {
      const data = {
        title: form.title,
        description: form.description,
        scheduled_date: form.scheduled_date
      };

      console.log("Sending:", data); // DEBUG

      await axios.post("http://127.0.0.1:8000/workout-plans", data, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setForm({ title: "", description: "", scheduled_date: "" });
      fetchPlans();

    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert("Failed to create plan");
    }
  };

  // DELETE
  const deletePlan = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/workout-plans/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPlans();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white"
      }}
    >
      {/* TITLE */}
      <h2 style={{ marginBottom: "20px" }}>
        Workout Planner 📅
      </h2>

      {/* FORM CARD */}
      <div
        style={{
          background: "#ffffff10",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
          backdropFilter: "blur(10px)"
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            style={inputStyle}
          />

          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="date"
            value={form.scheduled_date}
            onChange={(e) =>
              setForm({ ...form, scheduled_date: e.target.value })
            }
            style={inputStyle}
          />

          <button style={btnStyle}>Add Plan</button>
        </form>
      </div>

      {/* LIST */}
      <h3 style={{ marginBottom: "15px" }}>Your Plans</h3>

      {plans.length === 0 ? (
        <p>No plans yet</p>
      ) : (
        plans.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#1e293b", // 🔥 DARK FIX
              color: "white",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div>
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <small>📅 {p.scheduled_date}</small>
            </div>

            <button
              onClick={() => deletePlan(p.id)}
              style={deleteBtn}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

// 🎨 STYLES
const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  outline: "none"
};

const btnStyle = {
  background: "#10b981",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer"
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default WorkoutPlan;