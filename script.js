window.addEventListener('DOMContentLoaded', () => {
  // Productos (con categorías que coinciden con el <select>)
  const productos = [
    {
      id: 1,
      nombre: "Anillo de Plata",
      precio: 120.00,
      categoria: "anillos",
      imagen: "https://cdn.pixabay.com/photo/2022/08/16/04/52/jewel-7389356_1280.jpg"
    },
    {
      id: 2,
      nombre: "Collar de Perlas",
      precio: 250.00,
      categoria: "collares",
      imagen: "https://cdn.pixabay.com/photo/2017/08/17/16/45/pearls-2651960_1280.jpg"
    },
    {
      id: 3,
      nombre: "Pulsera Dorada",
      precio: 180.00,
      categoria: "pulseras",
      imagen: "https://cdn.pixabay.com/photo/2021/07/12/22/06/golden-bracelet-6430855_960_720.jpg"
    },
    {
      id: 4,
      nombre: "Aretes de Diamante",
      precio: 300.00,
      categoria: "aretes",
      imagen: "https://cdn.pixabay.com/photo/2018/11/02/16/50/silver-jewelry-3790540_1280.jpg"
    },
    {
      id: 5,
      nombre: "Reloj de Lujo",
      precio: 400.00,
      categoria: "independientes",
      imagen: "https://cdn.pixabay.com/photo/2020/11/24/11/55/watch-5772317_1280.jpg"
    },
    {
      id: 6,
      nombre: "Dije Corazón Dorado",
      precio: 150.00,
      categoria: "independientes",
      imagen: "https://cdn.pixabay.com/photo/2017/10/29/20/26/necklace-with-winged-heart-2900727_1280.jpg"
    }
  ];

  // Referencias al DOM
  const contenedorProductos = document.getElementById("productos");
  const listaCarrito = document.getElementById("lista-carrito");
  const totalCarrito = document.getElementById("total");
  const cantidadProductos = document.getElementById("cantidad");
  const selectCategoria = document.getElementById("categoria");

  let carrito = [];

  // Mostrar productos (recibe lista opcional)
  function mostrarProductos(lista = productos) {
    if (!contenedorProductos) return;
    contenedorProductos.innerHTML = "";
    if (lista.length === 0) {
      contenedorProductos.innerHTML = `<p>No hay productos en esta categoría.</p>`;
      return;
    }
    lista.forEach(prod => {
      const div = document.createElement("div");
      div.className = "producto";
      div.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>💰 $${prod.precio.toFixed(2)}</p>
        <button onclick="agregarAlCarrito(${prod.id})">🛒 Agregar al carrito</button>
      `;
      contenedorProductos.appendChild(div);
    });
  }

  // Filtrar productos (expuesta globalmente para el onchange inline)
  window.filtrarProductos = function () {
    if (!selectCategoria) return;
    const categoriaSeleccionada = selectCategoria.value;
    const productosFiltrados = categoriaSeleccionada === "todos"
      ? productos
      : productos.filter(p => p.categoria === categoriaSeleccionada);
    mostrarProductos(productosFiltrados);
  };

  // Agregar al carrito (expuesta globalmente)
  window.agregarAlCarrito = function (id) {
    const productoExistente = carrito.find(p => p.id === id);
    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      const producto = productos.find(p => p.id === id);
      carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarCarrito();
  };

  // Actualizar carrito y total
  function actualizarCarrito() {
    if (!listaCarrito) return;
    listaCarrito.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    carrito.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}`;
      listaCarrito.appendChild(li);
      total += item.precio * item.cantidad;
      totalItems += item.cantidad;
    });

    totalCarrito.textContent = total.toFixed(2);
    cantidadProductos.textContent = totalItems;
    const titulo = document.querySelector(".carrito h2");
    if (titulo) titulo.textContent = `🛍️ Carrito de Compras (${totalItems})`;
  }

  // Vaciar carrito (expuesta globalmente si usas onclick inline)
  window.vaciarCarrito = function () {
    if (carrito.length === 0) return;
    if (confirm("¿Estás seguro de vaciar el carrito?")) {
      carrito.length = 0;
      actualizarCarrito();
    }
  };

  // Finalizar compra (expuesta globalmente)
  window.finalizarCompra = function () {
    if (carrito.length === 0) {
      alert("El carrito está vacío. Agrega productos antes de finalizar la compra.");
      return;
    }
    alert("✅ Pago simulado exitoso. Gracias por tu compra en Joyería Elegante - Natalia Córdoba 💖");
    carrito.length = 0;
    actualizarCarrito();
  };

  // Inicializa: muestra todo y asegura que el select dispare el filtro (por si no está inline)
  mostrarProductos();
  if (selectCategoria) {
    // establece valor por defecto "todos" si el select existe
    selectCategoria.value = selectCategoria.value || "todos";
    selectCategoria.removeEventListener('change', window.filtrarProductos); // prevenir duplicados
    selectCategoria.addEventListener('change', window.filtrarProductos);
  }
});
// --- Simulación del botón de pago con PayPal (sin abrir ventana real) ---
const contenedorPaypal = document.getElementById("paypal-button-container");
if (contenedorPaypal) {
  const botonSimulado = document.createElement("button");
  botonSimulado.textContent = "💳 Pagar con PayPal";
  botonSimulado.style.backgroundColor = "#ffc439";
  botonSimulado.style.color = "#111";
  botonSimulado.style.padding = "10px 20px";
  botonSimulado.style.border = "none";
  botonSimulado.style.borderRadius = "8px";
  botonSimulado.style.cursor = "pointer";
  botonSimulado.style.fontWeight = "bold";
  botonSimulado.style.fontSize = "16px";
  botonSimulado.style.marginTop = "15px";

  botonSimulado.onclick = () => {
    const total = parseFloat(document.getElementById("total").textContent || "0");
    if (total <= 0) {
      alert("⚠️ El carrito está vacío. Agrega productos antes de pagar.");
      return;
    }
    alert(`✅ Pago exitoso de $${total.toFixed(2)} realizado con PayPal (Simulación). 💎`);
    carrito.length = 0;
    actualizarCarrito();
  };

  contenedorPaypal.appendChild(botonSimulado);
}