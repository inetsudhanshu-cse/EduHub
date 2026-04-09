const express = require("express");
const cors = require("cors");

// ==========================================
// 1. App Configuration
// ==========================================
const app = express();
const PORT = 5000;

// Enable CORS so your React frontend is allowed to talk to this backend
app.use(cors());
// Tell Express to automatically parse incoming JSON data from the frontend
app.use(express.json());

// ==========================================
// 2. API Keys
// ==========================================
// Note for interviews: In a real company, this is usually hidden in a .env file.
// For learning and local projects, storing it as a variable is perfectly fine!
const GEMINI_API_KEY = "YOUR API KEY"; 

// ==========================================
// 3. API Routes
// ==========================================

/**
 * POST /api/ai
 * 1. Takes a question from the React frontend.
 * 2. Gets a smart answer from Gemini AI.
 * 3. Tries to get a quick summary from Wikipedia.
 * 4. Sends everything back to React.
 */
app.post("/api/ai", async (req, res) => {
  const { question } = req.body;

  // Make sure the frontend actually sent a question
  if (!question) {
    return res.status(400).json({ answer: "Error: No question was provided." });
  }

  try {
    // --- Step 1: Ask Google Gemini AI ---
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a strict but helpful computer science tutor. Explain in simple steps:\n\n${question}`
                }
              ]
            }
          ]
        })
      }
    );

    const geminiData = await geminiResponse.json();

    // Handle Google API errors (like if your free quota is exceeded)
    if (geminiData.error) {
      return res.status(502).json({ 
        answer: `Google API Error: ${geminiData.error.message}` 
      });
    }

    // Extract the actual text answer from Gemini's complex JSON response
    const aiAnswer = 
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || 
      "I couldn't generate a response for that.";

    // --- Step 2: Ask Wikipedia (Fallback System) ---
    let wikiData = null;
    try {
      const wikiRes = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(question)}`
      );
      if (wikiRes.ok) {
        wikiData = await wikiRes.json();
      }
    } catch (wikiErr) {
      // If Wikipedia fails, we just ignore it and move on
      console.warn("Wikipedia fetch failed, skipping fallback.");
    }

    // --- Step 3: Send the combined data back to React ---
    res.json({
      answer: aiAnswer,
      source: wikiData?.content_urls?.desktop?.page || null,
      description: wikiData?.extract || null
    });

  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({ answer: "An internal server error occurred." });
  }
});

// ==========================================
// 4. Start the Server
// ==========================================
app.listen(PORT, () => {
  console.log(`🚀 Server running perfectly at http://localhost:${PORT}`);
});