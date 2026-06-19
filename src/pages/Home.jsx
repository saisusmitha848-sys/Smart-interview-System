import React from "react";
import { Link } from "react-router-dom";
import "../Home.css";

const features = [
  {
    icon: "🤖",
    title: "AI-Powered Questions",
    desc: "Dynamic questions tailored to your chosen role and experience level.",
  },
  {
    icon: "📊",
    title: "Real-Time Evaluation",
    desc: "Instant scoring and feedback on your answers as you complete each question.",
  },
  {
    icon: "📈",
    title: "Progress Tracking",
    desc: "Track every session. See your growth over time with detailed analytics.",
  },
  {
    icon: "🎯",
    title: "Role-Specific Tests",
    desc: "Specialized interviews for Frontend, Backend, Data Science, and more.",
  },
  {
    icon: "🔒",
    title: "Secure & Private",
    desc: "Your data stays yours. All sessions are encrypted and private.",
  },
  {
    icon: "📝",
    title: "Detailed Reports",
    desc: "Comprehensive result breakdowns to help you prepare better next time.",
  },
];

const steps = [
  { step: "01", title: "Create Account", desc: "Register for free in under a minute." },
  { step: "02", title: "Choose Your Role", desc: "Pick the job role you're preparing for." },
  { step: "03", title: "Start Interview", desc: "Answer AI-generated questions at your pace." },
  { step: "04", title: "Review Results", desc: "Get your score and detailed feedback instantly." },
];

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">AI-Powered Interview Prep</div>
        <h1 className="hero-title">
          Ace Your Next Interview<br />
          <span className="hero-highlight">with Smart Practice</span>
        </h1>
        <p className="hero-subtitle">
          Practice with realistic AI-generated interview questions, get instant
          feedback, and track your progress — all in one place.
        </p>
        <div className="hero-cta">
          {user ? (
            <Link to="/interview" className="btn-primary">Start Interview →</Link>
          ) : (
            <>
              <Link to="/register" className="btn-primary">Get Started Free</Link>
              <Link to="/login" className="btn-ghost">Sign In</Link>
            </>
          )}
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num">10K+</span><span className="stat-label">Students Prepared</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">500+</span><span className="stat-label">Interview Questions</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">95%</span><span className="stat-label">Satisfaction Rate</span></div>
        </div>
      </section>

      {/* Features */}
      <section className="section features-section">
        <div className="section-label">Why SmartInterview?</div>
        <h2 className="section-title">Everything you need to prepare</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section how-section">
        <div className="section-label">How It Works</div>
        <h2 className="section-title">Ready in four simple steps</h2>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <div className="step-card" key={i}>
              <div className="step-number">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <h2>Ready to land your dream job?</h2>
        <p>Join thousands of students already preparing smarter.</p>
        <Link to={user ? "/interview" : "/register"} className="btn-primary">
          {user ? "Start a New Interview" : "Create Free Account"}
        </Link>
      </section>

      <footer className="footer">
        <p>© 2025 SmartInterview · Built for college project purposes</p>
      </footer>
    </div>
  );
};

export default Home;
