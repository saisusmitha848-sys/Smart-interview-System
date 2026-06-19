import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Interview.css";

const questionBank = {
  "React JS": [
    { id: 1, q: "What is JSX in React?", options: ["A JavaScript extension that allows HTML-like syntax", "A CSS framework", "A state management library", "A backend framework"], answer: 0 },
    { id: 2, q: "Which hook is used to manage state in a functional component?", options: ["useEffect", "useRef", "useState", "useContext"], answer: 2 },
    { id: 3, q: "What does useEffect hook do?", options: ["Creates a new component", "Manages side effects in functional components", "Adds CSS styles", "Fetches API keys"], answer: 1 },
    { id: 4, q: "What is a React prop?", options: ["A state variable", "Input passed from parent to child component", "A lifecycle method", "A CSS class"], answer: 1 },
    { id: 5, q: "What is the Virtual DOM?", options: ["A real DOM node", "A lightweight copy of the real DOM", "A CSS layout engine", "A server-side rendering method"], answer: 1 },
    { id: 6, q: "Which method re-renders a React component?", options: ["setState()", "render()", "update()", "refresh()"], answer: 0 },
    { id: 7, q: "What is React Context used for?", options: ["Styling components", "Routing between pages", "Sharing state across components without prop drilling", "Creating forms"], answer: 2 },
    { id: 8, q: "What does key prop help with in lists?", options: ["Styling list items", "Uniquely identifying list elements for efficient re-rendering", "Sorting elements", "Adding click events"], answer: 1 },
  ],
  "Python": [
    { id: 1, q: "What is a Python list comprehension?", options: ["A way to define classes", "A concise way to create lists", "A type of loop", "A file reading method"], answer: 1 },
    { id: 2, q: "What does the 'self' keyword represent in Python?", options: ["The module name", "The current class instance", "A global variable", "A reserved keyword with no use"], answer: 1 },
    { id: 3, q: "Which of these is an immutable data type in Python?", options: ["List", "Dictionary", "Tuple", "Set"], answer: 2 },
    { id: 4, q: "What is the use of __init__ in Python?", options: ["It imports modules", "It is a constructor called when a class is instantiated", "It deletes an object", "It initializes global variables"], answer: 1 },
    { id: 5, q: "What does the 'lambda' keyword create?", options: ["A class", "An anonymous function", "A loop", "A decorator"], answer: 1 },
    { id: 6, q: "Which Python library is used for data analysis?", options: ["Flask", "NumPy", "Pandas", "Django"], answer: 2 },
    { id: 7, q: "What is a Python decorator?", options: ["A way to add comments", "A function that modifies another function", "A UI element", "A database ORM"], answer: 1 },
    { id: 8, q: "What does PEP 8 define?", options: ["Python's runtime behavior", "Python code style guidelines", "A cryptography standard", "A network protocol"], answer: 1 },
  ],
  // ... other topics omitted for brevity (kept same as original)
};

const topics = Object.keys(questionBank);

const TOTAL_QUESTIONS = 5;

const Interview = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("setup"); // setup | interview | done
  const [selectedTopic, setSelectedTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(30);
  const [showFeedback, setShowFeedback] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [navigate, user]);

  useEffect(() => {
    if (phase !== "interview" || showFeedback) return;
    if (timer === 0) {
      handleNext(true);
      return;
    }
    const t = setTimeout(() => setTimer((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, phase, showFeedback]);

  const startInterview = () => {
    const pool = [...questionBank[selectedTopic]];
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, TOTAL_QUESTIONS);
    setQuestions(shuffled);
    setAnswers([]);
    setCurrent(0);
    setSelected(null);
    setTimer(30);
    setShowFeedback(false);
    setPhase("interview");
  };

  const handleSelect = (idx) => {
    if (showFeedback) return;
    setSelected(idx);
    setShowFeedback(true);
  };

  const handleNext = (timeout = false) => {
    const ans = timeout ? -1 : selected;
    const updatedAnswers = [...answers, { questionIndex: current, chosen: ans }];
    setAnswers(updatedAnswers);

    if (current + 1 >= questions.length) {
      saveResult(updatedAnswers);
      setPhase("done");
    } else {
      setCurrent((p) => p + 1);
      setSelected(null);
      setShowFeedback(false);
      setTimer(30);
    }
  };

  const saveResult = (finalAnswers) => {
    const score = Math.round(
      (finalAnswers.filter((a, i) => a.chosen === questions[i].answer).length /
        questions.length) *
        100
    );

    const result = {
      id: Date.now(),
      userId: user.id,
      topic: selectedTopic,
      date: new Date().toISOString(),
      score,
      total: questions.length,
      answers: finalAnswers.map((a, i) => ({
        question: questions[i].q,
        options: questions[i].options,
        chosen: a.chosen,
        correct: questions[i].answer,
      })),
    };

    const all = JSON.parse(localStorage.getItem("interviewResults") || "[]");
    all.push(result);
    localStorage.setItem("interviewResults", JSON.stringify(all));

    setTimeout(() => navigate(`/result/${result.id}`), 500);
  };

  const progress = ((current) / questions.length) * 100;
  const timerColor = timer <= 10 ? "#ef4444" : timer <= 20 ? "#f59e0b" : "#22c55e";

  if (phase === "setup") {
    return (
      <div className="interview-page">
        <div className="setup-card">
          <h1>🎯 Start a Mock Interview</h1>
          <p className="setup-sub">Choose a topic to begin your {TOTAL_QUESTIONS}-question session.</p>

          <div className="topic-grid">
            {topics.map((t) => (
              <button
                key={t}
                className={`topic-btn ${selectedTopic === t ? "selected" : ""}`}
                onClick={() => setSelectedTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            className="btn-begin"
            disabled={!selectedTopic}
            onClick={startInterview}
          >
            Begin Interview →
          </button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div className="interview-page">
      <div className="interview-card">
        <div className="interview-header">
          <span className="topic-label">{selectedTopic}</span>
          <span className="q-count">Question {current + 1} / {questions.length}</span>
          <span className="timer" style={{ color: timerColor, borderColor: timerColor }}>
            ⏱ {timer}s
          </span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="question-box">
          <p className="q-text">{q.q}</p>
        </div>

        <div className="options-grid">
          {q.options.map((opt, i) => {
            let cls = "option-btn";
            if (showFeedback) {
              if (i === q.answer) cls += " correct";
              else if (i === selected && i !== q.answer) cls += " wrong";
            } else if (selected === i) {
              cls += " selected";
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)}>
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                {opt}
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div className={`feedback-box ${selected === q.answer ? "correct-fb" : "wrong-fb"}`}>
            {selected === q.answer
              ? "✅ Correct!"
              : `❌ Incorrect. Correct answer: "${q.options[q.answer]}"`}
          </div>
        )}

        <div className="interview-footer">
          {showFeedback && (
            <button className="btn-next" onClick={() => handleNext(false)}>
              {current + 1 === questions.length ? "Finish & See Results" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Interview;
