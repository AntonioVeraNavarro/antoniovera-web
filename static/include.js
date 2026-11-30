// Modificado para detectar cuando ambos (header y footer) están cargados
let includesLoaded = 0;
async function includeHTML(id, file) {
    const res = await fetch(file);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;
    includesLoaded++;
    if (includesLoaded === 2 && typeof window.headerFooterLoaded === 'function') {
        window.headerFooterLoaded();
    }
}

// Usar rutas absolutas para que funcione desde / y desde subrutas como /contacto
const basePath = "/static/";

includeHTML("header", basePath + "header/header.html");
includeHTML("footer", basePath + "footer/footer.html");