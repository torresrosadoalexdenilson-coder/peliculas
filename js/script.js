document.addEventListener("DOMContentLoaded", () => {

  // ESTILOS DE ÍCONOS DE REDES EN CONTÁCTANOS
  const estiloRedes = document.createElement("style");
  estiloRedes.textContent = `
    .footer-redes-contacto {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .footer-redes-contacto a {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1.2px solid rgba(255, 255, 255, 0.75);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
    }

    .footer-redes-contacto a svg {
      width: 12px !important;
      height: 12px !important;
    }

    .footer-redes-contacto a:hover {
      background-color: #ffffff;
      border-color: #ffffff;
      color: #0b192c;
      transform: translateY(-1px);
    }
  `;
  document.head.appendChild(estiloRedes);

  // NAVEGACIÓN ENTRE PÁGINAS HTML
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");

  const paginas = [
    ["Películas", "peliculas.html", "peliculas"],
    ["Cines", "cines.html", "cines"],
    ["Promociones", "promociones.html", "promociones"],
    ["Socio Cineplanet", "socio.html", "socio"],
    ["Dulcería", "dulceria.html", "dulceria"],
    ["Ventas Corp.", "corporativo.html", "corporativo"]
  ];

  if (header) {
    header.className = "header";

    const enlacesNav = paginas.map(function (pagina) {
      const texto = pagina[0];
      const url = pagina[1];
      const clave = pagina[2];
      const activa = document.body.dataset.page === clave ? ' class="active"' : "";
      return '<a href="' + url + '"' + activa + '>' + texto + '</a>';
    }).join("");

    header.innerHTML = `
      <a href="index.html" class="logo">cine<span>planet</span></a>

      <nav class="nav" id="nav">
        ${enlacesNav}
      </nav>

      <div class="header-actions">
        <button class="icon-btn" id="tema" type="button">🌙</button>
        <button class="menu-toggle" id="menuToggle" type="button">☰</button>
      </div>
    `;

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
      });
    }

    const tema = document.getElementById("tema");
    if (tema) {
      if (localStorage.getItem("tema") === "oscuro") {
        document.body.classList.add("dark-mode");
        tema.textContent = "☀️";
      }

      tema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const oscuro = document.body.classList.contains("dark-mode");
        localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
        tema.textContent = oscuro ? "☀️" : "🌙";
      });
    }
  }

  // PIE DE PÁGINA
  if (footer) {
    footer.innerHTML = `
      <div class="footer-contenido">

        <div>
          <a href="index.html" class="logo">cine<span>planet</span></a>
          <p>Disfruta la magia del cine con nosotros.</p>
          <p>Una experiencia para todos.</p>
        </div>

        <div>
          <h3>Explora</h3>
          <a href="peliculas.html">Películas</a>
          <a href="cines.html">Nuestros cines</a>
          <a href="promociones.html">Promociones</a>
        </div>

        <div>
          <h3>Servicios</h3>
          <a href="socio.html">Socios</a>
          <a href="dulceria.html">Dulcería</a>
          <a href="corporativo.html">Corporativo</a>
        </div>

        <div>
          <h3>Contáctanos</h3>
          <p>📍 Perú</p>
          <p>📱 Redes sociales</p>
          <div class="footer-redes-contacto">
            <a href="https://www.facebook.com/cineplanet" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://twitter.com/cineplanet" target="_blank" rel="noopener" aria-label="Twitter" title="Twitter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/channel/UCbKcf3bFY05mOS-GjLPLwsQ" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="4"/>
                <polygon points="10 9 15 12 10 15 10 9"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/cineplanetoficial/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@cineplanetoficial?lang=es" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
              </svg>
            </a>
          </div>
        </div>

      </div>

      <div class="footer-inferior">
        © 2026 Cineplanet. Proyecto académico demostrativo.
      </div>
    `;
  }

  // CARRUSEL PRINCIPAL
  const banner = document.getElementById("bannerSlider");

  if (banner) {
    const imagenes = [
      "img/banner-principal.jpg",
      "img/banner-secundario.jpg",
      "img/pelicula1.jpg"
    ];

    let actual = 0;

    function cambiarImagen(direccion) {
      actual = (actual + direccion + imagenes.length) % imagenes.length;
      banner.src = imagenes[actual];
    }

    const btnAnt = document.getElementById("anterior");
    const btnSig = document.getElementById("siguiente");
    if (btnAnt) btnAnt.onclick = () => cambiarImagen(-1);
    if (btnSig) btnSig.onclick = () => cambiarImagen(1);
  }

  // FORMULARIO DE SOCIOS
  const formSocio = document.getElementById("formSocio");

  if (formSocio) {
    formSocio.addEventListener("submit", e => {
      e.preventDefault();

      const msgSocio = document.getElementById("mensajeSocio");
      if (msgSocio) {
        msgSocio.textContent = "¡Gracias! Tu registro de demostración se completó.";
      }

      formSocio.reset();
    });
  }

  // FORMULARIO CORPORATIVO
  const formCorp = document.getElementById("formCorporativo");

  if (formCorp) {
    formCorp.addEventListener("submit", e => {
      e.preventDefault();

      const msgCorp = document.getElementById("mensajeCorporativo");
      if (msgCorp) {
        msgCorp.textContent = "¡Gracias! Hemos recibido tu solicitud de demostración.";
      }

      formCorp.reset();
    });
  }

});