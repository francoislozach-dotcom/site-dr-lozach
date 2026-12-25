function PortraitBloc() {
  const h = React.createElement;
  const en = document.documentElement.lang.startsWith('en');
  const base = (en ? '../' : '') + 'assets/portrait-bloc';
  const ref = React.useRef(null);
  const preference = React.useRef(null);
  const [playing, setPlaying] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    const v = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function sync() {
      const auto = !reduce.matches && !navigator.connection?.saveData;
      if (!visible || document.hidden || !(preference.current ?? auto)) v.pause();
      else v.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      sync();
    }, {threshold:[0,0.25]});
    observer.observe(v);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
    };
  }, []);
  const label = en ? (playing ? 'Pause video' : 'Play video') : (playing ? 'Mettre le film en pause' : 'Lire le film');
  return h('figure',{className:'portrait-bloc'},
    h('video',{ref,muted:true,loop:true,playsInline:true,preload:'none',poster:base+'.jpg',
      'aria-label':en?'Gloved hands, surgical light, instrument and the surgeon’s eyes':'Mains gantées, éclairage, instrument et regard du chirurgien',
      onPlaying:()=>{setPlaying(true);setFailed(false)},onPause:()=>setPlaying(false),onError:e=>{if(e.currentTarget.error)setFailed(true)}},
      h('source',{src:base+'-mobile.mp4',media:'(max-width: 700px)',type:'video/mp4'}),
      h('source',{src:base+'.mp4',type:'video/mp4'})),
    h('figcaption',null,'François Lozach',h('em',null,en?'Orthopaedic surgeon':'Chirurgien orthopédiste')),
    !failed && h('button',{type:'button','aria-label':label,onClick:()=>{
      const v=ref.current;
      preference.current=v.paused;
      if(v.paused)v.play().catch(()=>{});else v.pause();
    }},h('svg',{viewBox:'0 0 24 24',width:20,height:20,fill:'currentColor','aria-hidden':true},
      h('path',{d:playing?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 3v18l15-9z'}))));
}
