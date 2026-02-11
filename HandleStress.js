import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./StressDetection.css";
import "./Header.css";
import "./Footer.css";

/* ===== IMPORT TASK IMAGES ===== */
import img1 from "./task1.png";
import img2 from "./task2.png";
import img3 from "./task3.png";
import img4 from "./task4.png";
import img5 from "./task5.jpeg";
import img6 from "./task6.jpeg";
import img7 from "./task7.jpeg";
import img8 from "./task8.jpeg";
import img9 from "./task9.jpeg";

/* ===== TASKS ===== */
const tasks = [
  { prefix: "Box Breathing Exercise", text: "Inhale: 4 seconds" },
  { prefix: "Box Breathing Exercise", text: "Hold: 4 seconds" },
  { prefix: "Box Breathing Exercise", text: "Exhale: 4 seconds" },
  { prefix: "Box Breathing Exercise", text: "Hold: 4 seconds" },
  { prefix: "Box Breathing Exercise", text: "Repeat practice for 4–6 rounds" },
  { prefix: "Yoga Poses for Stress Reduction", text: "Child’s Pose (Balasana): A restful pose that calms the mind and releases tension." },
  { prefix: "Yoga Poses for Stress Reduction", text: "Legs-Up-the-Wall (Viparita Karani): Improves circulation and deep relaxation." },
  { prefix: "Yoga Poses for Stress Reduction", text: "Standing Forward Bend (Uttanasana): Calms the mind and releases neck tension." },
  { prefix: "Yoga Poses for Stress Reduction", text: "Corpse Pose (Savasana): Deep relaxation to reset the nervous system." }
];

const taskImages = [img1,img2,img3,img4,img5,img6,img7,img8,img9];

function HandleStress() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const t = tasks[step];

  const next = async () => {
    if (step < tasks.length - 1) {
      setStep(step + 1);
    } else {
      // ✅ LAST STEP: Store completion in DB
      try {
        setLoading(true);
        const userId = localStorage.getItem("userId");
        await axios.post("http://localhost:5000/stress/complete", { userId });
        setLoading(false);
        navigate("/profile"); // redirect after saving
      } catch (err) {
        setLoading(false);
        alert("Error saving task");
      }
    }
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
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
      </header>

      {/* BODY */}
      <div className="hg-body">
        <div className="hg-card">
          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: `${((step + 1) / tasks.length) * 100}%` }}
            />
          </div>

          <p className="step">Task {step + 1} of {tasks.length}</p>
          <p className="prefix">{t.prefix}</p>
          <h2 className="question">{t.text}</h2>

          <div className="nav">
            <button className="back" onClick={back} disabled={step === 0}>
              Back
            </button>

            <button className="next" onClick={next} disabled={loading}>
              {loading ? "Saving..." : (step === tasks.length - 1 ? "Done ✔" : "Next")}
            </button>
          </div>
        </div>

        <div className="hg-illustration">
          <img src={taskImages[step]} alt={`task-${step + 1}`} />
        </div>
      </div>
    </div>
  );
}

export default HandleStress;
