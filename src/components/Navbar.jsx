import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ notifications = [], userPlan = "Free" }) {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        background: "#1f2937",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>FitTrack 💪</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        
        <Link to="/dashboard" style={link}>Dashboard</Link>
        <Link to="/profile" style={link}>Profile</Link>
        <Link to="/analytics" style={link}>Analytics</Link>
        <Link to="/goals" style={link}>Goals</Link>

        {/* ✅ NEW: WORKOUT PLANNER */}
        <Link to="/workout-plan" style={link}>Workout Planner</Link>

        <Link to="/calendar" style={link}>Calendar</Link>
        <Link to="/exercises" style={link}>Exercises</Link>
        <Link to="/badges" style={link}>Badges</Link>
        <Link to="/meals" style={link}>Meals</Link>
        <Link to="/water" style={link}>Water</Link>
        <Link to="/recommendations" style={link}>Recommendations</Link>
        <Link to="/steps" style={link}>Steps</Link>
        <Link to="/reminders" style={link}>Reminders</Link>

        {/* 🔥 DIET PLANS (BLOCK FREE) */}
        {userPlan?.toLowerCase() !== "free" && (
          <Link to="/plans" style={link}>Plans</Link>
        )}

        {/* 🔥 NUTRITIONISTS (premium + pro only) */}
        {userPlan?.toLowerCase() !== "free" && (
          <Link to="/nutritionists" style={link}>Nutritionists</Link>
        )}

        {/* 🔥 DOCTORS (ONLY PRO) */}
        {userPlan?.toLowerCase() === "pro" && (
          <Link to="/doctors" style={link}>Doctors</Link>
        )}

        {/* 🔥 SUBSCRIPTIONS */}
        <Link to="/subscriptions" style={link}>Subscriptions</Link>

        {/* 🔔 NOTIFICATIONS */}
        <div style={{ position: "relative" }}>
          <span
            style={{ cursor: "pointer", fontSize: "20px" }}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            🔔
          </span>

          {notifications.length > 0 && (
            <span style={badge}>
              {notifications.length}
            </span>
          )}

          {showDropdown && (
            <div style={dropdown}>
              {notifications.length === 0 ? (
                <p>No notifications</p>
              ) : (
                notifications.map((n, i) => (
                  <p key={i}>🔔 {n.message}</p>
                ))
              )}
            </div>
          )}
        </div>

        {/* 🔥 PLAN BADGE */}
        <span style={planBadge}>
          {userPlan}
        </span>

        {/* 🔴 LOGOUT */}
        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;

const link = {
  color: "white",
  textDecoration: "none",
};

const badge = {
  position: "absolute",
  top: "-8px",
  right: "-10px",
  background: "red",
  borderRadius: "50%",
  padding: "3px 7px",
  fontSize: "12px",
};

const dropdown = {
  position: "absolute",
  top: "30px",
  right: "0",
  background: "white",
  color: "black",
  padding: "10px",
  borderRadius: "8px",
  width: "250px",
};

const logoutBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer",
};

const planBadge = {
  background: "#22c55e",
  padding: "4px 10px",
  borderRadius: "10px",
  fontSize: "12px",
};