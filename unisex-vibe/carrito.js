// carrito.js
import { db, auth } from "./firebase-config.js";
import { addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("🛒 Cargando carrito.js...");

  const listaCarrito = document.getElementById("carrito-items");
  const totalSpan = document.getElementById("total");
  const btnPagar = document.getElementById("btn-pagar");
  const modalPago = document.getElementById("pago-modal");
  const cerrarPago = document.getElementById("cerrar-pago");
  const referenciaDiv = document.getElementById("referencia");
  const botonesPago = document.querySelectorAll(".pago-opcion");
  const confirmarPagoBtn = document.getElementById("confirmar-pago");
  const spinner = document.getElementById("spinner");
  const mensajeFinal = document.getElementById("mensaje-final");
  const modalOverlay = document.getElementById("modal-overlay");

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let metodoSeleccionado = null;
  let referenciaGenerada = null;
  let totalGlobal = 0;

  // ✅ Mostrar carrito
  function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    if (carrito.length === 0) {
      listaCarrito.innerHTML = "<p>🛒 Tu carrito está vacío</p>";
      totalSpan.textContent = "Total: $0";
      btnPagar.disabled = true;
      return;
    }

    let total = 0;
    carrito.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("carrito-item");

      const imgSrc = item.imagen || "images/default.png";

      div.innerHTML = `
        <div class="carrito-info">
          <img src="${imgSrc}" alt="${item.nombre}" class="carrito-img" onerror="this.src='images/default.png'">
          <div>
            <h4>${item.nombre}</h4>
            <p>Precio: $${Number(item.precio).toLocaleString()}</p>
          </div>
        </div>
        <button class="eliminar-item" data-index="${index}">🗑️</button>
      `;

      listaCarrito.appendChild(div);
      total += Number(item.precio);
    });

    totalGlobal = total;
    totalSpan.textContent = "Total: $" + total.toLocaleString();

    document.querySelectorAll(".eliminar-item").forEach(btn => {
      btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        eliminarDelCarrito(index);
      });
    });
  }

  function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  }

  mostrarCarrito();

  // ✅ Modal de pago
  btnPagar.addEventListener("click", () => {
    if (carrito.length > 0) {
      modalPago.style.display = "flex";
    }
  });

  cerrarPago.addEventListener("click", () => {
    modalPago.style.display = "none";
    referenciaDiv.innerHTML = "";
  });

  modalOverlay?.addEventListener("click", () => {
    modalPago.style.display = "none";
  });

  // ✅ Seleccionar método
  botonesPago.forEach(btn => {
    btn.addEventListener("click", () => {
      botonesPago.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");

      metodoSeleccionado = btn.dataset.metodo;
      referenciaGenerada = generarReferencia(metodoSeleccionado);

      referenciaDiv.innerHTML = `
        <p><strong>Método:</strong> ${metodoSeleccionado}</p>
        <p><strong>Referencia:</strong> <span>${referenciaGenerada}</span></p>
        <p><strong>Total:</strong> $${totalGlobal.toLocaleString()}</p>
      `;

      confirmarPagoBtn.disabled = false;
    });
  });

  // ✅ Confirmar pago
  confirmarPagoBtn.addEventListener("click", async () => {
    if (!metodoSeleccionado) {
      alert("Selecciona un método de pago primero.");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      alert("⚠️ Debes iniciar sesión antes de pagar.");
      return;
    }

    confirmarPagoBtn.disabled = true;
    spinner.style.display = "inline-block";

    try {
      console.log("Intentando guardar pedido en Firestore...");

      await addDoc(collection(db, "pedidos"), {
        usuario: user.email,
        productos: carrito.map(i => i.nombre),
        total: totalGlobal,
        metodoPago: metodoSeleccionado,
        referencia: referenciaGenerada,
        estado: "Compra finalizada",
        fecha: serverTimestamp()
      });

      console.log("Pedido guardado correctamente ✅");

      // Guardar pedido local
      const pedido = {
        referencia: referenciaGenerada,
        total: totalGlobal,
        metodo: metodoSeleccionado,
        items: carrito
      };
      localStorage.setItem("ultimoPedido", JSON.stringify(pedido));

      // Vaciar carrito
      localStorage.removeItem("carrito");
      carrito = [];
      mostrarCarrito();

      mensajeFinal.innerHTML = `
        <div class="success">
          <h4>✅ Compra realizada con éxito</h4>
          <p>Referencia: <strong>${referenciaGenerada}</strong></p>
          <p>Redirigiendo a la página de confirmación...</p>
        </div>
      `;

      // 🔁 Redirigir con seguridad
      setTimeout(() => {
        window.location.replace("pedido-exitoso.html");
      }, 1500);

    } catch (err) {
      console.error("❌ Error detallado:", err);
      alert("Error al guardar el pedido: " + err.message);
      mensajeFinal.innerHTML = `<div class="error">❌ No se pudo procesar el pago. Intenta nuevamente.</div>`;
    } finally {
      spinner.style.display = "none";
    }
  });

  function generarReferencia(metodo) {
    const prefijo = metodo.slice(0, 2).toUpperCase();
    const random = Math.floor(100000 + Math.random() * 900000);
    return `${prefijo}-${random}`;
  }
});
