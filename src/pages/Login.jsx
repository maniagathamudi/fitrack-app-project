import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    console.log("Sending login:", { email, password });

    const data = await loginUser({ email, password });

    console.log("Response:", data);

    if (data.access_token) {
      localStorage.setItem("token", data.access_token);

      alert("Login Successful ✅");

      navigate("/dashboard");
    } else {
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <h2>Welcome Back 👋</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;