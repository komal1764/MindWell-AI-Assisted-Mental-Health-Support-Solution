import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Verify() {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const email = localStorage.getItem("verifyEmail");

  useEffect(() => {
    if (!email) navigate("/"); // redirect if no email
  }, [email, navigate]);

  const verifyOtp = async () => {
    if (!otp) {
      setMsg("Please enter the OTP");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/verify", {
        email,
        otp,
      });

      setMsg(res.data.message);

      if (res.data.success) {
        localStorage.removeItem("verifyEmail");
        setTimeout(() => navigate("/login"), 1000);
      }
    } catch (err) {
      console.error(err);
      setMsg("Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Verify Your Email</h1>
        <p className="auth-subtitle">
          Enter the OTP sent to <strong>{email}</strong>
        </p>

        <div className="auth-form">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify</button>
        </div>

        {msg && <p className="auth-msg" style={{ color: "red" }}>{msg}</p>}
      </div>
    </div>
  );
}

export default Verify;
