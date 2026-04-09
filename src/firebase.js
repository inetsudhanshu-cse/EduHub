// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAM8HSJAlUWB8ms-szi-AJ_8DM8UIYmToI",
  authDomain: "eduhub-c8811.firebaseapp.com",
  projectId: "eduhub-c8811",
  storageBucket: "eduhub-c8811.firebasestorage.app",
  messagingSenderId: "443110511260",
  appId: "1:443110511260:web:69759eb438f3f72a185359",
  measurementId: "G-5ZVBRPY7KH"
};

const app = initializeApp(firebaseConfig);

// 🔥 IMPORTANT: create instances
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ✅ EXPORT THEM PROPERLY
export { auth, provider };