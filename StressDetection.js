import { useState } from "react";
import axios from "axios";
import "./StressDetection.css";
import "./Header.css";
import "./Footer.css";
import illustration from "./stress-bgremove.png";
import { useNavigate } from "react-router-dom";

/* ================= QUESTIONS ================= */
const questions = [
  { key: "age", prefix: "General information", question: "What is your age?", type: "number" },
  { key: "gender", prefix: "General information", question: "What is your gender?", type: "dropdown", options: ["Male", "Female"] },
  { key: "sleep_duration", prefix: "Sleep habits", question: "How many total hours do you sleep per day? (≤ 24)", type: "number" },
  { key: "quality_of_sleep", prefix: "Sleep habits", question: "How many hours of quality sleep do you get? (≤ total sleep)", type: "number" },
  { key: "physical_activity", prefix: "Daily activity", question: "How many minutes of physical activity do you do daily?", type: "number" },
  { key: "heart_rate", prefix: "Health metrics", question: "What is your resting heart rate? (30–220)", type: "number" },
  { key: "daily_steps", prefix: "Daily activity", question: "How many steps do you walk per day?", type: "number" },
  { key: "systolic_bp", prefix: "Blood pressure", question: "What is your systolic blood pressure? (50–300)", type: "number" },
  { key: "diastolic_bp", prefix: "Blood pressure", question: "What is your diastolic blood pressure? (20–200)", type: "number" },
  {
    key: "occupation",
    prefix: "Lifestyle",
    question: "What is your occupation?",
    type: "dropdown",
    options: [
      "Doctor", "Nurse", "Engineer", "Teacher", "Lawyer",
      "Sales Representative", "Software Engineer",
      "Scientist", "Accountant", "Manager", "Business Analyst"
    ]
  },
  {
    key: "bmi_category",
    prefix: "Lifestyle",
    question: "What is your BMI category?",
    type: "dropdown",
    options: ["Normal Weight", "Overweight", "Obese"]
  },
  {
    key: "sleep_disorder",
    prefix: "Health",
    question: "Do you have any sleep disorder?",
    type: "dropdown",
    options: ["None", "Insomnia", "Sleep Apnea", "Restless Legs", "Other"]
  }
];

/* ================= COMPONENT ================= */
function StressDetection() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null);
  const navigate = useNavigate();
  const q = questions[step];

  /* ========= VALIDATION ========= */
  const isValid = () => {
    const value = data[q.key];
    if (q.type === "dropdown") return value !== "";

    if (q.type === "number") {
      if (value === "" || isNaN(value)) return false;
      const v = Number(value);
      if (!Number.isInteger(v) || v < 0) return false;
      if (q.key === "sleep_duration" && v > 24) return false;
      if (q.key === "quality_of_sleep" && data.sleep_duration && v > Number(data.sleep_duration)) return false;
      if (q.key === "heart_rate" && (v < 30 || v > 220)) return false;
      if (q.key === "systolic_bp" && (v < 50 || v > 300)) return false;
      if (q.key === "diastolic_bp" && (v < 20 || v > 200)) return false;
    }

    return true;
  };

  const handleChange = (value) => {
    setError("");
    setData({ ...data, [q.key]: value });
  };

  /* ========= NEXT & BACK ========= */
  const next = async () => {
    if (!isValid()) {
      setError("Please enter a valid value before continuing.");
      return;
    }

    if (step === questions.length - 1) {
      try {
        const res = await axios.post(
          "http://127.0.0.1:8000/predict",
          data,
          { headers: { "Content-Type": "application/json" } }
        );
        setPrediction(res.data);
      } catch (err) {
        console.error("Prediction failed:", err);
      }
    } else {
      setStep(step + 1);
    }
  };

  const back = () => {
    setError("");
    setStep(step - 1);
  };

  return (
    <div className="hg-page">
      {/* HEADER */}
      <header className="header">
        <div className="header-top">
          <div className="logo">MindWell<span>.org</span></div>
          <div className="top-right">
            <a href="#">About Us</a>
            <a href="#">Resources</a>
            <a href="profile.html" className="profile-circle">P</a>
          </div>
        </div>
        <div className="header-bottom">
          <nav className="main-nav">
            <a href="#">Health & Wellness</a>
            <a href="#">Stress Level Detection</a>
          </nav>
        </div>
      </header>

      {/* BODY */}
      <div className="hg-body">
        {!prediction ? (
          <>
            <div className="hg-card">
              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>

              <p className="step">Question {step + 1} of {questions.length}</p>
              <p className="prefix">{q.prefix}</p>
              <h2 className="question">{q.question}</h2>

              {q.type === "dropdown" && (
                <select
                  value={data[q.key] || ""}
                  onChange={(e) => handleChange(e.target.value)}
                >
                  <option value="">Select an option</option>
                  {q.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              )}

              {q.type === "number" && (
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={data[q.key] || ""}
                  onChange={(e) => handleChange(e.target.value)}
                />
              )}

              {error && <p className="error">{error}</p>}

              <div className="nav">
                <button className="back" onClick={back} disabled={step === 0}>Back</button>
                <button className="next" onClick={next} disabled={!data[q.key]}>Next</button>
              </div>
            </div>

            <div className="hg-illustration">
              <img src={illustration} alt="stress illustration" />
            </div>
          </>
        ) : (
          <div className="hg-card">
            <h2>Your Stress Level</h2>
            <p>Score: {prediction.stress_score}</p>
            <p>Level: {prediction.stress_level}</p>

            {/* BUTTON ALWAYS VISIBLE */}
            <button onClick={() => navigate("/handlestress")}>
              Build Your Calm Streak
            </button>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h2>MindWell<span>.org</span></h2>
            <p>Supporting mental wellness through calm guidance, daily care, and evidence-based tools.</p>
          </div>
          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#">Health & Wellness</a>
            <a href="#">Stress Level Detection</a>
            <a href="#">Daily Calm Streak</a>
          </div>
          <div className="footer-links">
            <h4>Support</h4>
            <a href="#">Talk to a Therapist</a>
            <a href="#">Find Nearby Hospitals</a>
            <a href="#">Resources</a>
          </div>
          <div className="footer-links">
            <h4>About</h4>
            <a href="#">About Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 MindWell.org · Designed with care for mental wellness</p>
        </div>
      </footer>
    </div>
  );
}

export default StressDetection;
