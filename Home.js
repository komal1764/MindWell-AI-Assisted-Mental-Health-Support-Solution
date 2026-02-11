import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


import "./Footer.css";
import "./Header.css";
import "./Main.css";
import heroImg from "./hero.jpg";

const Home = () => {
  const navigate = useNavigate();
  const needleRef = useRef(null);

  // STRESS METER SCROLL LOGIC
  useEffect(() => {
    const needle = needleRef.current;
    if (!needle) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      const rotation = -90 + progress * 180;

      needle.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="no-padding">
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

      {/* ================= HERO ================= */}
      <section className="hero fade-in">
        <div className="hero-text">
          <small>ONLINE LICENSED TRAUMA THERAPY</small>

          <h1>
            Walk Your Path:
            <br />
            <em>
              Grow Boldly,
              <br />
              And Be Whole
            </em>
          </h1>

          <p>
            <small>Your one step closer to handling stress !!</small>
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/handlestress")}
          >
            Build Your Calm Streak
          </button>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Therapy Hero" />
        </div>
      </section>

      {/* ================= STRESS METER ================= */}
      <section className="stress-meter-section">
        <h2>Check your Stress Levels</h2>

        <div className="meter-wrapper">
          <div className="meter-image">
            <div className="needle" ref={needleRef}></div>
            <div className="center-dot"></div>
          </div>

          <div className="meter-labels">
            <span className="low">Low</span>
            <span className="high">High</span>
          </div>
        </div>

        <div className="stress-action">
          <button
            className="detect-btn"
            onClick={() => navigate("/stress")}
          >
            Detect Your Stress Level
          </button>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="intro fade-in-delay">
        <h3>What to Expect</h3>
        <p>
          I’m here to listen, guide, and encourage you, so your journey feels
          lighter and more certain.
        </p>
      </section>

      {/* ================= STEPS ================= */}
      <section className="steps">
        <div className="step-card slide-up">
          <span>1</span>
          <h4>Connect with me.</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="step-card slide-up delay-1">
          <span>2</span>
          <h4>Start your path.</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="step-card slide-up delay-2">
          <span>3</span>
          <h4>Find yourself.</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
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

      {/* ================= PANIC BUTTON ================= */}
      <button
        className="panic-btn"
        onClick={() => navigate("/panic")}
      >
        <span className="panic-icon">!</span>
        <span className="panic-text">I’m having a panic attack</span>
      </button>
    </div>
  );
};

export default Home;
