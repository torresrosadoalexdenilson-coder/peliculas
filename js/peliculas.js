document.addEventListener("DOMContentLoaded", () => {

  // --- CARRUSEL AUTOMÁTICO (foto16.jpg a foto19.jpg) ---
  const slides = document.querySelectorAll(".carrusel-slides .slide");
  const puntos = document.querySelectorAll(".carrusel-indicadores .punto");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  if (slides.length > 0) {
    let indiceActual = 0;
    let intervaloCarrusel;

    function mostrarSlide(indice) {
      if (indice >= slides.length) indiceActual = 0;
      else if (indice < 0) indiceActual = slides.length - 1;
      else indiceActual = indice;

      slides.forEach(s => s.classList.remove("activo"));
      puntos.forEach(p => p.classList.remove("activo"));

      slides[indiceActual].classList.add("activo");
      if (puntos[indiceActual]) {
        puntos[indiceActual].classList.add("activo");
      }
    }

    function iniciarAutoPlay() {
      intervaloCarrusel = setInterval(() => {
        mostrarSlide(indiceActual + 1);
      }, 4000);
    }

    function reiniciarAutoPlay() {
      clearInterval(intervaloCarrusel);
      iniciarAutoPlay();
    }

    if (btnNext) {
      btnNext.addEventListener("click", () => {
        mostrarSlide(indiceActual + 1);
        reiniciarAutoPlay();
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        mostrarSlide(indiceActual - 1);
        reiniciarAutoPlay();
      });
    }

    puntos.forEach(punto => {
      punto.addEventListener("click", () => {
        const nuevoIndice = parseInt(punto.dataset.indice, 10);
        mostrarSlide(nuevoIndice);
        reiniciarAutoPlay();
      });
    });

    iniciarAutoPlay();
  }

  // --- FILTROS Y PESTAÑAS ORIGINALES ---
  const buscar = document.getElementById("buscarPelicula");
  const genero = document.getElementById("generoFiltro");
  const tarjetas = document.querySelectorAll(".ficha");
  const sinResultados = document.getElementById("sinResultados");

  let tipoActual = "cartelera";

  function filtrar() {
    let visibles = 0;

    tarjetas.forEach(tarjeta => {

      const nombre = tarjeta.querySelector("h3").textContent.toLowerCase();
      const categoria = tarjeta.dataset.genero;
      const tipo = tarjeta.dataset.tipo;

      const coincideNombre = nombre.includes(buscar.value.toLowerCase());
      const coincideGenero = !genero.value || genero.value === categoria;
      const coincideTipo = tipo === tipoActual;

      const mostrar = coincideNombre && coincideGenero && coincideTipo;

      tarjeta.style.display = mostrar ? "" : "none";

      if (mostrar) visibles++;
    });

    sinResultados.hidden = visibles > 0;
  }

  buscar.addEventListener("input", filtrar);
  genero.addEventListener("change", filtrar);

  document.querySelectorAll(".pestana").forEach(boton => {
    boton.addEventListener("click", () => {

      document.querySelectorAll(".pestana").forEach(b => {
        b.classList.remove("activa");
      });

      boton.classList.add("activa");
      tipoActual = boton.dataset.tipo;

      filtrar();
    });
  });

  document.querySelectorAll(".comprar").forEach(boton => {
    boton.addEventListener("click", () => {

      alert(
        "Has seleccionado: " + boton.dataset.pelicula +
        "\n\nLa compra y selección de horarios son demostrativas."
      );

    });
  });

  filtrar();

});