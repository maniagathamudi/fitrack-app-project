import { useEffect, useState } from "react";
import axios from "axios";

const Nutritionists = () => {
  const [nutritionists, setNutritionists] = useState([]);
  const [consultations, setConsultations] = useState([]);

  const token = localStorage.getItem("token");

  // 🔥 FETCH NUTRITIONISTS
  const fetchNutritionists = async () => {
    const res = await axios.get("http://127.0.0.1:8000/nutritionists");
    setNutritionists(res.data);
  };

  // 🔥 FETCH CONSULTATIONS
  const fetchConsultations = async () => {
    const res = await axios.get("http://127.0.0.1:8000/consultations", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setConsultations(res.data);
  };

  // 🔥 BOOK CONSULTATION
  const bookConsultation = async (id) => {
    const time = prompt("Enter time (YYYY-MM-DDTHH:MM:SS)");

    if (!time) return;

    await axios.post(
      "http://127.0.0.1:8000/consultations",
      {
        nutritionist_id: id,
        scheduled_time: time
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Consultation booked ✅");
    fetchConsultations();
  };

  useEffect(() => {
    fetchNutritionists();
    fetchConsultations();
  }, []);

  return (
    <div style={container}>
      <h2>👨‍⚕️ Nutritionists</h2>

      {/* 🔥 NUTRITIONIST LIST */}
      <div style={grid}>
        {nutritionists.map((n) => (
          <div key={n.id} style={card}>
            <h3>{n.name}</h3>
            <p>💼 {n.specialization}</p>
            <p>📊 {n.experience} years</p>
            <p>📧 {n.contact_info}</p>

            <button
              style={btn}
              onClick={() => bookConsultation(n.id)}
            >
              Book Consultation
            </button>
          </div>
        ))}
      </div>

      {/* 🔥 CONSULTATION HISTORY */}
      <h2 style={{ marginTop: "30px" }}>📅 My Consultations</h2>

      {consultations.length === 0 ? (
        <p>No consultations yet</p>
      ) : (
        consultations.map((c) => (
          <div key={c.id} style={historyCard}>
            <p>
               🧑 Nutritionist: {
                nutritionists.find(n => n.id === c.nutritionist_id)?.name || "Unknown"
       }
</p>
            <p>⏰ {c.scheduled_time}</p>
            <p>📌 Status: {c.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Nutritionists;

//////////////////////////////////////////////////
// 🎨 STYLES
//////////////////////////////////////////////////

const container = {
  padding: "20px",
  color: "white"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "15px"
};

const card = {
  background: "rgba(30,41,59,0.9)",
  padding: "15px",
  borderRadius: "10px"
};

const btn = {
  marginTop: "10px",
  padding: "8px",
  background: "#22c55e",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer"
};

const historyCard = {
  background: "#0f172a",
  padding: "10px",
  borderRadius: "8px",
  marginTop: "10px"
};