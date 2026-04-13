import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle register
  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields ❌");
      return;
    }

    setLoading(true);

    console.log("SENDING:", form);

    const data = await registerUser(form);

    console.log("RESPONSE:", data);

    setLoading(false);

    // ✅ SUCCESS
    if (data.message) {
      alert("Registered Successfully ✅");
      navigate("/"); // go to login
    }

    // ⚠️ EMAIL EXISTS
    else if (data.detail === "Email already registered") {
      alert("Email already exists ⚠️ Please login");
      navigate("/"); // go to login
    }

    // ❌ ERROR
    else {
      alert("Registration failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <h2>Create Account 🚀</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p style={{ marginTop: "10px" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;