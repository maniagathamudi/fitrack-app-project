
import { useState, useEffect } from "react";
import axios from "axios";

const Water = () => {
  const [water, setWater] = useState([]);
  const [quantity, setQuantity] = useState("");
  const [goal, setGoal] = useState(3000);

  const token = localStorage.getItem("token");

  const fetchWater = async () => {
    const res = await axios.get("http://127.0.0.1:8000/water", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setWater(res.data || []);
  };

  useEffect(() => {
    fetchWater();
  }, []);

  const addWater = async (qty) => {
    if (!qty) return;

    await axios.post(
      "http://127.0.0.1:8000/water",
      { quantity: Number(qty) },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setQuantity("");
    fetchWater();
  };

  const deleteWater = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/water/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchWater();
  };

  const total = water.reduce((sum, w) => sum + w.quantity, 0);
  const percent = Math.min((total / goal) * 100, 100);
  const remaining = goal - total > 0 ? goal - total : 0;

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "20px" }}>💧 Water Tracker</h2>

      {/* STATS */}
      <div style={statsRow}>
        <div style={card}><p>Total</p><h2>{total} ml</h2></div>
        <div style={card}><p>Goal</p><h2>{goal} ml</h2></div>
        <div style={card}><p>Remaining</p><h2>{remaining} ml</h2></div>
      </div>

      {/* PROGRESS */}
      <div style={progressSection}>
        <div style={circle}>
          <div style={inner}>{Math.round(percent)}%</div>
        </div>
      </div>

      {/* GOAL */}
      <div style={section}>
        <label>Set Daily Goal</label>
        <select value={goal} onChange={(e) => setGoal(Number(e.target.value))} style={input}>
          <option value={2000}>2000 ml</option>
          <option value={3000}>3000 ml</option>
          <option value={4000}>4000 ml</option>
        </select>
      </div>

      {/* QUICK */}
      <div style={section}>
        <button onClick={() => addWater(250)} style={btn}>+250</button>
        <button onClick={() => addWater(500)} style={btn}>+500</button>
        <button onClick={() => addWater(1000)} style={btn}>+1L</button>
      </div>

      {/* ADD */}
      <div style={section}>
        <input
          type="number"
          placeholder="Enter ml"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={input}
        />
        <button onClick={() => addWater(quantity)} style={btn}>
          Add Water
        </button>
      </div>

      {/* LOGS */}
      <div style={section}>
        <h3>Today's Logs</h3>

        {water.map((w) => (
          <div key={w.id} style={log}>
            💧 {w.quantity} ml
            <button onClick={() => deleteWater(w.id)} style={deleteBtn}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 🌈 BRIGHT STYLES

const container = {
  padding: "30px",
  color: "#fff"
};

const statsRow = {
  display: "flex",
  gap: "20px",
  marginBottom: "20px"
};

const card = {
  flex: 1,
  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  padding: "20px",
  borderRadius: "15px",
  color: "white",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
};

const progressSection = {
  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  padding: "30px",
  borderRadius: "20px",
  marginBottom: "20px",
  display: "flex",
  justifyContent: "center"
};

const circle = {
  width: "140px",
  height: "140px",
  borderRadius: "50%",
  background: "conic-gradient(#22c55e 0% 80%, #e5e7eb 80% 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const inner = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  background: "#fff",
  color: "#000",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold"
};

const section = {
  background: "#ffffff15",
  padding: "20px",
  borderRadius: "15px",
  marginBottom: "20px",
  backdropFilter: "blur(8px)"
};

const btn = {
  background: "#22c55e",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  marginRight: "10px",
  cursor: "pointer"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  marginRight: "10px"
};

const log = {
  background: "white",
  color: "black",
  padding: "12px",
  borderRadius: "10px",
  marginBottom: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Water;

