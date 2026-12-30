(() => {
  if (!window.IntersectionObserver) return;
  document.querySelectorAll('.nerve-film video,video[data-film]').forEach(setup);
  function setup(film) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 760px)');
    const network = navigator.connection;
    let visible = false;
    const isConstrained = () => network && (network.saveData ||
      network.effectiveType === 'slow-2g' || network.effectiveType === '2g' ||
      (network.downlink > 0 && network.downlink <= 1));
    function sync() {
      if (!visible || document.hidden || reduced.matches || isConstrained()) {
        film.pause();
        return;
      }
      if (!film.hasAttribute('src')) {
        film.src = film.dataset.film || (mobile.matches ? '/assets/ha-nerfs-v7-mobile.mp4' : '/assets/ha-nerfs-v7.mp4');
      }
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
  }
})();
