import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";
import Goals from "./pages/Goals";
import WorkoutPlan from "./pages/WorkoutPlan";
import CalendarPage from "./pages/Calendar";
import Exercises from "./pages/Exercises";
import Badges from "./pages/Badges";
import Meals from "./pages/Meals";
import Water from "./pages/Water";
import Recommendations from "./pages/Recommendations";
import Plans from "./pages/Plans";
import Steps from "./pages/Steps";
import Reminders from "./pages/Reminders";
import Nutritionists from "./pages/Nutritionists";
import Doctors from "./pages/Doctors";
import Subscriptions from "./pages/Subscriptions";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [userPlan, setUserPlan] = useState("Free"); // ✅ moved inside

  // ✅ moved inside component
  useEffect(() => {
    const fetchPlan = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:8000/my-subscription", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const sub = await res.json();

      if (!sub.subscription_id) {
        setUserPlan("Free");
        return;
      }

      const plansRes = await fetch("http://127.0.0.1:8000/subscriptions");
      const plans = await plansRes.json();

      const current = plans.find(p => p.id === sub.subscription_id);

      setUserPlan(current?.name || "Free");
    };

    fetchPlan();
  }, []);

  return (
    <Router>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Dashboard setNotifications={setNotifications} />
              </>
            </ProtectedRoute>
          }
        />

        {/* PROFILE */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Profile />
              </>
            </ProtectedRoute>
          }
        />

        {/* ANALYTICS */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Analytics />
              </>
            </ProtectedRoute>
          }
        />

        {/* GOALS */}
        <Route
          path="/goals"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Goals />
              </>
            </ProtectedRoute>
          }
        />

        {/* WORKOUT PLANS */}
        <Route
          path="/workout-plan"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <WorkoutPlan />
              </>
            </ProtectedRoute>
          }
        />

        {/* DIET PLANS */}
        <Route
          path="/plans"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Plans userPlan={userPlan} />
              </>
            </ProtectedRoute>
          }
        />

        {/* CALENDAR */}
        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <CalendarPage />
              </>
            </ProtectedRoute>
          }
        />

        {/* EXERCISES */}
        <Route
          path="/exercises"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Exercises />
              </>
            </ProtectedRoute>
          }
        />

        {/* BADGES */}
        <Route
          path="/badges"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Badges />
              </>
            </ProtectedRoute>
          }
        />

        {/* MEALS */}
        <Route
          path="/meals"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Meals />
              </>
            </ProtectedRoute>
          }
        />

        {/* WATER */}
        <Route
          path="/water"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Water />
              </>
            </ProtectedRoute>
          }
        />

        {/* RECOMMENDATIONS */}
        <Route
          path="/recommendations"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Recommendations />
              </>
            </ProtectedRoute>
          }
        />

        {/* STEPS */}
        <Route
          path="/steps"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Steps />
              </>
            </ProtectedRoute>
          }
        />

        {/* REMINDERS */}
        <Route
          path="/reminders"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Reminders setNotifications={setNotifications} />
              </>
            </ProtectedRoute>
          }
        />

        {/* NUTRITIONISTS */}
        <Route
          path="/nutritionists"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Nutritionists />
              </>
            </ProtectedRoute>
          }
        />

        {/* DOCTORS */}
        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Doctors userPlan={userPlan} />
              </>
            </ProtectedRoute>
          }
        />

        {/* SUBSCRIPTIONS */}
        <Route
          path="/subscriptions"
          element={
            <ProtectedRoute>
              <>
                <Navbar notifications={notifications} userPlan={userPlan} />
                <Subscriptions />
              </>
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;