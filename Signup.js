import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import "./Auth.css";
function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    if (!email || !password) {
      setMsg("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/save", {
        email,
        password,
      });

      if (res.data.success) {
        // Show message OTP sent
        setMsg("OTP sent to your email");

        // Save email for verify page
        localStorage.setItem("verifyEmail", email);

        // Navigate to Verify after 1 second
        setTimeout(() => {
          navigate("/verify");
        }, 1000);
      } else {
        setMsg(res.data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      setMsg("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">
          Begin your journey toward calm and clarity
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
          <button onClick={signup}>Create Account</button>
        </div>

        {msg && <p className="auth-msg" style={{ color: "green" }}>{msg}</p>}

        <p className="auth-footer">
          Already have an account?{" "}
          <span
            className="auth-switch"
            style={{ cursor: "pointer", color: "#6C63FF" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
