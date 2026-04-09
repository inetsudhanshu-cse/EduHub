# 🚀 EduHub: AI-Powered Academic Companion

EduHub is a modern, full-stack educational platform designed to help students learn complex Computer Science subjects faster. It combines a curated resource library with a real-time AI tutor powered by Google Gemini.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React-61dafb?logo=react)
![Node](https://img.shields.io/badge/backend-Node.js-339933?logo=node.js)
![Firebase](https://img.shields.io/badge/auth-Firebase-ffca28?logo=firebase)

---

## 🌟 Key Features

### 🤖 1. Real-Time AI Tutor
- **Full-Screen AI Modal:** An immersive, glassmorphism-styled interface for asking academic doubts.
- **Gemini 1.5 Flash Integration:** Connects to Google's Generative AI to provide step-by-step explanations for CS topics.
- **Smart Hero Integration:** The AI search bar is placed front-and-center for immediate student assistance.

### 🔐 2. Hybrid Authentication
- **Google Sign-In:** One-click secure login using Firebase Authentication.
- **Email/Password Auth:** Standard login flow for scalable user management.
- **Protected State:** Syncs user profile data (name, photo) across the navbar and internal pages.

### 📚 3. Curated Resource Library
- **Subject-Specific Hubs:** Dedicated pages for DSA, OS, DBMS, Web Dev, Machine Learning, and more.
- **Multi-Format Content:** Filterable resources including Video Lectures (YouTube) and Technical Articles/Documentation.
- **Smart Filtering:** A dynamic dropdown system allows users to switch between content types seamlessly.

### 📂 4. Persistence & Personalization
- **Save for Later:** Users can save specific resources to their "Starred" list.
- **Local Storage Sync:** Saved items and authentication tokens persist even after closing the browser.
- **Toast Notifications:** Real-time feedback when items are saved or removed.

### 🎨 5. Modern UI/UX (Glassmorphism)
- **Responsive Grid:** A fluid layout that adapts to mobile, tablet, and desktop screens.
- **Premium Aesthetics:** Deep gradient backgrounds, backdrop blurs, and interactive hover effects.
- **Search-First Design:** Optimized for quick navigation to specific CS subjects.

---

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- React Router DOM (Navigation)
- CSS3 (Custom Glassmorphism & Animations)
- Firebase SDK (Auth)

**Backend:**
- Node.js & Express
- Google Generative AI SDK (Gemini API)
- CORS & JSON Middleware

---

## 🚀 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/inetsudhanshu-cse/EduHub.git](https://github.com/inetsudhanshu-cse/EduHub.git)
2.Setup Backend:
Bash
cd server
npm install
# Create a .env file and add:
# GEMINI_API_KEY=your_key_here
node index.js

3.Setup Frontend:
Bash
# In the root directory
npm install
npm run dev
   cd EduHub

📸 Screenshots
<img width="1903" height="887" alt="Screenshot 2026-04-10 045129" src="https://github.com/user-attachments/assets/a05c4ff5-7e3b-4dca-bc5d-c1a5fd4cb6ba" />
<img width="1886" height="877" alt="Screenshot 2026-04-10 045212" src="https://github.com/user-attachments/assets/9edd2b68-fddc-4697-b976-6cd209ab5b93" />
👨‍💻 Author
Sudhanshu Kumar Computer Science Engineering Student @ SLIET


   
