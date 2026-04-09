import { useState } from "react";
import { useNavigate } from "react-router-dom";

// 1. We must import the Firebase tools we need
import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { auth, provider } from "../firebase"; // Make sure this path points to your firebase.js

// We pass setIsLoggedIn as a prop from App.jsx so the whole app knows you logged in
export default function Login({ setIsLoggedIn, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ==========================================
  // Login Method 1: Google Popup
  // ==========================================
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Save to localStorage
      localStorage.setItem("token", user.accessToken);
      localStorage.setItem("user", JSON.stringify({
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      }));

      setIsLoggedIn(true);
      navigate("/"); // Send them back to the homepage

    } catch (err) {
      console.error(err);
      alert("Google login failed");
    }
  };

  // ==========================================
  // Login Method 2: Email & Password
  // ==========================================
  const handleEmailLogin = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you submit the form
    
    if (!email || !password) {
      return alert("Please enter both email and password");
    }

    try {
      // Use Firebase's built-in email login function
      const result = await signInWithEmailAndPassword(auth, email, password);
      const user = result.user;

      localStorage.setItem("token", user.accessToken);
      localStorage.setItem("user", JSON.stringify({
        // Email users don't automatically have names/photos like Google users do, so we provide defaults
        name: user.displayName || "Student", 
        email: user.email,
        photo: user.photoURL || "https://cdn-icons-png.flaticon.com/512/149/149071.png" 
      }));

      setIsLoggedIn(true);
      navigate("/"); // Send them back to the homepage

    } catch (err) {
      console.error(err);
      alert("Invalid email or password. Please try again.");
    }
  };

  // ==========================================
  // UI Render
  // ==========================================
  return (
    <div className="app">
      <div className="ai-box" style={{ marginTop: "100px" }}>
        <h2>Welcome Back 👋</h2>
        <p style={{ opacity: 0.8, fontSize: "14px", marginBottom: "20px" }}>
          Login to access your saved resources
        </p>

        {/* Email Form */}
        <form onSubmit={handleEmailLogin} className="ai-input-group">
          <input 
            type="email" 
            placeholder="Email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
          <button type="submit">Login with Email</button>
        </form>

        <div style={{ margin: "20px 0", opacity: 0.5 }}>--- OR ---</div>

        {/* Google Button */}
        <button 
          onClick={handleGoogleLogin} 
          style={{ background: "#ea4335", color: "white" }} // Google Red
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}