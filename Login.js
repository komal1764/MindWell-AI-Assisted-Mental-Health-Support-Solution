import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      setMsg("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.success) {
        const { id, anonymousName, email } = res.data.user;

        // ✅ Save full user in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({ id, anonymousName, email })
        );

        // Navigate based on role
        if (anonymousName.startsWith("Therapist")) {
          navigate("/therapist");
        } else {
          navigate("/home");
        }
      } else {
        setMsg(res.data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setMsg("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">
          Take a step closer to calm and clarity
        </p>

        <div className="auth-form">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login}>Login</button>
        </div>

        {msg && <p className="auth-msg" style={{ color: "red" }}>{msg}</p>}

        <p className="auth-footer">
          New to MindWell?{" "}
          <span
            className="auth-switch"
            style={{ cursor: "pointer", color: "#6C63FF" }}
            onClick={() => navigate("/signup")}
          >
            Create an account
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
