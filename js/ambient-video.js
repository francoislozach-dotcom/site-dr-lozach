/* Decorative clips. Keep the poster when motion or data use is restricted. */
function useAmbientVideo(kind) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const video = ref.current;
    if (!video || !window.IntersectionObserver) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const network = navigator.connection;
    let visible = false;
    function sync() {
      if (!visible || document.hidden || reduced.matches || network?.saveData) {
        video.pause();
        return;
      }
      if (video.ended || video.error) return;
      if (!video.src) {
        const small = matchMedia('(max-width: 900px)').matches;
        video.src = kind === 'bloc'
          ? (small ? '/assets/bloc-768.mp4' : '/assets/bloc-1280.mp4')
          : '/assets/anatomy-v2.mp4';
      }
      video.muted = true;
      video.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener('change', sync);
    network?.addEventListener?.('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      network?.removeEventListener?.('change', sync);
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [kind]);
  return ref;
}
