const informacionCines = {
    lima: {
        nombre: "Cineplanet Centro Jr. de la Unión",
        ciudad: "Lima",
        direccion: "Jr. de la Unión 825, Cercado de Lima.",
        descripcion: "Complejo ubicado en el centro histórico de Lima, a una cuadra de la Plaza San Martín.",
        detalles: [
            "<strong>Salas y formatos:</strong> 8 salas (2D y 3D)",
            "<strong>Horario de atención:</strong> Lunes a Domingo de 1:00 p.m. a 10:30 p.m.",
            "<strong>Referencia:</strong> Frente a Plaza San Martín / Estación Jr. de la Unión del Metropolitano",
            "<strong>Instalaciones:</strong> Dulcería completa, boletería y módulos de autoservicio"
        ]
    },

    arequipa: {
        nombre: "Cineplanet Arequipa Real Plaza",
        ciudad: "Arequipa",
        direccion: "Av. Ejército 1009, C.C. Real Plaza, Cayma, Arequipa.",
        descripcion: "Complejo ubicado en el segundo nivel del Centro Comercial Real Plaza Cayma.",
        detalles: [
            "<strong>Salas y formatos:</strong> 6 salas (2D, 3D y Sala Prime)",
            "<strong>Horario de atención:</strong> Lunes a Domingo de 12:30 p.m. a 11:00 p.m.",
            "<strong>Referencia:</strong> Zona de entretenimiento del C.C. Real Plaza Cayma",
            "<strong>Instalaciones:</strong> Estacionamiento del centro comercial, dulcería y acceso inclusivo"
        ]
    },

    cusco: {
        nombre: "Cineplanet Cusco",
        ciudad: "Cusco",
        direccion: "Av. Collasuyo 2964, C.C. Real Plaza Cusco.",
        descripcion: "Complejo cinematográfico principal ubicado en el Centro Comercial Real Plaza de Cusco.",
        detalles: [
            "<strong>Salas y formatos:</strong> 6 salas (2D y 3D)",
            "<strong>Horario de atención:</strong> Lunes a Domingo de 1:00 p.m. a 10:30 p.m.",
            "<strong>Referencia:</strong> Segundo nivel / Patio de comidas del C.C. Real Plaza",
            "<strong>Instalaciones:</strong> Boletería presencial, confitería y estacionamiento"
        ]
    },

    trujillo: {
        nombre: "Cineplanet Trujillo Centro",
        ciudad: "Trujillo",
        direccion: "Calle Mariscal de Orbegoso 239, Centro Histórico, Trujillo.",
        descripcion: "Complejo cinematográfico ubicado en pleno centro de Trujillo.",
        detalles: [
            "<strong>Salas y formatos:</strong> 5 salas (2D y 3D)",
            "<strong>Horario de atención:</strong> Lunes a Domingo de 1:30 p.m. a 10:00 p.m.",
            "<strong>Referencia:</strong> A dos cuadras de la Plaza de Armas de Trujillo",
            "<strong>Instalaciones:</strong> Confitería, boletería y salas climatizadas"
        ]
    },

    piura: {
        nombre: "Cineplanet Piura Real Plaza",
        ciudad: "Piura",
        direccion: "Av. Sánchez Cerro 234, C.C. Real Plaza Piura.",
        descripcion: "Complejo cinematográfico moderno ubicado dentro de Real Plaza Piura.",
        detalles: [
            "<strong>Salas y formatos:</strong> 6 salas (2D y 3D)",
            "<strong>Horario de atención:</strong> Lunes a Domingo de 1:00 p.m. a 11:00 p.m.",
            "<strong>Referencia:</strong> Interior del Centro Comercial Real Plaza Piura",
            "<strong>Instalaciones:</strong> Dulcería, estacionamiento del centro comercial y boletería"
        ]
    }
};


// FILTRAR CINES
const selectorCiudad = document.getElementById("ciudad");

if (selectorCiudad) {
    selectorCiudad.addEventListener("change", function () {

        const ciudadSeleccionada = this.value;
        const cines = document.querySelectorAll(".cine-card");

        let encontrados = 0;

        cines.forEach(cine => {
            const ciudadCine = cine.dataset.ciudad;

            if (ciudadSeleccionada === "todas" ||
                ciudadSeleccionada === ciudadCine) {

                cine.style.display = "";
                encontrados++;

            } else {
                cine.style.display = "none";
            }
        });

        const mensaje = document.getElementById("sinCines");

        if (mensaje) {
            mensaje.hidden = encontrados !== 0;
        }
    });
}


// MOSTRAR INFORMACIÓN
document.querySelectorAll(".ubicacion").forEach(boton => {

    boton.addEventListener("click", function () {

        const tarjeta = this.closest(".cine-card");

        if (!tarjeta) return;

        const ciudad = tarjeta.dataset.ciudad;
        const cine = informacionCines[ciudad];

        if (!cine) return;

        mostrarVentana(cine.nombre, `
            <p><strong>Ciudad:</strong> ${cine.ciudad}</p>

            <p><strong>Dirección:</strong> ${cine.direccion}</p>

            <p>${cine.descripcion}</p>

            <h3>Información del cine</h3>

            <ul>
                ${cine.detalles.map(dato =>
                    `<li>${dato}</li>`
                ).join("")}
            </ul>
        `);
    });
});


// CREAR VENTANA
function mostrarVentana(titulo, contenido) {

    cerrarVentana();

    const modal = document.createElement("div");

    modal.className = "modal-informacion";

    modal.innerHTML = `
        <div class="contenido-modal">

            <button class="cerrar-modal"
                    aria-label="Cerrar">&times;</button>

            <h2>${titulo}</h2>

            <div class="texto-modal">
                ${contenido}
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".cerrar-modal")
        .addEventListener("click", cerrarVentana);

    modal.addEventListener("click", function(e) {
        if (e.target === modal) {
            cerrarVentana();
        }
    });
}


// CERRAR VENTANA
function cerrarVentana() {
    const modal = document.querySelector(".modal-informacion");

    if (modal) {
        modal.remove();
    }
}