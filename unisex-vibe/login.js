import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// 🎨 Elementos del DOM
const loginForm = document.getElementById("loginForm");
const registerLink = document.getElementById("registerLink");
const extraFields = document.getElementById("extraFields");
const forgotPasswordLink = document.getElementById("forgotPasswordLink");

let isRegistering = false;

// 🔄 Cambiar entre iniciar sesión y registrarse
registerLink.addEventListener("click", (e) => {
  e.preventDefault();
  isRegistering = !isRegistering;

  document.querySelector("h2").textContent = isRegistering
    ? "Crea tu cuenta"
    : "Inicia sesión o crea tu cuenta";

  document.getElementById("loginBtn").textContent = isRegistering
    ? "Registrarse"
    : "Iniciar Sesión";

  registerLink.textContent = isRegistering
    ? "¿Ya tienes cuenta? Inicia sesión"
    : "¿No tienes cuenta? Regístrate aquí";

  extraFields.style.display = isRegistering ? "block" : "none";
});

// 🚀 Manejar envío del formulario
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const nombre = document.getElementById("nombre")?.value.trim();
  const apellido = document.getElementById("apellido")?.value.trim();

  try {
    if (isRegistering) {
      if (!nombre || !apellido) {
        return Swal.fire({
          icon: "warning",
          title: "Campos incompletos",
          text: "Por favor, completa tu nombre y apellido.",
          confirmButtonColor: "#000"
        });
      }

      // Crear nueva cuenta
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Guardar info adicional en Firestore
      await setDoc(doc(db, "usuarios", user.uid), {
        nombre,
        apellido,
        email,
        creado: new Date().toISOString()
      });

      Swal.fire({
        icon: "success",
        title: "Cuenta creada 🎉",
        text: `Bienvenido/a ${nombre}!`,
        showConfirmButton: false,
        timer: 2000,
        background: "#fff",
        color: "#333"
      });
      setTimeout(() => (window.location.href = "index.html"), 2000);
    } else {
      // Iniciar sesión existente
      await signInWithEmailAndPassword(auth, email, password);
      Swal.fire({
        icon: "success",
        text: "Inicio de sesión exitoso.",
        showConfirmButton: false,
        timer: 1500,
        background: "#fff",
        color: "#333"
      });
      setTimeout(() => (window.location.href = "index.html"), 1500);
    }
  } catch (error) {
    const errorMsg = getErrorMessage(error.code);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: errorMsg,
      confirmButtonColor: "#ff6b6b",
      background: "#fff",
      color: "#333"
    });
  }
});

// 🧠 Mensajes de error Firebase
function getErrorMessage(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "El correo ya está registrado.";
    case "auth/invalid-email":
      return "El correo electrónico no es válido.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/user-not-found":
      return "Usuario no encontrado.";
    case "auth/wrong-password":
      return "Contraseña incorrecta.";
    default:
      return "Ocurrió un error. Intenta de nuevo.";
  }
}

// 🔐 Recuperar contraseña
if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();

    if (!email) {
      return Swal.fire({
        icon: "warning",
        title: "Campo vacío",
        text: "Por favor, ingresa tu correo electrónico.",
        confirmButtonColor: "#000"
      });
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Swal.fire({
        icon: "info",
        title: "Correo enviado 📩",
        text: "Revisa tu bandeja de entrada para restablecer la contraseña.",
        confirmButtonColor: "#000",
        background: "#fff",
        color: "#333"
      });
    } catch (error) {
      const errorMsg = getErrorMessage(error.code);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: errorMsg,
        confirmButtonColor: "#ff6b6b"
      });
    }
  });
}

// 👀 Detectar usuario logueado
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Usuario activo:", user.email);
  } else {
    console.log("Ningún usuario conectado");
  }
});
