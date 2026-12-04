
document.addEventListener("DOMContentLoaded", function() {

    // INFORMACIÓN DE LAS CUATRO PROMOCIONES
    const informacionPromociones = {

        socio: {
            titulo: "Socio Cineplanet",
            descripcion: "Acumula visitas y descubre beneficios especiales según tu categoría de socio.",
            beneficios: [
                "Acumula visitas al cine.",
                "Descubre beneficios exclusivos.",
                "Disfruta de una mejor experiencia."
            ]
        },

        amex: {
            titulo: "50% de descuento con American Express",
            descripcion: "Aprovecha descuentos especiales en entradas seleccionadas pagando con tarjetas participantes.",
            beneficios: [
                "Obtén descuentos en entradas seleccionadas.",
                "Paga con tarjetas participantes.",
                "Consulta las condiciones de la promoción."
            ]
        },

        sip: {
            titulo: "Entradas 2D a S/ 9.90 con SIP",
            descripcion: "Disfruta de películas en formato 2D con una tarifa promocional especial.",
            beneficios: [
                "Entradas 2D a precio promocional.",
                "Promoción de los miércoles.",
                "Consulta las condiciones y disponibilidad."
            ]
        },

        combos: {
            titulo: "Compra tus entradas y combos online",
            descripcion: "Organiza tu visita al cine comprando tus entradas y productos de dulcería desde la web.",
            beneficios: [
                "Compra entradas desde internet.",
                "Revisa los combos disponibles.",
                "Organiza tu visita con anticipación."
            ]
        }

    };


    // ACTIVAR BOTONES CONOCER MÁS
    document.querySelectorAll(".detalle").forEach(function(boton) {

        boton.addEventListener("click", function() {

            const clave = this.dataset.promo;
            const promo = informacionPromociones[clave];

            if (!promo) {
                alert("No se encontró la información de esta promoción.");
                return;
            }

            mostrarVentana(promo);

        });

    });


    // MOSTRAR VENTANA DE INFORMACIÓN
    function mostrarVentana(promo) {

        cerrarVentana();

        const modal = document.createElement("div");

        modal.className = "modal-promocion";

        modal.innerHTML = `
            <div class="contenido-promocion">

                <button class="cerrar-promocion">&times;</button>

                <span class="subtitulo">CINEMAX PROMOCIONES</span>

                <h2>${promo.titulo}</h2>

                <p>${promo.descripcion}</p>

                <h3>BENEFICIOS</h3>

                <ul>
                    ${promo.beneficios.map(function(item) {
                        return `<li>${item}</li>`;
                    }).join("")}
                </ul>

                <a href="peliculas.html" class="btn-rojo">
                    VER PELÍCULAS
                </a>

            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector(".cerrar-promocion")
            .addEventListener("click", cerrarVentana);

        modal.addEventListener("click", function(e) {
            if (e.target === modal) {
                cerrarVentana();
            }
        });

    }


    // CERRAR VENTANA
    function cerrarVentana() {

        const modal = document.querySelector(".modal-promocion");

        if (modal) {
            modal.remove();
        }

    }

});
