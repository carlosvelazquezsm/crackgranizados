// Google Analytics solo se carga si la persona acepta las cookies.
(() => {
  const ID = 'G-SW6QKLNVL5';
  const CLAVE = 'cookies';
  const aviso = document.getElementById('aviso');
  const enProduccion = /(^|\.)crackgranizados\.com$/.test(location.hostname);
  let activo = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }

  function leer() {
    try { return localStorage.getItem(CLAVE); } catch { return null; }
  }
  function guardar(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch { /* navegación privada */ }
  }

  function activar() {
    if (activo || !enProduccion) return;
    activo = true;
    window['ga-disable-' + ID] = false;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(script);
    gtag('js', new Date());
    gtag('config', ID);
  }

  function desactivar() {
    window['ga-disable-' + ID] = true;
    activo = false;
    for (const cookie of document.cookie.split(';')) {
      const nombre = cookie.split('=')[0].trim();
      if (!nombre.startsWith('_ga')) continue;
      for (const dominio of ['', '; domain=.crackgranizados.com']) {
        document.cookie = nombre + '=; max-age=0; path=/' + dominio;
      }
    }
  }

  document.getElementById('aceptar').addEventListener('click', () => {
    guardar('si');
    aviso.hidden = true;
    activar();
  });
  document.getElementById('rechazar').addEventListener('click', () => {
    guardar('no');
    aviso.hidden = true;
    desactivar();
  });
  document.getElementById('preferencias').addEventListener('click', () => {
    aviso.hidden = false;
  });

  document.addEventListener('click', (evento) => {
    const enlace = evento.target.closest('[data-evento]');
    if (enlace && activo) gtag('event', enlace.dataset.evento);
  });

  const decision = leer();
  if (decision === 'si') activar();
  else if (decision !== 'no') aviso.hidden = false;
})();
