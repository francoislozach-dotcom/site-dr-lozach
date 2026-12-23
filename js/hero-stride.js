function HeroStride() {
  const h = React.createElement;
  const en = document.documentElement.lang.startsWith('en');
  const media = (en ? '../' : '') + 'assets/plage-';
  const player = React.useRef(null);
  React.useEffect(() => {
    const video = player.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const network = navigator.connection;
    let visible = false;
    function sync() {
      if (!visible || document.hidden || reduced.matches || network?.saveData) {
        video.pause();
        return;
      }
      if (!video.src) video.src = media + (matchMedia('(max-width: 900px)').matches ? '960' : '1920') + '.mp4';
      video.muted = true;
      video.play().catch(() => { video.hidden = true; });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video.parentElement);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [media]);
  const link = (href, label) => h('a', {href}, label, h('span', {'aria-hidden':'true'}, '↗'));
  return h('section', {className:'hero stride'},
    h('div', {className:'stride-media', 'aria-hidden':'true'},
      h('picture', null,
        h('source', {media:'(max-width: 900px)', srcSet:media+'960.jpg'}),
        h('img', {src:media+'1920.jpg', alt:'', width:1920, height:1080, fetchpriority:'high'})),
      h('video', {ref:player, muted:true, loop:true, playsInline:true, onPlaying:e=>{e.currentTarget.hidden=false;}})),
    h('div', {className:'stride-copy'},
      h('p', {className:'mono'}, en ? 'Orthopaedic surgeon in Sète' : 'Chirurgien orthopédiste à Sète'),
      h('h1', null, en ? 'Back to ' : 'Retrouver ', h('em', null, en ? 'movement.' : 'le mouvement.')),
      h('p', {className:'stride-name'}, 'Dr François Lozach', h('br'), en ? 'Hip, knee, ankle and foot' : 'Hanche, genou, cheville et pied')),
    h('div', {className:'stride-links'},
      link('pathologies.html', en ? 'Conditions' : 'Les pathologies'),
      link('parcours.html', en ? 'About me' : 'Mon parcours')));
}
