/* One player for both directories. Only attach a film when it enters view. */
const jointNames = {
  hanche: ['Hanche', 'Hip'], genou: ['Genou', 'Knee'],
  cheville: ['Cheville', 'Ankle'], pied: ['Pied', 'Foot']
};
function JointFilm({region, caption, movement = false}) {
  const h = React.createElement;
  const en = document.documentElement.lang.startsWith('en');
  const label = jointNames[region][Number(en)];
  const clips = {
    hanche: ['mouvement-hanche', 'Couple en promenade au bord de la mer', 'Couple walking by the sea'],
    genou: ['velo-genou', 'Cycliste au bord de l’étang', 'Cyclist riding beside a lagoon'],
    cheville: ['mouvement-cheville', 'Course sur un sentier côtier', 'Running along a coastal trail'],
    pied: ['mouvement-pied', 'Marche pieds nus sur le sable', 'Walking barefoot on the beach']
  };
  const base = '/assets/' + (movement ? clips[region][0] : 'ha-' + region);
  const ref = React.useRef(null);
  const toggle = React.useRef(null);
  const [playing, setPlaying] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    const video = ref.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const network = navigator.connection;
    let visible = false, manual = null;
    function sync() {
      const auto = !reduced.matches && !network?.saveData;
      if (!visible || document.hidden || !(manual ?? auto)) {
        video.pause();
        return;
      }
      if (!video.src) {
        const small = matchMedia('(max-width: 900px)').matches || network?.saveData;
        video.src = base + (small ? '-mobile.mp4?v=4' : '.mp4?v=4');
      }
      video.muted = true;
      video.play().catch(() => {}); // The play button remains available under autoplay restrictions.
    }
    toggle.current = () => {
      manual = video.paused;
      visible = true;
      sync();
    };
    function preference() { manual = null; sync(); }
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      sync();
    }, {threshold: [0, .25]});
    observer?.observe(video);
    reduced.addEventListener('change', preference);
    network?.addEventListener?.('change', preference);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer?.disconnect();
      reduced.removeEventListener('change', preference);
      network?.removeEventListener?.('change', preference);
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [base]);
  const action = playing ? 'Pause' : (en ? 'Play' : 'Lire');
  return h('figure', {className: 'joint-film' + (movement ? ' movement-film' : caption ? ' anatomy-film' : '')},
    h('img', {src:base+'.webp?v=4', alt:'', loading:'lazy', decoding:'async', width:1280, height:720}),
    h('video', {ref, muted:true, loop:true, playsInline:true, preload:'none', hidden:failed,
      'aria-label':movement ? clips[region][en ? 2 : 1] : label + (en ? ' in motion with an anatomical overlay' : ' en mouvement avec superposition anatomique'),
      onPlaying:()=>setPlaying(true), onPause:()=>setPlaying(false), onError:()=>setFailed(true)}),
    caption && h('figcaption', {className:'anatomy-caption'},
      h('span', null, label + '.'), h('em', null, caption)),
    !movement && !caption && h('figcaption', null, label + (en ? ' in motion · Simulation' : ' en mouvement · Simulation')),
    caption && h('span', {className:'film-note'}, en ? 'Anatomical simulation' : 'Simulation anatomique'),
    !failed && h('button', {type:'button', 'aria-label':action+' · '+label, onClick:()=>toggle.current?.()},
      h('svg',{viewBox:'0 0 24 24',width:18,height:18,fill:'currentColor','aria-hidden':true},
        h('path',{d:playing?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 3l15 9-15 9z'}))));
}
