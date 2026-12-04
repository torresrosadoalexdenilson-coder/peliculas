document.addEventListener("DOMContentLoaded", () => {

  let carrito = [];

  const lista = document.getElementById("listaCarrito");
  const cantidad = document.getElementById("cantidadCarrito");
  const total = document.getElementById("totalCarrito");

  function actualizar() {

    lista.innerHTML = "";

    carrito.forEach((producto, indice) => {

      const li = document.createElement("li");

      li.textContent =
        producto.nombre + " - S/ " +
        producto.precio.toFixed(2) + " ";

      const eliminar = document.createElement("button");
      eliminar.textContent = "❌";
      eliminar.setAttribute("aria-label", "Eliminar producto");

      eliminar.onclick = () => {
        carrito.splice(indice, 1);
        actualizar();
      };

      li.appendChild(eliminar);
      lista.appendChild(li);

    });

    cantidad.textContent = carrito.length;

    const suma = carrito.reduce(
      (acumulado, producto) => acumulado + producto.precio,
      0
    );

    total.textContent = suma.toFixed(2);
  }

  // AGREGAR PRODUCTOS
  document.querySelectorAll(".agregar").forEach(boton => {

    boton.addEventListener("click", () => {

      carrito.push({
        nombre: boton.dataset.nombre,
        precio: Number(boton.dataset.precio)
      });

      actualizar();

    });

  });

  // ELIMINAR TODO
  document.getElementById("vaciarCarrito").onclick = () => {
    carrito = [];
    actualizar();
  };

  // FINALIZAR PEDIDO
  document.getElementById("finalizarPedido").onclick = () => {

    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    alert(
      "PEDIDO DE DEMOSTRACIÓN\n\n" +
      "Productos: " + carrito.length +
      "\nTotal: S/ " + total.textContent +
      "\n\nNo se realizó ningún pago."
    );

    carrito = [];
    actualizar();

  };

  // FILTROS DE CATEGORÍA
  document.querySelectorAll(".categoria").forEach(boton => {

    boton.addEventListener("click", () => {

      document.querySelectorAll(".categoria").forEach(b => {
        b.classList.remove("activa");
      });

      boton.classList.add("activa");

      const categoria = boton.dataset.categoria;

      document.querySelectorAll(".producto").forEach(producto => {

        producto.style.display =
          categoria === "todos" ||
          producto.dataset.categoria === categoria
            ? ""
            : "none";

      });

    });

  });

});