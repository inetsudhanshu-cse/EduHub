import { useEffect, useState } from "react";

export default function Saved() {
  const [saved, setSaved] = useState([]);

  // Load data when the page opens
  useEffect(() => {
    // IMPORTANT: Make sure this key "savedResources" matches what you used in Subject.jsx
    const data = JSON.parse(localStorage.getItem("savedResources")) || [];
    setSaved(data);
  }, []);

  const removeItem = (index) => {
    const updated = saved.filter((_, i) => i !== index);
    setSaved(updated);
    localStorage.setItem("savedResources", JSON.stringify(updated));
  };

  return (
    <div className="subject-page">
      <h1>⭐ Your Saved Resources</h1>

      {saved.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <p style={{ opacity: 0.7 }}>
            No saved resources yet. Start exploring subjects!
          </p>
        </div>
      ) : (
        <div className="resource-grid">
          {saved.map((item, index) => (
            <div key={index} className="resource-card">
              {/* Subject tag */}
              <div style={{ marginBottom: "10px" }}>
                <small style={{ 
                  background: "rgba(0, 198, 255, 0.2)", 
                  padding: "4px 8px", 
                  borderRadius: "5px",
                  fontSize: "10px",
                  textTransform: "uppercase"
                }}>
                  📚 {item.subject}
                </small>
              </div>

              <p style={{ fontWeight: "600", marginBottom: "15px" }}>
                {item.type === "video" ? "🎥" : "📄"} {item.title}
              </p>

              <div className="button-group">
                <button onClick={() => window.open(item.link, "_blank")}>
                  Open Resource
                </button>
                
                <button 
                  onClick={() => removeItem(index)}
                  style={{ 
                    background: "rgba(255, 71, 71, 0.1)", 
                    color: "#ff4757",
                    marginTop: "8px" 
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}