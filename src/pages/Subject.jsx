import { useState } from "react"; // Added useState
import { useParams, useNavigate } from "react-router-dom";
import { subjectResources } from "../data"; 

export default function Subject() {
  const { name } = useParams();
  const navigate = useNavigate();

  // 1. STATE DEFINITIONS (These were missing!)
  const [filter, setFilter] = useState("all");
  const [savedMessage, setSavedMessage] = useState("");

  // 2. Decode the URL
  const decodedName = decodeURIComponent(name);
  const resources = subjectResources[decodedName];

  // 3. SAFETY NET: If the subject data doesn't exist
  if (!resources) {
    return (
      <div className="subject-page" style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Oops! Content for {decodedName} is coming soon.</h2>
        <button onClick={() => navigate("/")}>Go Back Home</button>
      </div>
    );
  }

  // 4. FILTER LOGIC
  const filteredResources = resources.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  // 5. SAVE LOGIC
  const handleSave = (item) => {
    const savedItems = JSON.parse(localStorage.getItem("savedResources")) || [];
    
    if (!savedItems.some(saved => saved.link === item.link)) {
      const newSaved = [...savedItems, { ...item, subject: decodedName }];
      localStorage.setItem("savedResources", JSON.stringify(newSaved));
      
      setSavedMessage(`✅ Saved: ${item.title}`);
      setTimeout(() => setSavedMessage(""), 3000);
    } else {
      setSavedMessage("ℹ️ Already in your saved list");
      setTimeout(() => setSavedMessage(""), 3000);
    }
  };

  return (
    <div className="subject-page">
      <h1>{decodedName} Resources</h1>
      
      {/* FILTER DROPDOWN */}
      <div className="filter-container" style={{ margin: "20px 0", textAlign: "left" }}>
        <label style={{ marginRight: "10px", opacity: 0.8 }}>Filter by type:</label>
        <select 
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "8px", borderRadius: "8px", background: "rgba(255,255,255,0.1)", color: "white" }}
        >
          <option value="all">All Types</option>
          <option value="video">🎥 Videos Only</option>
          <option value="article">📄 Articles Only</option>
        </select>
      </div>

      {/* TOAST NOTIFICATION */}
      {savedMessage && <div className="save-toast">{savedMessage}</div>}

      {/* RESOURCE GRID */}
      <div className="resource-grid">
        {filteredResources.map((item, index) => (
          <div key={index} className="resource-card">
            <p><strong>{item.title}</strong></p>
            <p style={{ opacity: 0.7, fontSize: "12px", textTransform: "uppercase" }}>
              {item.type === "video" ? "🎥 Video" : "📄 Article"}
            </p>
            
            <div className="button-group" style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "15px" }}>
              <button onClick={() => window.open(item.link, "_blank")}>
                View Resource
              </button>
              <button 
                onClick={() => handleSave(item)}
                style={{ background: "rgba(255,255,255,0.1)", fontSize: "13px" }}
              >
                Save for later
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}