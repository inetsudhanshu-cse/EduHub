import { useState } from "react";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";

// Components
import Subject from "./pages/Subject";
import Saved from "./pages/Saved";
import Login from "./pages/Login"; 

// ---------------- SUBJECT DATA ----------------
const subjects = [
  { name: "DSA", desc: "Data Structures & Algorithms" },
  { name: "OS", desc: "Operating Systems" },
  { name: "DBMS", desc: "Database Management Systems" },
  { name: "CN", desc: "Computer Networks" },
  { name: "OOP", desc: "Object Oriented Programming" },
  { name: "Java", desc: "Java Programming Language" },
  { name: "Python", desc: "Python Programming Basics to Advanced" },
  { name: "C", desc: "C Programming Fundamentals" },
  { name: "C++", desc: "C++ STL & Advanced Concepts" },
  { name: "Web Dev", desc: "HTML, CSS, JavaScript, React" },
  { name: "React", desc: "React.js Complete Guide" },
  { name: "Node.js", desc: "Backend Development with Node.js" },
  { name: "Express", desc: "Express.js REST APIs" },
  { name: "MongoDB", desc: "NoSQL Database Management" },
  { name: "Machine Learning", desc: "ML Basics to Advanced" },
];

export default function App() {
  const navigate = useNavigate();

  // ---------------- STATE ----------------
  const [search, setSearch] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isAIOpen, setIsAIOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")) || null
  );

  // ---------------- AI LOGIC ----------------
  const handleAskAI = async () => {
    if (!question.trim()) return alert("Please enter a question");
    
    setIsAIOpen(true); // Open full-screen overlay
    setAnswer("Thinking..."); 

    try {
      const res = await fetch("http://localhost:5000/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setAnswer(data.answer);
    } catch (err) {
      console.error(err);
      setAnswer("Error connecting to AI. Make sure the backend server is running on port 5000!");
    }
  };

  // ---------------- AUTH ----------------
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
    navigate("/"); 
  };

  // ---------------- FILTER ----------------
  const filtered = subjects.filter((sub) =>
    sub.name.toLowerCase().includes(search.toLowerCase())
  );

  // ---------------- UI ----------------
  return (
    <div className="app-wrapper">

      {/* NAVBAR */}
      <div className="navbar">
        <h1 onClick={() => navigate("/")} style={{ cursor: "pointer" }}>EduHub</h1>

        <div className="nav-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/saved")}>Saved</span>

          {user && isLoggedIn && (
            <div className="user-info">
              <img src={user.photo} alt="profile" />
              <span>{user.name}</span>
            </div>
          )}

          {isLoggedIn ? (
            <button onClick={logout} className="logout-btn">Logout</button>
          ) : (
            <button onClick={() => navigate("/login")} className="login-btn">Login</button>
          )}
        </div>
      </div>

      {/* ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <div className="app">
              <div className="hero">
                <h2>Learn Smarter, Not Harder</h2>
                <p>Your AI-powered academic companion</p>

                {/* NEW: AI Search Bar in Hero Section */}
                <div className="hero-ai-input">
                  <input
                    placeholder="Ask a quick doubt (e.g., What is Bubblesort?)"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  />
                  <button onClick={handleAskAI}>Ask AI</button>
                </div>

                {/* Change this line */}
<div className="section-separator">--- SEARCH SUBJECTS ---</div>

                <input
                  type="text"
                  className="subject-search"
                  placeholder="Filter subjects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="grid">
                {filtered.map((sub, index) => (
                  <div key={index} className="card">
                    <h2>{sub.name}</h2>
                    <p>{sub.desc}</p>
                    <button
                      onClick={() =>
                        navigate(`/subject/${encodeURIComponent(sub.name)}`)
                      }
                    >
                      Explore
                    </button>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <Route path="/saved" element={<Saved />} />
        <Route path="/subject/:name" element={<Subject />} />
        <Route 
          path="/login" 
          element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} 
        />
      </Routes>

      {/* FULL-SCREEN AI MODAL */}
      {isAIOpen && (
        <div className="ai-modal-overlay">
          <div className="ai-modal-content">
            <button className="close-btn" onClick={() => setIsAIOpen(false)}>✕ Close</button>
            <h3>🤖 AI Tutor Response</h3>
            <div className="ai-full-answer">
              {answer}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}