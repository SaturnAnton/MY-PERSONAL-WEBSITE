// Applica il tema salvato prima che la pagina venga disegnata (scuro se non c'è).
try {
  if (localStorage.getItem('theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#f6f7f9')
  }
} catch {
  // memoria del browser bloccata: resta il tema scuro
}
