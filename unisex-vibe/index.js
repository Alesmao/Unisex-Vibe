// index.js
// Muestra productos y gestiona el carrito con notificaciones modernas

import { auth } from "./firebase-config.js";
import { signOut } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const listaProductos = document.getElementById("lista-productos");

  // 🧢 Productos de ejemplo
  const productos = [
    { id: 1, nombre: "Camiseta Oversize", precio: 60000, imagen: "images/UNISEX.JPG" },
    { id: 2, nombre: "Jean Unisex", precio: 120000, imagen: "images/JEAN.JPG" },
    { id: 3, nombre: "Gorra Negra", precio: 40000, imagen: "images/IMAGE.WEBP" },
    { id: 4, nombre: "Sudadera Vibe", precio: 95000, imagen: "images/SUDADERA.JPG" },
    { id: 5, nombre: "Camisa Casual", precio: 80000, imagen: "images/camisa.jpg" }
  ];

  // 🧩 Mostrar productos
  listaProductos.innerHTML = productos.map(p => `
    <div class="cat">
      <img src="${p.imagen}" alt="${p.nombre}" class="producto-img">
      <h4>${p.nombre}</h4>
      <p>$${p.precio.toLocaleString()}</p>
      <button 
        class="agregar-carrito" 
        data-id="${p.id}" 
        data-nombre="${p.nombre}" 
        data-precio="${p.precio}" 
        data-imagen="${p.imagen}">
        Agregar al carrito 🛒
      </button>
    </div>
  `).join("");

  // 🛒 Manejar clics en "Agregar al carrito"
  const botones = document.querySelectorAll(".agregar-carrito");
  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      const producto = {
        id: btn.dataset.id,
        nombre: btn.dataset.nombre,
        precio: parseFloat(btn.dataset.precio),
        imagen: btn.dataset.imagen
      };

      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

      const existe = carrito.find(p => p.id === producto.id);
      if (existe) {
        Swal.fire({
          icon: "warning",
          title: "Producto ya en el carrito 🛒",
          text: `${producto.nombre} ya está agregado.`,
          confirmButtonText: "Entendido",
          confirmButtonColor: "#ffb703",
          background: "#fffefc",
          color: "#333",
          backdrop: "rgba(0,0,0,0.3)"
        });
        return;
      }

      carrito.push(producto);
      localStorage.setItem("carrito", JSON.stringify(carrito));

      Swal.fire({
        icon: "success",
        title: "¡Agregado al carrito!",
        html: `<b>${producto.nombre}</b> se añadió correctamente 🛍️`,
        showConfirmButton: false,
        timer: 1800,
        timerProgressBar: true,
        background: "#f7fff5",
        color: "#333",
        backdrop: "rgba(0,0,0,0.3)"
      });
    });
  });

  // 🔒 Cerrar sesión
  const btnLogout = document.getElementById("btnLogout");
  if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
      try {
        await signOut(auth);
        Swal.fire({
          icon: "success",
          title: "Sesión cerrada correctamente 👋",
          showConfirmButton: false,
          timer: 1800,
          timerProgressBar: true,
          background: "#fff",
          color: "#333",
          backdrop: "rgba(0,0,0,0.4)"
        });
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1800);
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
        Swal.fire({
          icon: "error",
          title: "Error al cerrar sesión",
          text: "❌ Intenta nuevamente.",
          confirmButtonColor: "#ff6b6b",
          background: "#fff",
          color: "#333",
          backdrop: "rgba(0,0,0,0.4)"
        });
      }
    });
  }
});
