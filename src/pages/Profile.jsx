import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    weight: "",
    goal: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
      })
      .catch((err) => console.log(err));
  }, [token]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("profile"));
    if (stored) setProfile(stored);
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile updated ✅");
  };

  if (!user) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div style={container}>
      <h1 style={title}>Profile 👤</h1>

      <div style={grid}>
        {/* USER INFO CARD */}
        <div style={card}>
          <h3>User Info</h3>
          <p><strong>Email:</strong> {user.sub}</p>
          <p><strong>Token Expiry:</strong> {user.exp}</p>
        </div>

        {/* FITNESS PROFILE CARD */}
        <div style={card}>
          <h3>Fitness Profile 💪</h3>

          <input
            name="name"
            placeholder="Name"
            value={profile.name}
            onChange={handleChange}
            style={input}
          />

          <input
            name="age"
            placeholder="Age"
            value={profile.age}
            onChange={handleChange}
            style={input}
          />

          <input
            name="weight"
            placeholder="Weight (kg)"
            value={profile.weight}
            onChange={handleChange}
            style={input}
          />

          <input
            name="goal"
            placeholder="Fitness Goal"
            value={profile.goal}
            onChange={handleChange}
            style={input}
          />

          <button onClick={saveProfile} style={button}>
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  padding: "40px",
  minHeight: "100vh",
  background: "linear-gradient(to right, #667eea, #764ba2)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center", // 🔥 CENTER
};

const title = {
  color: "white",
  marginBottom: "30px",
};

const grid = {
  display: "flex",
  gap: "30px",
  flexWrap: "wrap",
  justifyContent: "center", // 🔥 CENTER CARDS
};

const card = {
  background: "white",
  color: "black",
  padding: "25px",
  borderRadius: "12px",
  width: "300px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)", // 🔥 SHADOW
};

const input = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#667eea",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Profile;