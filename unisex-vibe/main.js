// main.js
// Manejo del carrito con localStorage
document.addEventListener("DOMContentLoaded", () => {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const listaCarrito = document.getElementById("lista-carrito");
  const btnPagar = document.getElementById("btn-pagar");

  // Productos disponibles (puedes agregar más)
  const productos = [
    { id: 1, nombre: "Camiseta Unisex Rosa", precio: 45000 },
    { id: 2, nombre: "Sudadera Morada", precio: 70000 },
    { id: 3, nombre: "Gorra Blanca Unisex", precio: 30000 },
    { id: 4, nombre: "Combo Unisex Vibe", precio: 85000 }
  ];

  // Renderizar productos en el index
  const seccionProductos = document.querySelector(".categorias");
  if (seccionProductos && !document.getElementById("productos-grid")) {
    const contenedor = document.createElement("div");
    contenedor.classList.add("grid");
    contenedor.id = "productos-grid";

    productos.forEach(p => {
      const div = document.createElement("div");
      div.classList.add("cat");
      div.innerHTML = `
        <h3>${p.nombre}</h3>
        <p><strong>$${p.precio.toLocaleString()}</strong></p>
        <button class="agregar-btn" data-id="${p.id}">Agregar al carrito 🛍️</button>
      `;
      contenedor.appendChild(div);
    });

    seccionProductos.appendChild(contenedor);
  }

  // Escuchar clics en los botones de agregar
  document.body.addEventListener("click", e => {
    if (e.target.classList.contains("agregar-btn")) {
      const id = parseInt(e.target.dataset.id);
      const producto = productos.find(p => p.id === id);

      if (producto) {
        carrito.push(producto);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        alert(`🛒 ${producto.nombre} agregado al carrito`);
      }
    }
  });

  // Mostrar carrito (si está en carrito.html)
  if (listaCarrito) {
    mostrarCarrito();

    // Evento pagar
    btnPagar?.addEventListener("click", () => {
      if (carrito.length === 0) {
        alert("Tu carrito está vacío 🛍️");
        return;
      }
      window.location.href = "pago.html";
    });
  }

  // Función para mostrar carrito
  function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    if (carrito.length === 0) {
      listaCarrito.innerHTML = "<p>Tu carrito está vacío 🛒</p>";
      return;
    }

    carrito.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("cat");
      div.innerHTML = `
        <h3>${item.nombre}</h3>
        <p>Precio: $${item.precio.toLocaleString()}</p>
        <button class="eliminar-btn" data-index="${index}">Eliminar ❌</button>
      `;
      listaCarrito.appendChild(div);
    });

    // Eliminar producto del carrito
    document.querySelectorAll(".eliminar-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        carrito.splice(index, 1);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
      });
    });
  }
});
