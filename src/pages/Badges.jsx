import React, { useEffect, useState } from "react";

function Badges() {
  const [achievements, setAchievements] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/achievements", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      // ✅ GET STREAK FROM LOCAL STORAGE
      const streak = Number(localStorage.getItem("streak")) || 0;

      // ✅ MODIFY ONLY CONSISTENCY KING
      const updated = data.achievements.map((a) => {
        if (a.title.toLowerCase().includes("consistency")) {
          return {
            ...a,
            unlocked: streak >= 5, // 🔥 MAIN FIX
          };
        }
        return a;
      });

      setAchievements(updated);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        🏆 Your Achievements
      </h1>

      {achievements.length === 0 ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {achievements.map((a, i) => (
            <div
              key={i}
              style={{
                padding: "20px",
                borderRadius: "15px",
                background: a.unlocked
                  ? "linear-gradient(135deg, #22c55e, #16a34a)"
                  : "rgba(255,255,255,0.1)",
                opacity: a.unlocked ? 1 : 0.5,
                textAlign: "center",
                transition: "0.3s",
                transform: a.unlocked ? "scale(1.03)" : "scale(1)", // 🔥 nice effect
              }}
            >
              <h2 style={{ fontSize: "40px" }}>{a.icon}</h2>

              <h3>{a.title}</h3>

              <p style={{ fontSize: "14px" }}>{a.description}</p>

              <p style={{ marginTop: "10px" }}>
                {a.unlocked ? "✅ Unlocked" : "🔒 Locked"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Badges;