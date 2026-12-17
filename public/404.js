// Shows the 404 page in a single language: the one chosen on the site, else the browser's.
;(function () {
  var stored = null
  try {
    stored = sessionStorage.getItem('evolution:locale')
  } catch {
    // Storage unavailable (privacy mode): use the browser language.
  }
  var lang = stored || ((navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en')
  if (lang !== 'es') return
  document.documentElement.lang = 'es'
  document.title = 'Página no encontrada · La evolución'
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('[data-lang="en"]').hidden = true
    document.querySelector('[data-lang="es"]').hidden = false
  })
})()
