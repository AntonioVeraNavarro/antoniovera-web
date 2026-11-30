// loader.js: Controla el loader hasta que header y footer estén cargados

// Inserta estilos en la cabecera
const estiloLoader = `
  #loader {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    transition: opacity 0.3s;
  }
  .spinner {
    border: 8px solid #f3f3f3;
    border-top: 8px solid #3498db;
    border-radius: 50%;
    width: 60px;
    height: 60px;
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  body.loading main, body.loading #header, body.loading #footer {
    visibility: hidden;
  }
`;
const estiloElemento = document.createElement('style');
estiloElemento.textContent = estiloLoader;
document.head.appendChild(estiloElemento);

// Aplica la lógica del loader
document.addEventListener('DOMContentLoaded', function() {
  document.body.classList.add('loading');
});

window.headerFooterLoaded = function() {
  document.body.classList.remove('loading');
  const loader = document.getElementById('loader');
  if(loader) loader.style.opacity = 0;
  setTimeout(() => {
    if(loader) loader.style.display = 'none';
  }, 300);
};

// loader.js: Controla el loader hasta que header y footer estén cargados

//document.addEventListener('DOMContentLoaded', function() {
//    document.body.classList.add('loading');
//});

//window.headerFooterLoaded = function() {
//    document.body.classList.remove('loading');
//    var loader = document.getElementById('loader');
//    if(loader) loader.style.opacity = 0;
//    setTimeout(function(){ if(loader) loader.style.display = 'none'; }, 300);
//}
