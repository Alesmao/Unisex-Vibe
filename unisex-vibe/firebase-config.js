// firebase-config.js
// Configuración e inicialización de Firebase para Unisex Vibe

// Importar funciones necesarias desde la CDN oficial
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-analytics.js"; // opcional

// Configuración de tu app web (Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyAWIqky4pITWtR5JTJqklRNwAcg0XZv3ik",
  authDomain: "unisex-vibe.firebaseapp.com",
  projectId: "unisex-vibe",
  storageBucket: "unisex-vibe.appspot.com", // ✅ corregido
  messagingSenderId: "223544162669",
  appId: "1:223544162669:web:09685dceb19c1c6f928264",
  measurementId: "G-PVKSR2K3TP"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // ⚠️ opcional, puede fallar en local sin HTTPS

// Exportar servicios para usar en el resto del proyecto
export const auth = getAuth(app);
export const db = getFirestore(app);
// export { app, analytics }; // opcional
export { app };
