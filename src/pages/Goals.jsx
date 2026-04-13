import { useEffect, useState } from "react";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState("");

  // ==============================
  // LOAD FROM LOCAL STORAGE
  // ==============================
  useEffect(() => {
    const storedGoals =
      JSON.parse(localStorage.getItem("goals")) || [];
    setGoals(storedGoals);
  }, []);

  // ==============================
  // SAVE TO LOCAL STORAGE
  // ==============================
  const saveGoals = (updatedGoals) => {
    localStorage.setItem("goals", JSON.stringify(updatedGoals));
    setGoals(updatedGoals);
  };

  // ==============================
  // ADD GOAL
  // ==============================
  const addGoal = () => {
    if (!newGoal) return;

    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 7);

    const newGoalObj = {
      id: Date.now(),
      goal_type: newGoal,
      target_value: 5,
      current_value: 0,
      deadline: futureDate.toISOString().split("T")[0],
    };

    const updated = [...goals, newGoalObj];
    saveGoals(updated);
    setNewGoal("");
  };

  // ==============================
  // UPDATE PROGRESS
  // ==============================
  const updateGoal = (goal) => {
    const updated = goals.map((g) =>
      g.id === goal.id
        ? { ...g, current_value: g.current_value + 1 }
        : g
    );

    saveGoals(updated);
  };

  // ==============================
  // DELETE GOAL
  // ==============================
  const deleteGoal = (id) => {
    const updated = goals.filter((g) => g.id !== id);
    saveGoals(updated);
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
      }}
    >
      <h1>Goals 🎯</h1>

      {/* ADD GOAL */}
      <input
        placeholder="Enter goal"
        value={newGoal}
        onChange={(e) => setNewGoal(e.target.value)}
        style={{ padding: "6px", marginRight: "10px" }}
      />

      <button onClick={addGoal}>Add</button>

      {/* GOALS LIST */}
      <div style={{ marginTop: "20px" }}>
        {goals.length === 0 ? (
          <p>No goals found</p>
        ) : (
          goals.map((goal) => {
            const percent =
              (goal.current_value / goal.target_value) * 100;

            return (
              <div
                key={goal.id}
                style={{
                  background: "white",
                  color: "black",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "10px",
                }}
              >
                {/* TITLE */}
                <b style={{ fontSize: "16px" }}>
                  {goal.goal_type}
                </b>

                {/* PROGRESS BAR */}
                <div style={{ marginTop: "10px" }}>
                  <div
                    style={{
                      height: "10px",
                      background: "#ddd",
                      borderRadius: "5px",
                    }}
                  >
                    <div
                      style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: "green",
                        borderRadius: "5px",
                        transition: "0.3s",
                      }}
                    ></div>
                  </div>

                  <small>
                    {goal.current_value} / {goal.target_value}
                  </small>
                </div>

                {/* DEADLINE */}
                <div style={{ marginTop: "5px" }}>
                  <small>Deadline: {goal.deadline}</small>
                </div>

                {/* BUTTONS */}
                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => updateGoal(goal)}
                    style={{
                      background: "green",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                    }}
                  >
                    + Progress
                  </button>

                  <button
                    onClick={() => deleteGoal(goal.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Goals;