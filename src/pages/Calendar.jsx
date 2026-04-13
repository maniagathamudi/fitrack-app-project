import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function CalendarPage() {
  const [date, setDate] = useState(new Date());
  const [workouts, setWorkouts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    scheduled_date: "",
  });

  const token = localStorage.getItem("token");

  // FETCH
  const fetchPlans = () => {
    fetch("http://127.0.0.1:8000/workout-plans", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        // ✅ FIX START
        if (Array.isArray(data)) {
          setWorkouts(data);
        } else if (Array.isArray(data.workouts)) {
          setWorkouts(data.workouts);
        } else if (Array.isArray(data.data)) {
          setWorkouts(data.data);
        } else {
          setWorkouts([]);
        }
        // ✅ FIX END
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // DATE FIX
  const selectedDateStr = date.toLocaleDateString("en-CA");

  const filteredWorkouts = workouts.filter(
    (w) => w.scheduled_date === selectedDateStr
  );

  const workoutDates = workouts.map((w) => w.scheduled_date);

  const tileClassName = ({ date }) => {
    const d = date.toLocaleDateString("en-CA");
    if (workoutDates.includes(d)) return "highlight";
  };

  // DELETE
  const deletePlan = async (id) => {
    await fetch(`http://127.0.0.1:8000/workout-plans/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    fetchPlans();
  };

  // EDIT CLICK
  const startEdit = (plan) => {
    setEditingId(plan.id);
    setEditForm(plan);
  };

  // SAVE EDIT
  const saveEdit = async () => {
    await fetch(`http://127.0.0.1:8000/workout-plans/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(editForm),
    });

    setEditingId(null);
    fetchPlans();
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Calendar 📅</h1>

      {/* CALENDAR */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
        <Calendar
          onChange={setDate}
          value={date}
          tileClassName={tileClassName}
        />
      </div>

      {/* LIST */}
      <div style={{ marginTop: "30px" }}>
        <h2>Workouts on {date.toDateString()}</h2>

        {filteredWorkouts.length === 0 ? (
          <p>No workouts on this day</p>
        ) : (
          filteredWorkouts.map((w) => (
            <div
              key={w.id}
              style={{
                background: "white",
                color: "black",
                padding: "15px",
                borderRadius: "10px",
                marginTop: "10px",
              }}
            >
              {editingId === w.id ? (
                <>
                  <input
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                  />
                  <input
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({ ...editForm, description: e.target.value })
                    }
                  />
                  <input
                    type="date"
                    value={editForm.scheduled_date}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        scheduled_date: e.target.value,
                      })
                    }
                  />

                  <button onClick={saveEdit}>Save</button>
                </>
              ) : (
                <>
                  <strong>{w.title}</strong>
                  <p>{w.description}</p>
                  <small>📅 {w.scheduled_date}</small>

                  <div style={{ marginTop: "10px" }}>
                    <button onClick={() => startEdit(w)}>Edit</button>
                    <button onClick={() => deletePlan(w.id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CalendarPage;