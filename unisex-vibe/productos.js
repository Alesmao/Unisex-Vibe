document.addEventListener("DOMContentLoaded", () => {
  const listaProductos = document.getElementById("lista-productos");
  const titulo = document.getElementById("titulo-categoria");

  // 🔍 Detectar categoría desde la URL
  const params = new URLSearchParams(window.location.search);
  const categoria = params.get("cat") || "todos";

  // 🧩 Productos por categoría con descripción y talla
  const productos = {
    ellos: [
      { nombre: "Camisa Denim", precio: 85000, imagen: "images/Camisa Denim.jpg", descripcion: "Camisa de mezclilla clásica, cómoda y duradera para un look casual.", talla: "M" },
      { nombre: "Camiseta Casual", precio: 60000, imagen: "images/Camiseta Casual.jpg", descripcion: "Camiseta ligera de algodón, ideal para el día a día.", talla: "L" },
      { nombre: "Pantalón Slim", precio: 110000, imagen: "images/Pantalón Slim.jpg", descripcion: "Pantalón corte ajustado con diseño moderno y flexible.", talla: "M" },
      { nombre: "Chaqueta Negra", precio: 150000, imagen: "images/Chaqueta Negra.jpg", descripcion: "Chaqueta urbana de poliéster, resistente al viento y al agua.", talla: "L" },
      { nombre: "Sudadera Deportiva", precio: 95000, imagen: "images/Sudadera Deportiva.jpg", descripcion: "Sudadera con capucha, perfecta para entrenamiento o descanso.", talla: "XL" },
      { nombre: "Short Street", precio: 65000, imagen: "images/Short Street.jpg", descripcion: "Short cómodo con estilo callejero, ideal para climas cálidos.", talla: "M" },
      { nombre: "Hoodie Classic", precio: 120000, imagen: "images/Hoodie Classic.jpg", descripcion: "Hoodie de algodón grueso, cálido y con estilo moderno.", talla: "L" },
      { nombre: "Camisa Blanca", precio: 70000, imagen: "images/Camisa Blanca.jpg", descripcion: "Camisa formal blanca, ideal para ocasiones elegantes.", talla: "M" },
      { nombre: "Jean Azul", precio: 115000, imagen: "images/Jean Azul.jpg", descripcion: "Jean clásico azul, resistente y versátil para cualquier ocasión.", talla: "32" },
      { nombre: "Camiseta Estampada", precio: 65000, imagen: "images/Camiseta Estampada.jpg", descripcion: "Camiseta con estampado gráfico único para destacar tu estilo.", talla: "L" }
    ],
    ellas: [
      { nombre: "Blusa Floral", precio: 75000, imagen: "images/Blusa Floral.jpg", descripcion: "Blusa fresca con estampado floral.", talla: "M" },
      { nombre: "Vestido Casual", precio: 120000, imagen: "images/Vestido Casual.jpg", descripcion: "Vestido corto con corte relajado y tela liviana.", talla: "S" },
      { nombre: "Falda Denim", precio: 85000, imagen: "images/Falda Denim.jpg", descripcion: "Falda de mezclilla moderna y versátil para toda ocasión.", talla: "S" },
      { nombre: "Top Deportivo", precio: 55000, imagen: "images/Top Deportivo.jpg", descripcion: "Top elástico y cómodo, para entrenar o salir.", talla: "S" },
      { nombre: "Jean Mom Fit", precio: 110000, imagen: "images/Jean Mom Fit.jpg", descripcion: "Jean estilo Mom Fit de talle alto, realza tu figura.", talla: "M" },
      { nombre: "Camiseta Rosa", precio: 60000, imagen: "images/Camiseta Rosa.jpg", descripcion: "Camiseta rosa pastel, cómoda y femenina.", talla: "M" },
      { nombre: "Sudadera Rosa", precio: 95000, imagen: "images/Sudadera Rosa.jpg", descripcion: "Sudadera ligera con capucha, un look urbano.", talla: "L" },
      { nombre: "Vestido Largo", precio: 130000, imagen: "images/Vestido Largo.jpg", descripcion: "Vestido largo elegante con caída fluida.", talla: "M" },
      { nombre: "Pantalón Beige", precio: 105000, imagen: "images/Pantalón Beige.jpg", descripcion: "Pantalón beige cómodo y elegante para uso diario.", talla: "L" },
      { nombre: "Chaqueta Jeans", precio: 115000, imagen: "images/Chaqueta Jeans.jpg", descripcion: "Chaqueta de mezclilla con corte moderno.", talla: "L" }
    ],
    unisex: [
      { nombre: "Camiseta Oversize", precio: 60000, imagen: "images/UNISEX.JPG", descripcion: "Camiseta de corte amplio, cómoda y moderna.", talla: "XL" },
      { nombre: "Jean Unisex", precio: 120000, imagen: "images/JEAN.JPG", descripcion: "Jean clásico adaptable a cualquier estilo y género.", talla: "32" },
      { nombre: "Gorra Negra", precio: 40000, imagen: "images/IMAGE.WEBP", descripcion: "Gorra negra para cualquier look.", talla: "Única" },
      { nombre: "Sudadera Vibe", precio: 95000, imagen: "images/SUDADERA.JPG", descripcion: "Sudadera con diseño exclusivo Unisex Vibe.", talla: "L" },
      { nombre: "Camisa Casual", precio: 80000, imagen: "images/camisa.jpg", descripcion: "Camisa liviana ideal para outfits casuales.", talla: "M" },
      { nombre: "Buzo Unisex", precio: 110000, imagen: "images/Buzo Unisex.jpg", descripcion: "Buzo suave de algodón premium.", talla: "L" },
      { nombre: "Chaqueta Urbana", precio: 135000, imagen: "images/Chaqueta Urbana.jpg", descripcion: "Chaqueta moderna para cualquier ocasión.", talla: "L" },
      { nombre: "Camiseta Blanca", precio: 55000, imagen: "images/Camiseta Blanca.jpg", descripcion: "Camiseta básica blanca que combina con todo.", talla: "M" },
      { nombre: "Jogger Gris", precio: 90000, imagen: "images/Jogger Gris.jpg", descripcion: "Jogger gris ideal para vestir o entrenar.", talla: "L" },
      { nombre: "Pantalón Negro", precio: 95000, imagen: "images/Pantalón Negro.jpg", descripcion: "Pantalón negro para cualquier guardarropa.", talla: "32" }
    ]
  };

  // 🏷️ Títulos
  const titulos = {
    ellos: "👕 HOMBRE",
    ellas: "👗 MUJER",
    unisex: "🧢 UNISEX"
  };
  titulo.textContent = titulos[categoria] || "🛍️ TODOS LOS PRODUCTOS";

  // 🔹 Combinar productos
  const productosAMostrar =
    categoria === "todos" || !productos[categoria]
      ? [...productos.ellos, ...productos.ellas, ...productos.unisex]
      : productos[categoria];

  // 🔹 Asignar IDs
  const productosConID = productosAMostrar.map((p, i) => ({
    ...p,
    id: `${categoria}-${i + 1}`
  }));

  // 💾 Guardar para detalle.js
  localStorage.setItem("productos_todos", JSON.stringify(productosConID));

  // 🎨 Mostrar productos
  listaProductos.innerHTML = productosConID
    .map(
      (p) => `
      <div class="cat">
        <img src="${p.imagen}" alt="${p.nombre}" class="producto-img" />
        <h4>${p.nombre}</h4>
        <p class="precio">$${p.precio.toLocaleString()}</p>
        <p class="desc">${p.descripcion}</p>
        <p class="talla">Talla: <strong>${p.talla}</strong></p>
        <div class="botones">
          <button class="agregar-carrito" data-nombre="${p.nombre}" data-precio="${p.precio}" data-imagen="${p.imagen}">🛒 Agregar</button>
          <button class="ver-detalle btn-dark" data-id="${p.id}">🔍 Ver detalles</button>
        </div>
      </div>
    `
    )
    .join("");

  // 🛒 Agregar al carrito
  document.querySelectorAll(".agregar-carrito").forEach((btn) => {
    btn.addEventListener("click", () => {
      const producto = {
        nombre: btn.dataset.nombre,
        precio: parseFloat(btn.dataset.precio),
        imagen: btn.dataset.imagen
      };
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
      carrito.push(producto);
      localStorage.setItem("carrito", JSON.stringify(carrito));

      Swal.fire({
        icon: "success",
        title: "¡Agregado al carrito! 🛒",
        text: `${producto.nombre} fue añadido correctamente.`,
        confirmButtonColor: "#000",
        background: "#fff",
        color: "#333",
        backdrop: "rgba(0,0,0,0.35)"
      });
    });
  });

  // 🔗 Ver detalles
  document.querySelectorAll(".ver-detalle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      window.location.href = `detalle.html?id=${id}`;
    });
  });
});
