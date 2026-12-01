
document.addEventListener("DOMContentLoaded", function () {

    // Comprobamos que StPageFlip se haya cargado
    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("No se pudo cargar StPageFlip.");
        return;
    }

    // Seleccionamos el espacio de la revista
    const elementoRevista = document.getElementById("book");

    // Creamos la revista
    const revista = new St.PageFlip(elementoRevista, {

        // Tamaño de cada página
        width: 460,
        height: 620,

        // Adaptación al espacio disponible
        size: "stretch",
        minWidth: 280,
        maxWidth: 460,
        minHeight: 320,
        maxHeight: 620,

        // Configuración visual
        showCover: true,
        maxShadowOpacity: 0.35,
        mobileScrollSupport: false,
        usePortrait: true

    });

    // Seleccionamos las páginas HTML
    const paginas = document.querySelectorAll("#book .page");

    // Cargamos las páginas en la revista
    revista.loadFromHTML(paginas);

    // BOTÓN ANTERIOR
    const botonAnterior = document.getElementById("anterior");

    botonAnterior.addEventListener("click", function () {
        revista.flipPrev();
    });

    // BOTÓN SIGUIENTE
    const botonSiguiente = document.getElementById("siguiente");

    botonSiguiente.addEventListener("click", function () {
        revista.flipNext();
    });

});
