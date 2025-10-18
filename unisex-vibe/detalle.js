document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("detalle-producto");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    contenedor.innerHTML = `<p class="text-center text-danger">⚠️ Producto no encontrado.</p>`;
    return;
  }

  // 🔹 Recuperar todos los productos del localStorage (guardados desde productos.js)
  const productos = JSON.parse(localStorage.getItem("productos_todos")) || [];
  const producto = productos.find(p => p.id == id);

  if (!producto) {
    contenedor.innerHTML = `<p class="text-center text-danger">❌ No se encontró el producto solicitado.</p>`;
    return;
  }

  // 🧾 Mostrar el producto con talla incluida
  contenedor.innerHTML = `
    <div class="row align-items-center justify-content-center">
      <div class="col-md-5 text-center">
        <img src="${producto.imagen}" alt="${producto.nombre}" class="img-fluid rounded shadow-sm" />
      </div>
      <div class="col-md-6">
        <h2 class="fw-bold">${producto.nombre}</h2>
        <p class="text-secondary mt-3">${producto.descripcion}</p>
        <h4 class="text-danger fw-bold mt-3">$${producto.precio.toLocaleString()}</h4>
        <p class="mt-2"><strong>Talla:</strong> ${producto.talla}</p>
        <button id="btn-carrito" class="btn btn-dark mt-4">🛒 Agregar al carrito</button>
      </div>
    </div>
  `;

  // 🛒 Agregar al carrito con alerta estilizada
  document.getElementById("btn-carrito").addEventListener("click", () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(producto);
    localStorage.setItem("carrito", JSON.stringify(carrito));

    Swal.fire({
      icon: "success",
      title: "¡Producto agregado al carrito! 🛍️",
      text: `${producto.nombre} fue añadido correctamente.`,
      confirmButtonColor: "#000",
      background: "#fff",
      color: "#333",
      backdrop: "rgba(0,0,0,0.35)"
    });
  });
});
