import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "null");
    if (!stored) {
      navigate("/login");
      return;
    }
    setUser(stored);

    // Load results from localStorage
    const allResults = JSON.parse(localStorage.getItem("interviewResults") || "[]");
    const userResults = allResults.filter((r) => r.userId === stored.id);
    setResults(userResults.reverse());
  }, [navigate]);

  const getScoreColor = (score) => {
    if (score >= 80) return "#22c55e";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 50) return "Good";
    return "Needs Work";
  };

  const avgScore =
    results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
      : 0;

  const bestScore = results.length > 0 ? Math.max(...results.map((r) => r.score)) : 0;

  if (!user) return null;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user.name.split(" ")[0]} 👋</h1>
          <p className="dashboard-sub">Here's your interview preparation overview.</p>
        </div>
        <Link to="/interview" className="btn-start">
          + Start New Interview
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-body">
            <span className="stat-val">{results.length}</span>
            <span className="stat-name">Interviews Taken</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-body">
            <span className="stat-val">{avgScore}%</span>
            <span className="stat-name">Average Score</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-body">
            <span className="stat-val">{bestScore}%</span>
            <span className="stat-name">Best Score</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-body">
            <span className="stat-val">
              {results.length > 0
                ? new Date(results[0].date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                : "—"}
            </span>
            <span className="stat-name">Last Session</span>
          </div>
        </div>
      </div>

      {/* Recent Results */}
      <div className="section-heading">
        <h2>Recent Interviews</h2>
        {results.length > 0 && (
          <span className="results-count">{results.length} total</span>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎤</div>
          <h3>No interviews yet</h3>
          <p>Take your first mock interview and see how you perform!</p>
          <Link to="/interview" className="btn-start">
            Start Your First Interview
          </Link>
        </div>
      ) : (
        <div className="results-table-wrap">
          <table className="results-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Topic</th>
                <th>Date</th>
                <th>Questions</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.id}>
                  <td>{results.length - i}</td>
                  <td><span className="topic-badge">{r.topic}</span></td>
                  <td>{new Date(r.date).toLocaleDateString("en-IN")}</td>
                  <td>{r.total} Qs</td>
                  <td>
                    <span className="score-pill" style={{ color: getScoreColor(r.score), borderColor: getScoreColor(r.score) }}>
                      {r.score}%
                    </span>
                  </td>
                  <td style={{ color: getScoreColor(r.score), fontWeight: 600 }}>
                    {getScoreLabel(r.score)}
                  </td>
                  <td>
                    <Link to={`/result/${r.id}`} className="btn-view">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
