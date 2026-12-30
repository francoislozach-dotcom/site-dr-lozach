(() => {
  const film = document.querySelector('.nerve-film video');
  if (!film || !window.IntersectionObserver) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const network = navigator.connection;
  let visible = false;
  function sync() {
    if (!visible || document.hidden || reduced.matches || network?.saveData) {
      film.pause();
      return;
    }
    if (!film.src) film.src = '/assets/ha-nerfs-v7.mp4';
    film.muted = true;
    film.play().catch(() => {}); // The poster remains available without autoplay.
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(film);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  network?.addEventListener?.('change', sync);
})();
