function DeferredVideo({src:e}){const s=React.useRef(null),[i,t]=React.useState(!1);return React.useEffect(()=>{if(!window.IntersectionObserver){t(!0);return}const a=new IntersectionObserver(o=>{o.some(n=>n.isIntersecting)&&(t(!0),a.disconnect())},{rootMargin:"200px"});return a.observe(s.current),()=>a.disconnect()},[]),React.createElement("video",{ref:s,src:i?e:void 0,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"none"})}function Media({kind:e="photo",label:s,desc:i,src:t,ratio:a,frame:o}){if(t){const n=/\.(mp4|webm|mov)$/i.test(t)||e==="video";return React.createElement("div",{className:"gr-img-frame"+(o==="disc"?" disc":"")+(o==="feather"?" feather":""),style:a?{aspectRatio:a}:null},n?React.createElement(DeferredVideo,{src:t}):React.createElement("img",{src:t,srcSet:/\/(lesion-hd|resultat-avant|resultat-apres)\.webp$/.test(t)?`${t.replace(".webp","-480.webp")} 480w, ${t.replace(".webp","-960.webp")} 960w, ${t} 2048w`:void 0,sizes:"(max-width: 768px) 90vw, 600px",alt:s||"",loading:"lazy"}),React.createElement("div",{className:"gr-img-grid"}),React.createElement("div",{className:"gr-img-rim"}),s&&React.createElement("div",{className:"gr-img-cap"},React.createElement("span",{className:"dot"}),s))}return React.createElement("div",{className:"gr-media "+(e==="video"?"video":"")},React.createElement("div",{className:"icn"},e==="video"?"\u25B6":"\u{1F4F7}"),React.createElement("div",null,s),i&&React.createElement("div",{style:{opacity:.6,textTransform:"none",letterSpacing:0,fontSize:11,marginTop:4}},i))}const STEPS=[{num:1,title:"Visualisation de la l\xE9sion sous arthroscopie",short:"Diagnostic",text:"La l\xE9sion est \xE9valu\xE9e sous contr\xF4le arthroscopique.",media:[{kind:"photo",src:"assets/lesion-hd.webp",label:"L\xE9sion focale \xB7 vue per-op"}]},{num:2,title:"D\xE9bridement et pr\xE9l\xE8vement de votre cartilage sain",short:"Pr\xE9paration & r\xE9colte",text:"Des fragments de cartilage sont recueillis et la zone \xE0 traiter est pr\xE9par\xE9e.",media:[{kind:"video",src:"assets/debridement.mp4",label:"D\xE9bridement & shaver \xB7 s\xE9quence per-op\xE9ratoire"}]},{num:3,title:"Activation de votre plasma riche en plaquettes",short:"PRP",text:"Le sang pr\xE9lev\xE9 est pr\xE9par\xE9 pour obtenir du plasma riche en plaquettes (PRP).",media:[{kind:"video",src:"assets/prp.mp4",frame:"feather",label:"Pr\xE9paration PRP \xB7 double seringue"}]},{num:4,title:"Mise en place du greffon \u2014 la l\xE9sion est combl\xE9e",short:"Greffe",text:"Les fragments de cartilage sont d\xE9pos\xE9s dans la zone pr\xE9par\xE9e.",media:[{kind:"video",src:"assets/greffe-application.mp4",ratio:"4/3",label:"Application de la p\xE2te"}]},{num:5,title:"Stabilisation du greffon",short:"Stabilisation",text:"Le greffon est stabilis\xE9 selon la technique pr\xE9vue.",media:[{kind:"video",src:"assets/fibrine.mp4",label:"Application de la fibrine"}]},{num:6,title:"Contr\xF4le final",short:"R\xE9sultat",text:"La zone trait\xE9e est contr\xF4l\xE9e. La cicatrisation et la r\xE9cup\xE9ration sont \xE9valu\xE9es dans le temps.",media:[{kind:"photo",src:"assets/resultat-avant.webp",frame:"disc",label:"Avant \xB7 l\xE9sion initiale"},{kind:"photo",src:"assets/resultat-apres.webp",frame:"disc",label:"Apr\xE8s \xB7 surface combl\xE9e"}],final:!0}];function TimelinePath({nodeRefs:e,version:s}){const i=useRef(null),t=useRef(null),a=useRef(null),o=useRef(null),[n,c]=useState({w:0,h:0}),[l,r]=useState(""),[m,T]=useState(0);useEffect(()=>{const d=()=>{const h=i.current?.parentElement;if(!h)return;const p=h.getBoundingClientRect(),S=p.width,f=p.height,g=e.current.map(v=>{if(!v)return null;const u=v.getBoundingClientRect();return{x:u.left-p.left+u.width/2,y:u.top-p.top+u.height/2}}).filter(Boolean);if(g.length<2)return;let k=`M ${g[0].x.toFixed(1)} ${g[0].y.toFixed(1)}`;for(let v=1;v<g.length;v++){const u=g[v-1],y=g[v],q=y.y-u.y,L=v%2===1?1:-1,P=Math.min(140,q*.45),A={x:u.x+L*P,y:u.y+q*.35},C={x:y.x+L*P,y:u.y+q*.65};k+=` C ${A.x.toFixed(1)} ${A.y.toFixed(1)}, ${C.x.toFixed(1)} ${C.y.toFixed(1)}, ${y.x.toFixed(1)} ${y.y.toFixed(1)}`}c({w:S,h:f}),r(k)};d(),window.addEventListener("resize",d);const x=setTimeout(d,300),N=setTimeout(d,1200);return()=>{window.removeEventListener("resize",d),clearTimeout(x),clearTimeout(N)}},[s]),useEffect(()=>{t.current&&l&&T(t.current.getTotalLength())},[l]),useEffect(()=>{if(!m)return;let d;const x=performance.now(),N=5200,h=p=>{const f=-((p-x)%N/N)*m;t.current&&(t.current.style.strokeDashoffset=String(f)),a.current&&(a.current.style.strokeDashoffset=String(f+m*.012)),o.current&&(o.current.style.strokeDashoffset=String(f+m*.025)),d=requestAnimationFrame(h)};return d=requestAnimationFrame(h),()=>cancelAnimationFrame(d)},[m]);const w=m*.07,R=(m-w*2)/2,b=m>0?`${w} ${R} ${w} ${R}`:"0 1";return React.createElement("svg",{ref:i,className:"gr-timeline-path",width:n.w,height:n.h,viewBox:`0 0 ${n.w} ${n.h}`,preserveAspectRatio:"none","aria-hidden":"true"},React.createElement("defs",null,React.createElement("filter",{id:"tl-blur-soft",x:"-10%",y:"-10%",width:"120%",height:"120%"},React.createElement("feGaussianBlur",{stdDeviation:"3"})),React.createElement("filter",{id:"tl-blur-wide",x:"-10%",y:"-10%",width:"120%",height:"120%"},React.createElement("feGaussianBlur",{stdDeviation:"9"})),React.createElement("linearGradient",{id:"tl-base-grad",x1:"0",y1:"0",x2:"0",y2:"1"},React.createElement("stop",{offset:"0",stopColor:"rgba(0,180,255,0.05)"}),React.createElement("stop",{offset:"0.3",stopColor:"rgba(0,180,255,0.22)"}),React.createElement("stop",{offset:"0.7",stopColor:"rgba(0,229,255,0.25)"}),React.createElement("stop",{offset:"1",stopColor:"rgba(0,229,255,0.05)"}))),l&&React.createElement(React.Fragment,null,React.createElement("path",{d:l,stroke:"url(#tl-base-grad)",strokeWidth:"1.6",fill:"none",strokeLinecap:"round"}),React.createElement("path",{ref:o,d:l,stroke:"rgba(0,180,255,0.55)",strokeWidth:"14",fill:"none",strokeLinecap:"round",strokeDasharray:b,filter:"url(#tl-blur-wide)",opacity:"0.65"}),React.createElement("path",{ref:a,d:l,stroke:"rgba(0,229,255,0.85)",strokeWidth:"6",fill:"none",strokeLinecap:"round",strokeDasharray:b,filter:"url(#tl-blur-soft)",opacity:"0.85"}),React.createElement("path",{ref:t,d:l,stroke:"#ffffff",strokeWidth:"2.2",fill:"none",strokeLinecap:"round",strokeDasharray:b,style:{filter:"drop-shadow(0 0 6px #00e5ff) drop-shadow(0 0 14px rgba(0,180,255,0.6))"}})))}function TimelineRow({step:e,index:s,nodeRef:i}){const t=useRef(null),[a,o]=useState(!1);useEffect(()=>{const c=new IntersectionObserver(l=>{l[0].isIntersecting&&(o(!0),c.disconnect())},{threshold:.15});return t.current&&c.observe(t.current),()=>c.disconnect()},[]);const n=s%2===0;return React.createElement("div",{ref:t,className:"gr-timeline-row"+(a?" in":""),style:{minHeight:200}},React.createElement("div",{className:"gr-side "+(n?"":"empty")},n&&React.createElement(StepBody,{step:e})),React.createElement("div",{className:"gr-node-cell",style:{position:"relative"}},React.createElement("div",{ref:i,className:"gr-node"+(e.final?" final":"")},React.createElement("div",{className:"dot"}))),React.createElement("div",{className:"gr-side "+(n?"empty":"")},!n&&React.createElement(StepBody,{step:e})))}function StepBody({step:e}){return React.createElement("div",null,React.createElement("span",{className:"step-num"},"\u2014 \xC9tape ",String(e.num).padStart(2,"0")," \xB7 ",e.short),React.createElement("h3",null,e.title),React.createElement("p",{className:"gr-text"},e.text),e.media.length>1&&e.media.every(i=>i.frame==="disc")?React.createElement("div",{className:"gr-disc-grid"},e.media.map((i,t)=>React.createElement(Media,{key:t,...i}))):React.createElement("div",{style:{display:"grid",gridTemplateColumns:e.media.length>1?"1fr 1fr":"1fr",gap:12,marginTop:12}},e.media.map((i,t)=>React.createElement(Media,{key:t,...i}))))}function SectionProcedure(){const e=useRef([]),[s,i]=useState(0);return useEffect(()=>{const t=setTimeout(()=>i(a=>a+1),800);return()=>clearTimeout(t)},[]),React.createElement("section",{className:"gr-section",id:"procedure-content"},React.createElement("div",{className:"gr-container"},React.createElement("div",{className:"gr-section-head"},React.createElement("div",{className:"gr-eyebrow"},"\u25CD La proc\xE9dure"),React.createElement("h2",{className:"gr-title h2"},"Pas \xE0 pas \u2014 six \xE9tapes, une seule intervention")),React.createElement("div",{className:"gr-timeline",style:{position:"relative"}},React.createElement(TimelinePath,{nodeRefs:e,version:s}),React.createElement("div",{className:"gr-timeline-rows"},STEPS.map((t,a)=>React.createElement(TimelineRow,{key:a,step:t,index:a,nodeRef:o=>{e.current[a]=o}}))))))}function useParticles(){useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.getElementById("gr-particles");if(!e)return;const s=e.getContext("2d");let i,t,a;const o=50;let n=[];const c=()=>{i=e.width=window.innerWidth*window.devicePixelRatio,t=e.height=window.innerHeight*window.devicePixelRatio,e.style.width=window.innerWidth+"px",e.style.height=window.innerHeight+"px",n=Array.from({length:o},()=>({x:Math.random()*i,y:Math.random()*t,vx:(Math.random()-.5)*.3*window.devicePixelRatio,vy:(Math.random()-.5)*.3*window.devicePixelRatio,r:(Math.random()*1.5+.5)*window.devicePixelRatio,a:Math.random()*.5+.1}))},l=()=>{s.clearRect(0,0,i,t),n.forEach(r=>{r.x+=r.vx,r.y+=r.vy,r.x<0&&(r.x=i),r.x>i&&(r.x=0),r.y<0&&(r.y=t),r.y>t&&(r.y=0),s.beginPath(),s.arc(r.x,r.y,r.r,0,Math.PI*2),s.fillStyle=`rgba(0, 180, 255, ${r.a})`,s.fill()}),a=requestAnimationFrame(l)};return c(),l(),window.addEventListener("resize",c),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",c)}},[])}
// Keep the patient guide in the HTML. Mount the illustrated procedure only on demand.
// The launcher may already have populated its controls before React mounts.
// Do not copy inert buttons without their click handlers into the new element.
const guideTemplate = document.querySelector('#app main').cloneNode(true);
guideTemplate.querySelectorAll('geste-3d').forEach(el => el.replaceChildren());
const guideMarkup = guideTemplate.innerHTML;
function Guide() {
  useParticles();
  React.useLayoutEffect(() => {
    const movie = document.querySelector('.gc-cinema video');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    function playHero() {
      if (!inView || document.hidden || reduced.matches || navigator.connection?.saveData) {
        movie.pause();
        return;
      }
      movie.muted = true;
      movie.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      playHero();
    });
    observer.observe(movie);
    document.addEventListener('visibilitychange', playHero);
    reduced.addEventListener('change', playHero);
    const link = document.querySelector('.gc-real a');
    const dialog = document.querySelector('.gc-real dialog');
    const clip = dialog.querySelector('video');
    function openClip(event) {
      if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      dialog.showModal();
      clip.src = link.href;
      clip.play().catch(() => {});
    }
    function closeClip() {
      clip.pause();
      clip.removeAttribute('src');
      clip.load();
      link.focus({preventScroll:true});
    }
    link.addEventListener('click', openClip);
    dialog.addEventListener('close', closeClip);
    const panel = document.getElementById('procedure');
    const film = document.getElementById('gc-film');
    let timeline;
    function toggle() {
      if (panel.open && !timeline) {
        timeline = ReactDOM.createRoot(film);
        timeline.render(React.createElement(SectionProcedure));
      } else if (!panel.open && timeline) {
        timeline.unmount();
        timeline = null;
      }
    }
    function followAnchor() {
      const target = document.getElementById(location.hash.slice(1));
      if (!target || !target.closest('main')) return;
      if (target.matches('details')) target.open = true;
      target.scrollIntoView({block:'start',behavior:'instant'});
    }
    panel.addEventListener('toggle', toggle);
    window.addEventListener('hashchange', followAnchor);
    followAnchor();
    return () => {
      link.removeEventListener('click', openClip);
      dialog.removeEventListener('close', closeClip);
      observer.disconnect();
      document.removeEventListener('visibilitychange', playHero);
      reduced.removeEventListener('change', playHero);
      panel.removeEventListener('toggle', toggle);
      window.removeEventListener('hashchange', followAnchor);
    };
  }, []);
  const h = React.createElement;
  return h('div',{className:'gr-page'},h(Cursor),h(Nav,{active:'greffe'}),
    h('main',{dangerouslySetInnerHTML:{__html:guideMarkup}}),h(Footer));
}
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(Guide));
