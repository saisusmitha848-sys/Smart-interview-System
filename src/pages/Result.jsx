import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../Result.css";

const Result = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user) { navigate("/login"); return; }

    const all = JSON.parse(localStorage.getItem("interviewResults") || "[]");
    const found = all.find((r) => r.id === parseInt(id));
    if (found) setResult(found);
    else navigate("/dashboard");
  }, [id, navigate]);

  if (!result) return null;

  const correct = result.answers.filter((a) => a.chosen === a.correct).length;
  const total = result.answers.length;
  const score = result.score;

  const getGrade = () => {
    if (score >= 90) return { label: "Outstanding 🏆", color: "#22c55e" };
    if (score >= 75) return { label: "Excellent ⭐", color: "#22c55e" };
    if (score >= 50) return { label: "Good 👍", color: "#f59e0b" };
    if (score >= 30) return { label: "Average 📚", color: "#f97316" };
    return { label: "Needs Improvement 💪", color: "#ef4444" };
  };

  const grade = getGrade();
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="result-page">
      <div className="result-container">
        {/* Score Card */}
        <div className="score-card">
          <div className="score-circle-wrap">
            <svg width="130" height="130" viewBox="0 0 130 130">
              <circle cx="65" cy="65" r="54" fill="none" stroke="#1e293b" strokeWidth="10" />
              <circle
                cx="65" cy="65" r="54"
                fill="none"
                stroke={grade.color}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform="rotate(-90 65 65)"
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div className="score-text">
              <span className="score-num">{score}%</span>
            </div>
          </div>

          <h2 className="grade-label" style={{ color: grade.color }}>{grade.label}</h2>
          <p className="score-detail">
            You answered <strong>{correct} out of {total}</strong> questions correctly.
          </p>

          <div className="result-meta">
            <div className="meta-item">
              <span className="meta-label">Topic</span>
              <span className="meta-val">{result.topic}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Date</span>
              <span className="meta-val">
                {new Date(result.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Correct</span>
              <span className="meta-val" style={{ color: "#22c55e" }}>{correct} ✓</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Wrong</span>
              <span className="meta-val" style={{ color: "#ef4444" }}>{total - correct} ✗</span>
            </div>
          </div>
        </div>

        {/* Answer Review */}
        <div className="review-section">
          <h3 className="review-title">Answer Review</h3>

          {result.answers.map((a, i) => {
            const isCorrect = a.chosen === a.correct;
            const skipped = a.chosen === -1;
            return (
              <div className={`review-card ${isCorrect ? "r-correct" : "r-wrong"}`} key={i}>
                <div className="review-header">
                  <span className="review-qnum">Q{i + 1}</span>
                  <span className={`review-badge ${isCorrect ? "badge-correct" : "badge-wrong"}`}>
                    {isCorrect ? "✓ Correct" : skipped ? "⏭ Skipped" : "✗ Incorrect"}
                  </span>
                </div>
                <p className="review-q">{a.question}</p>
                <div className="review-answers">
                  {a.options.map((opt, j) => {
                    let cls = "review-opt";
                    if (j === a.correct) cls += " opt-correct";
                    else if (j === a.chosen && !isCorrect) cls += " opt-wrong";
                    return (
                      <div key={j} className={cls}>
                        <span className="opt-letter">{String.fromCharCode(65 + j)}</span>
                        <span>{opt}</span>
                        {j === a.correct && <span className="opt-tag">✓ Correct</span>}
                        {j === a.chosen && j !== a.correct && <span className="opt-tag wrong-tag">Your answer</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="result-actions">
          <Link to="/interview" className="btn-retry">🔄 Try Again</Link>
          <Link to="/dashboard" className="btn-dash">📊 Go to Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default Result;
