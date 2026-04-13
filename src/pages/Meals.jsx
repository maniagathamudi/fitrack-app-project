import { useState, useEffect } from "react";
import axios from "axios";

const Meals = () => {
  const [meals, setMeals] = useState([]);

  // 🔥 NEW SUMMARY STATE
  const [summary, setSummary] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0
  });

  const [form, setForm] = useState({
    meal_type: "",
    food_name: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: ""
  });

  const token = localStorage.getItem("token");

  // FETCH MEALS
  const fetchMeals = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/meals", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMeals(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 FETCH SUMMARY
  const fetchSummary = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/meals/summary", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMeals();
    fetchSummary(); // 🔥 added
  }, []);

  // ADD MEAL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.meal_type ||
      !form.food_name ||
      !form.calories ||
      !form.protein ||
      !form.carbs ||
      !form.fats
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/meals",
        {
          meal_type: form.meal_type,
          food_name: form.food_name,
          calories: Number(form.calories),
          protein: Number(form.protein),
          carbs: Number(form.carbs),
          fats: Number(form.fats)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setForm({
        meal_type: "",
        food_name: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: ""
      });

      fetchMeals();
      fetchSummary(); // 🔥 update summary
    } catch (err) {
      console.log(err);
      alert("Error adding meal");
    }
  };

  // DELETE MEAL
  const deleteMeal = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/meals/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchMeals();
      fetchSummary(); // 🔥 update summary
    } catch (err) {
      console.log(err);
      alert("Error deleting meal");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ marginBottom: "20px" }}>🍽️ Meal Tracker</h2>

      {/* 🔥 SUMMARY UI */}
      <div style={summaryGrid}>
        <div style={summaryCard}>🔥 {summary.calories} kcal</div>
        <div style={summaryCard}>💪 {summary.protein} g</div>
        <div style={summaryCard}>🍞 {summary.carbs} g</div>
        <div style={summaryCard}>🥑 {summary.fats} g</div>
      </div>

      {/* FORM */}
      <div style={cardStyle}>
        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            placeholder="Meal Type"
            value={form.meal_type}
            onChange={(e) =>
              setForm({ ...form, meal_type: e.target.value })
            }
            style={inputStyle}
          />

          <input
            placeholder="Food Name"
            value={form.food_name}
            onChange={(e) =>
              setForm({ ...form, food_name: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Calories"
            value={form.calories}
            onChange={(e) =>
              setForm({ ...form, calories: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Protein"
            value={form.protein}
            onChange={(e) =>
              setForm({ ...form, protein: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Carbs"
            value={form.carbs}
            onChange={(e) =>
              setForm({ ...form, carbs: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Fats"
            value={form.fats}
            onChange={(e) =>
              setForm({ ...form, fats: e.target.value })
            }
            style={inputStyle}
          />

          <button style={btnStyle}>Add Meal</button>
        </form>
      </div>

      {/* LIST */}
      <h3>Your Meals</h3>

      {meals.length === 0 ? (
        <p>No meals added yet</p>
      ) : (
        meals.map((m) => (
          <div key={m.id} style={mealCard}>
            <div>
              <h4>{m.meal_type} - {m.food_name}</h4>
              <p>🔥 {m.calories} kcal | 💪 {m.protein}g</p>
              <small>🍞 {m.carbs}g | 🥑 {m.fats}g</small>
            </div>

            <button
              onClick={() => deleteMeal(m.id)}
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

export default Meals;

//////////////////////////////////////////////////
// 🎨 STYLES
//////////////////////////////////////////////////

const containerStyle = {
  padding: "30px",
  color: "white"
};

const summaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "10px",
  marginBottom: "20px"
};

const summaryCard = {
  background: "#1e293b",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
  fontWeight: "bold"
};

const cardStyle = {
  background: "rgba(255,255,255,0.15)",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "30px",
  backdropFilter: "blur(10px)"
};

const formStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap"
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "none"
};

const btnStyle = {
  background: "#10b981",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer"
};

const mealCard = {
  background: "#ffffff",
  color: "#111",
  padding: "15px",
  borderRadius: "12px",
  marginBottom: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};