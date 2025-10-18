import { db, auth } from "./firebase-config.js";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

// Espera a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------
  // ELEMENTOS DEL DOM
  // ------------------------------
  const btnPagar = document.getElementById("btn-pagar");
  const modalPago = document.getElementById("pago-modal");
  const cerrarPago = document.getElementById("cerrar-pago");
  const referenciaDiv = document.getElementById("referencia");
  const botonesPago = document.querySelectorAll(".pago-opcion");

  if (!btnPagar || !modalPago) {
    console.error("❌ No se encontraron los elementos del DOM para el pago.");
    return;
  }

  // Simulación de producto
  const producto = "Combo Unisex Vibe";
  const precio = 85000;
  let metodoSeleccionado = null;

  // ------------------------------
  // ABRIR Y CERRAR MODAL
  // ------------------------------
  btnPagar.addEventListener("click", () => {
    modalPago.style.display = "flex";
  });

  cerrarPago.addEventListener("click", () => {
    modalPago.style.display = "none";
    referenciaDiv.textContent = "";
  });

  // ------------------------------
  // SELECCIONAR MÉTODO DE PAGO
  // ------------------------------
  botonesPago.forEach(btn => {
    btn.addEventListener("click", async () => {
      metodoSeleccionado = btn.dataset.metodo;
      const referencia = generarReferencia(metodoSeleccionado);
      referenciaDiv.innerHTML = `<p>Referencia generada: <strong>${referencia}</strong></p>`;

      try {
        const user = auth.currentUser;
        if (!user) {
          alert("⚠️ Debes iniciar sesión antes de hacer un pedido.");
          return;
        }

        // Guardar pedido en Firebase
        await addDoc(collection(db, "pedidos"), {
          usuario: user.email,
          producto,
          precio,
          metodoPago: metodoSeleccionado,
          referencia,
          estado: "Pedido Finalizado",
          fecha: serverTimestamp()
        });

        alert(`✅ Pedido confirmado con ${metodoSeleccionado}.
Referencia: ${referencia}`);

        modalPago.style.display = "none";
        referenciaDiv.textContent = "";

      } catch (error) {
        console.error("❌ Error al guardar pedido:", error);
        alert("❌ Error al procesar el pedido. Revisa la consola.");
      }
    });
  });

  // ------------------------------
  // GENERAR REFERENCIA ÚNICA
  // ------------------------------
  function generarReferencia(metodo) {
    const prefijos = {
      Nequi: "NQ-",
      Bancolombia: "BC-",
      PSP: "PS-"
    };
    const random = Math.floor(100000 + Math.random() * 900000);
    return `${prefijos[metodo]}${random}`;
  }
});
