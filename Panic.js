import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Panic.css";
import "./Header.css";
import "./Footer.css";

/* IMAGE IMPORTS */
import step1 from "./step1.png";
import breathIn from "./breath-in.png";
import hold from "./hold.png";
import breatheOut from "./breathe-out.png";
import breathRepeat from "./breath-repeat.png";
import groundingSee from "./grounding-see.png";
import groundingTouch from "./grounding-touch.png";
import groundingHear from "./grounding-hear.png";
import groundingFeel from "./grounding-feel.png";
import relaxHands from "./relax-hands.png";
import relaxShoulders from "./relax-shoulders.png";
import reassurance from "./reassurance.png";
import calmBreathing from "./calm-breathing.png";
import rest from "./rest.png";


const steps = [
  "Hey.... I’m here with you. You’re safe. It feels scary, but it will pass.",
  "Breathe in through your nose… 1… 2… 3…",
  "Hold it gently… 1… 2…",
  "Now breathe out slowly through your mouth… 1… 2… 3… 4… 5…",
  "That was good. Let’s do it again.",
  "Good Job !! Now tell me… what are three things you can see?",
  "Now, touch something close to you. Notice how it feels in your hand.",
  "And listen for one sound around you. Any sound at all.",
  "Let your feet press into the floor. The ground is holding you.",
  "Gently squeeze your hands…and let them relax.",
  "Drop your shoulders. You don’t need to hold them up.",
  "Nothing bad is happening to you. Your body is just under stress. This feeling cannot hurt you. And it will pass.",
  "Keep breathing. You’re doing really well.",
  "If you can, take a sip of water. Sit or lie down comfortably."
];

const stepImages = {
  0: step1,
  1: breathIn,
  2: hold,
  3: breatheOut,
  4: breathRepeat,
  5: groundingSee,
  6: groundingTouch,
  7: groundingHear,
  8: groundingFeel,
  9: relaxHands,
  10: relaxShoulders,
  11: reassurance,
  12: calmBreathing,
  13: rest
};

// You can expand this later
const sequence = [0, 1, 2, 3, 4, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13];

const Panic = () => {
  const navigate = useNavigate();
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [done, setDone] = useState(false);

  const timeoutRef = useRef(null);
  const utteranceRef = useRef(null);

  const stepIndex = sequence[sequenceIndex];

  /* SPEAK */
  const speakStep = (text, callback) => {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.2;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      timeoutRef.current = setTimeout(callback, 1000);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  /* FLOW */
  useEffect(() => {
    if (sequenceIndex >= sequence.length) {
      setDone(true);
      speakStep(
        "You’ve completed the exercise. Take a moment and notice how your body feels.",
        () => {}
      );
      return;
    }

    speakStep(steps[stepIndex], () => {
      setSequenceIndex((prev) => prev + 1);
    });

    return () => {
      window.speechSynthesis.cancel();
      clearTimeout(timeoutRef.current);
    };
  }, [sequenceIndex]);

  /* REPEAT */
  const repeatSteps = () => {
    window.speechSynthesis.cancel();
    clearTimeout(timeoutRef.current);
    setDone(false);
    setSequenceIndex(0);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="header">
        <div className="header-top">
          <div className="logo">
            MindWell<span>.org</span>
          </div>

          <div className="top-right">
            <span onClick={() => navigate("/about")}>About Us</span>
            <span onClick={() => navigate("/resources")}>Resources</span>

            <div
              className="profile-circle"
              onClick={() => navigate("/profile")}
            >
              P
            </div>
          </div>
        </div>

        <div className="header-bottom">
          <nav className="main-nav">
            <span>Mental Health</span>
            <span>Health & Wellness</span>
            <span>Stress Level Detection</span>
          </nav>

          <div className="right-actions">
            <div className="therapist-box">
              <span>Find hospitals near you</span>
              <button onClick={() => navigate("/location")}>➜</button>
            </div>

            <div
              className="therapist-box clickable"
              onClick={() => navigate("/chat")}
            >
              <span>Talk to a therapist</span>
            </div>
          </div>
        </div>
      </header>

      {/* PANIC SECTION */}
      <section className="panic-section">
        <div className="panic-layout">
          {/* LEFT */}
          <div className="panic-left">
            <div className="step-number">
              {done ? "DONE" : `STEP ${stepIndex + 1}`}
            </div>

            <div className="panic-step">
              {done
                ? "You’ve completed the exercise. Take a moment and notice how your body feels."
                : steps[stepIndex]}
            </div>

            {done && (
              <div className="panic-final-actions">
                <button className="panic-btn-manual" onClick={repeatSteps}>
                  Repeat
                </button>
                <button
                  className="panic-btn-manual"
                  onClick={() => navigate("/")}
                >
                  Back to Home
                </button>
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div className="panic-right">
            <img
              src={stepImages[13]}
              alt="Panic support step"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h2>
              MindWell<span>.org</span>
            </h2>
            <p>
              Supporting mental wellness through calm guidance, daily care, and
              evidence-based tools.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <span>Health & Wellness</span>
            <span>Stress Detection</span>
            <span>Daily Calm Streak</span>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <span onClick={() => navigate("/chat")}>Talk to a Therapist</span>
            <span onClick={() => navigate("/location")}>
              Nearby Hospitals
            </span>
            <span>Resources</span>
          </div>

          <div className="footer-links">
            <h4>About</h4>
            <span>About Us</span>
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MindWell.org · Designed with care for mental wellness</p>
        </div>
      </footer>

    </>
  );
};

export default Panic;
