document.addEventListener("DOMContentLoaded", () => {
    // 1. Inicializar plugin de galería GLightbox si está cargado en la página
    if (typeof GLightbox !== "undefined") {
        GLightbox({
            selector: ".glightbox",
            touchNavigation: true,
            loop: true
        });
    }

    // 2. Gestión del formulario de contacto
    const formulario = document.getElementById("formulario-contacto");
    const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const nombre = document.getElementById("nombre").value.trim();

            mensajeConfirmacion.textContent = `¡Gracias, ${nombre}! Hemos recibido tu solicitud correctamente. Te responderemos muy pronto.`;
            mensajeConfirmacion.classList.remove("oculto");
            formulario.reset();
        });
    }
});