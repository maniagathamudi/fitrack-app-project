import { useEffect, useState } from "react";

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [myPlan, setMyPlan] = useState(null);

  const token = localStorage.getItem("token");

  // 🔥 Fetch all plans
  const fetchPlans = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/diet-plans");
      const data = await res.json();
      setPlans(data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Fetch my plan
  const fetchMyPlan = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/my-diet", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        setMyPlan(null);
        return;
      }

      const data = await res.json();
      setMyPlan(data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Assign plan
  const assignPlan = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/assign-diet/${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log(data);

      if (!res.ok) {
        alert("Failed to assign plan ❌");
        return;
      }

      alert("Plan selected successfully ✅");

      fetchMyPlan(); // refresh UI
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlans();
    fetchMyPlan();
  }, []);

  return (
    <div style={container}>
      <h2 style={title}>🥗 Diet Plans</h2>

      {/* ✅ MY PLAN */}
      {myPlan && (
        <div style={myPlanStyle}>
          <h3>✅ My Plan</h3>
          <h2>{myPlan.title}</h2>
          <p>{myPlan.description}</p>
          <p>🔥 {myPlan.daily_calories} kcal</p>
        </div>
      )}

      {/* ✅ ALL PLANS */}
      <div style={grid}>
        {plans.map((plan) => (
          <div
            key={plan.id}
            style={card}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>

            <p>🎯 {plan.goal_type}</p>
            <p>🔥 {plan.daily_calories} kcal</p>
            <p>📅 {plan.duration} days</p>

            {/* ✅ BUTTON LOGIC */}
            {myPlan?.id === plan.id ? (
              <button style={{ ...btn, background: "gray" }} disabled>
                Selected ✅
              </button>
            ) : (
              <button style={btn} onClick={() => assignPlan(plan.id)}>
                🚀 Select Plan
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;

//////////////////////////////////////////////////////
// 🔥 STYLES (NO MORE ERRORS)
//////////////////////////////////////////////////////

const container = {
  padding: "20px",
  color: "white",
};

const title = {
  fontSize: "24px",
  marginBottom: "15px",
};

const myPlanStyle = {
  background: "#0f172a",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "20px",
  border: "1px solid #22c55e",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "15px",
};

const card = {
  background: "rgba(30,41,59,0.9)",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  transition: "0.3s",
};

const btn = {
  marginTop: "10px",
  padding: "8px 12px",
  background: "#22c55e",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};