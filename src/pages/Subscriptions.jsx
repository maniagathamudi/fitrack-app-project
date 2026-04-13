import { useEffect, useState } from "react";

const Subscriptions = () => {
  const [plans, setPlans] = useState([]);
  const [myPlan, setMyPlan] = useState(null);

  const token = localStorage.getItem("token");

  // 🔥 Fetch all plans
  const fetchPlans = async () => {
    const res = await fetch("http://127.0.0.1:8000/subscriptions");
    const data = await res.json();
    setPlans(data);
  };

  // 🔥 Fetch my subscription
  const fetchMyPlan = async () => {
    const res = await fetch("http://127.0.0.1:8000/my-subscription", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!data.detail) setMyPlan(data);
  };

  // 🔥 Subscribe
  const subscribePlan = async (id) => {
    await fetch("http://127.0.0.1:8000/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        subscription_id: id,
      }),
    });

    alert("Plan Activated ✅");
    fetchMyPlan();
  };

  useEffect(() => {
    fetchPlans();
    fetchMyPlan();
  }, []);

  // ✅ FIND SELECTED PLAN
  const selectedPlan = plans.find(
    (p) => p.id === myPlan?.subscription_id
  );

  return (
    <div style={container}>
      <h2>💳 Subscription Plans</h2>

      {/* 🔥 My Plan */}
      {myPlan && (
        <div style={myPlanStyle}>
          <h3>
            ✅ You are subscribed to{" "}
            <span style={{ color: "#22c55e" }}>
              {selectedPlan?.name || "Plan"}
            </span>
          </h3>

          <p>💰 ₹{selectedPlan?.price}</p>
          <p>📅 Start: {myPlan.start_date}</p>
          <p>📅 End: {myPlan.end_date}</p>
        </div>
      )}

      {/* 🔥 All Plans */}
      <div style={grid}>
        {plans
          .sort((a, b) => {
            const order = { free: 1, premium: 2, pro: 3 };
            return order[a.name.toLowerCase()] - order[b.name.toLowerCase()];
          })
          .map((plan) => {
            const isActive = myPlan?.subscription_id === plan.id;

            return (
              <div
                key={plan.id}
                style={{
                  ...card,
                  border: isActive ? "2px solid #22c55e" : "none",
                  background: isActive
                    ? "#065f46"
                    : "rgba(30,41,59,0.9)",
                }}
              >
                <h3>{plan.name}</h3>
                <p>💰 ₹{plan.price}</p>
                <p>📅 {plan.duration} days</p>
                <p>✨ {plan.features}</p>

                <button
                  style={{
                    ...btn,
                    background: isActive ? "#16a34a" : "#22c55e",
                    cursor: isActive ? "not-allowed" : "pointer",
                  }}
                  onClick={() => subscribePlan(plan.id)}
                  disabled={isActive}
                >
                  {isActive ? "Current Plan" : "Select Plan"}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Subscriptions;

const container = {
  padding: "20px",
  color: "white",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "15px",
};

const card = {
  padding: "15px",
  borderRadius: "10px",
  transition: "0.3s",
};

const btn = {
  marginTop: "10px",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  color: "white",
};

const myPlanStyle = {
  background: "#0f172a",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "20px",
  border: "1px solid #22c55e",
};