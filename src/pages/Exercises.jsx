import { useEffect, useState } from "react";

function Exercises() {
  const [exercises, setExercises] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // 🔥 NEW: Add Exercise Form State
  const [newExercise, setNewExercise] = useState({
    name: "",
    category: "Cardio",
    description: "",
    duration: "",
  });

  const token = localStorage.getItem("token");

  // 🔥 FETCH EXERCISES
  const fetchExercises = () => {
    fetch("http://127.0.0.1:8000/exercises", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setExercises(Array.isArray(data) ? data : []))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  // 🔍 FILTER
  const filteredExercises = exercises.filter((ex) => {
    const matchSearch = ex.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || ex.category === filter;

    return matchSearch && matchFilter;
  });

  // 💪 ADD TO WORKOUT
  const addToWorkout = async (ex) => {
    await fetch("http://127.0.0.1:8000/workout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: ex.name,
        duration: ex.duration,
      }),
    });

    alert("Added to workout 💪");
  };

  // 🔥 ADD NEW EXERCISE
  const handleAddExercise = async () => {
    if (!newExercise.name) return alert("Enter name");

    await fetch("http://127.0.0.1:8000/exercises", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...newExercise,
        duration: Number(newExercise.duration),
      }),
    });

    alert("Exercise Added ✅");

    setNewExercise({
      name: "",
      category: "Cardio",
      description: "",
      duration: "",
    });

    fetchExercises();
  };

  return (
    <div style={container}>
      <h1 style={title}>Exercise Library 🏋️</h1>

      {/* 🔍 CONTROLS */}
      <div style={controls}>
        <input
          placeholder="Search exercise..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={input}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={select}
        >
          <option>All</option>
          <option>Cardio</option>
          <option>Strength</option>
          <option>Yoga</option>
        </select>
      </div>

      {/* 🔥 ADD EXERCISE FORM */}
      <div style={form}>
        <h3>Add New Exercise ➕</h3>

        <input
          placeholder="Name"
          value={newExercise.name}
          onChange={(e) =>
            setNewExercise({ ...newExercise, name: e.target.value })
          }
          style={input}
        />

        <select
          value={newExercise.category}
          onChange={(e) =>
            setNewExercise({ ...newExercise, category: e.target.value })
          }
          style={select}
        >
          <option>Cardio</option>
          <option>Strength</option>
          <option>Yoga</option>
        </select>

        <input
          placeholder="Description"
          value={newExercise.description}
          onChange={(e) =>
            setNewExercise({
              ...newExercise,
              description: e.target.value,
            })
          }
          style={input}
        />

        <input
          placeholder="Duration (mins)"
          type="number"
          value={newExercise.duration}
          onChange={(e) =>
            setNewExercise({
              ...newExercise,
              duration: e.target.value,
            })
          }
          style={input}
        />

        <button style={addBtn} onClick={handleAddExercise}>
          Add Exercise
        </button>
      </div>

      {/* 📋 LIST */}
      <div style={list}>
        {filteredExercises.length === 0 ? (
          <p>No exercises found</p>
        ) : (
          filteredExercises.map((ex) => (
            <div key={ex.id} style={card}>
              <div>
                <h3>{ex.name}</h3>
                <p style={{ color: "#cbd5f5" }}>
                  {ex.description}
                </p>
                <small>
                  {ex.category} • {ex.duration} mins
                </small>
              </div>

              <button
                style={workoutBtn}
                onClick={() => addToWorkout(ex)}
              >
                Add 💪
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Exercises;

//////////////////////////////////////////////////
// 🎨 STYLES (MODERN UI)
//////////////////////////////////////////////////

const container = {
  padding: "30px",
  minHeight: "100vh",
  background: "linear-gradient(to right, #667eea, #764ba2)",
  color: "white",
};

const title = {
  fontSize: "28px",
  fontWeight: "bold",
};

const controls = {
  display: "flex",
  gap: "10px",
  marginTop: "20px",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
};

const select = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
};

const form = {
  marginTop: "25px",
  background: "rgba(0,0,0,0.2)",
  padding: "20px",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  maxWidth: "400px",
};

const addBtn = {
  background: "#22c55e",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer",
};

const list = {
  marginTop: "30px",
};

const card = {
  background: "white",
  color: "black",
  padding: "20px",
  borderRadius: "15px",
  marginBottom: "15px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const workoutBtn = {
  background: "#3b82f6",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
};