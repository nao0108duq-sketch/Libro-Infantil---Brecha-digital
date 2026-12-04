
document.addEventListener("DOMContentLoaded", function () {

    // Comprobamos que StPageFlip se haya cargado
    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("No se pudo cargar StPageFlip.");
        return;
    }

    // Seleccionamos el espacio de la revista
    const elementoRevista = document.getElementById("book");
    const contenedorRevista = elementoRevista.parentElement;
    const anchoPagina = 1920;
    const altoPagina = 1152;

    function ajustarTamanoRevista() {
        const anchoDisponible = Math.max(1, window.innerWidth - 24);
        const altoDisponible = Math.max(1, window.innerHeight - 110);
        const escala = Math.min(
            1,
            anchoDisponible / (anchoPagina * 2),
            altoDisponible / altoPagina
        );

        contenedorRevista.style.width = `${anchoPagina * 2 * escala}px`;
        contenedorRevista.style.height = `${altoPagina * escala}px`;
    }

    ajustarTamanoRevista();
    window.addEventListener("resize", ajustarTamanoRevista);

    // Creamos la revista
    const revista = new St.PageFlip(elementoRevista, {

        // Tamaño base de cada página en píxeles
        width: anchoPagina,
        height: altoPagina,

        // Adaptación al espacio disponible
        size: "stretch",
        minWidth: 1,
        maxWidth: anchoPagina,
        minHeight: 1,
        maxHeight: altoPagina,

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

    function centrarPortadas() {
        const indiceActual = revista.getCurrentPageIndex();
        const esContraportada = indiceActual >= paginas.length - 2;

        elementoRevista.classList.toggle("portada-centrada", indiceActual === 0);
        elementoRevista.classList.toggle("contraportada-centrada", esContraportada);
    }

    centrarPortadas();
    revista.on("flip", centrarPortadas);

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
