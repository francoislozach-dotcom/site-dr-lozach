// Shared FR/EN home sections. Only one version is loaded per page.
function HomeSections({en}) {
  // The initial HTML is replaced by React before native fragment scrolling settles.
  React.useLayoutEffect(() => {
    const id = location.hash.slice(1);
    const reveal = () => {
      if (location.hash === '#traitements' && !en) document.getElementById('options-soins').open = true;
    };
    window.addEventListener('hashchange', reveal);
    const cleanup = () => window.removeEventListener('hashchange', reveal);
    if (!['journal', 'consultation-sete', 'specialites', 'traitements'].includes(id)) return cleanup;
    let active = true;
    const align = () => {
      if (active && location.hash === '#' + id)
        document.getElementById(id)?.scrollIntoView({block:'start', behavior:'instant'});
    };
    // A mobile reflow above the journal can move the anchor after pageshow.
    // Follow initial layout changes only until the reader takes control.
    let observer, expiry;
    const stop = () => {
      active = false;
      observer?.disconnect();
      clearTimeout(expiry);
    };
    if (id === 'journal' && window.ResizeObserver) {
      observer = new ResizeObserver(() => requestAnimationFrame(align));
      observer.observe(document.querySelector('main'));
      expiry = setTimeout(stop, 5000);
    }
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    events.forEach(type => window.addEventListener(type, stop, {once:true, passive:true}));
    align();
    document.fonts.ready.then(() => requestAnimationFrame(align));
    const settled = () => requestAnimationFrame(() => requestAnimationFrame(align));
    window.addEventListener('pageshow', settled, {once:true});
    return () => {
      cleanup();
      stop();
      window.removeEventListener('pageshow', settled);
      events.forEach(type => window.removeEventListener(type, stop));
    };
  }, []);
  const h = React.createElement;
  const t = (fr, english) => en ? english : fr;
  const asset = en ? '../assets/' : 'assets/';
  const title = (label, first, last) => h('header',null,
    h('div',{className:'home-label mono'},label),
    h('h2',null,first+' ',h('em',null,last)));
  const arrow = () => h('span',{className:'home-arrow','aria-hidden':'true'},'↗');
  const more = (url, name) => h('a',{className:'home-more',href:url},name,arrow());
  const image = (path,alt='',props={}) => h('img',{...props,src:asset+path,loading:'lazy',decoding:'async',alt});
  const areas = [
    ['hanche','hip',t('Hanche','Hip')],
    ['genou','knee',t('Genou','Knee')],
    ['cheville','ankle',t('Cheville','Ankle')],
    ['pied','foot',t('Pied','Foot')]
  ];
  const jointLinks = [
    [t('Hanche','Hip'),t('prothese-hanche.html','chirurgie.html#hanche')],
    [t('Genou','Knee'),t('prothese-genou.html','chirurgie.html#genou')]
  ];
  const techniques = [
    {
      img:'prp', name:t('Infiltrations et PRP','Injections and PRP'),
      text:t('Corticoïdes, acide hyaluronique ou plasma riche en plaquettes (PRP). Quelles différences pour le genou ?','Corticosteroids, hyaluronic acid or platelet-rich plasma (PRP). How do knee injections differ?'),
      links:en ? [['Ask the practice','contact.html']] : [['Comprendre les injections','actualites/38-infiltrations-genou.html']]
    },{
      img:'arthroscopie', name:t('Arthroscopie','Arthroscopy'),
      text:t('Le chirurgien utilise une caméra et de petits instruments pour intervenir dans le genou ou la cheville.','The surgeon uses a camera and small instruments to operate inside the knee or ankle.'),
      links:[[t('Genou','Knee'),'chirurgie.html#genou'],[t('Cheville','Ankle'),'chirurgie.html#cheville']]
    },{
      img:'cartilage', name:t('Greffe de cartilage','Cartilage grafting'),
      text:t('Comment réparer une lésion localisée du cartilage du genou ou de la cheville ? Découvrez les étapes de la greffe.','How can a localised cartilage injury in the knee or ankle be repaired? Explore the steps of a graft.'),
      links:[[t('Les étapes de la greffe','How grafting works'),'greffe-cartilagineuse.html']]
    },{
      img:'prothese', name:t('Prothèses articulaires','Joint replacement'),
      text:t('Comparez les voies d’abord de la hanche et découvrez le rôle du robot ROSA pour certaines prothèses de genou.','When might you consider a hip or knee replacement? Read about the procedure and recovery.'),
      links:jointLinks
    },{
      img:'trauma', name:t('Traumatologie','Injury care'),
      text:t('Fractures, entorses graves et blessures sportives. Retrouvez les interventions selon la zone touchée.','Explore treatment for fractures, severe sprains and sports injuries by area of injury.'),
      links:[[t('Les interventions','Trauma surgery'),'chirurgie.html#trauma']]
    },{
      img:'raac', name:t('Après l’opération','After surgery'),
      text:t('La récupération améliorée après chirurgie (RAAC) associe notamment la prise en charge de la douleur et la reprise de la marche.','Enhanced recovery after surgery (ERAS) includes pain management and getting back on your feet.'),
      links:[[t('Questions sur la reprise','Recovery questions'),'faq.html#theme-apres']]
    }
  ];
  const paths = [["Comprendre ma douleur", "comprendre-ma-douleur.html", "anatomy/hip-photo-400.webp"], ["Voir les interventions", "chirurgie.html", "dr-bloc-2.webp"], ["Préparer mon opération", "parcours-soins.html#preparer", "consultation-poster.jpg"], ["Après mon opération", "parcours-soins.html#retour", "mouvement-pied.webp"]];
  return h('div',{className:'home-flow'},
    !en ? h('section',{className:'home-wrap home-areas',id:'specialites'},
      h('div',{className:'home-heading'},
        title('Votre parcours','Par où','commencer ?'),more('pathologies.html','Toutes les pathologies')),
      h('div',{className:'home-atlas home-choices'},paths.map(([name,href,file],i)=>
        h('a',{href,key:href},image(file),h('span',{className:'mono'},'0'+(i+1)+' ↗'),h('strong',null,name)))),
      h('nav',{className:'home-regions','aria-label':'Interventions par articulation'},
        areas.map(([id,,name])=>h('a',{key:id,href:'chirurgie.html#'+id},name)))) :
    h('section',{className:'home-wrap home-areas',id:'specialites'},
      h('div',{className:'home-heading'},
        title(t('Spécialités','Specialties'),t('Quelle articulation','Which joint'),t('vous gêne ?','is bothering you?')),
        more('chirurgie.html','All procedures')),
      h('div',{className:'home-atlas'},areas.map(([id,file,name],i)=>
        h('a',{key:id,href:'chirurgie.html#'+id},image('anatomy/'+file+'-photo.webp','',{
          width:800,height:993,sizes:'(max-width: 950px) 44vw, (max-width: 1644px) 22vw, 370px',
          srcSet:asset+'anatomy/'+file+'-photo-400.webp 400w, '+asset+'anatomy/'+file+'-photo.webp 800w'
        }),
          h('span',{className:'mono'},'0'+(i+1)),h('strong',null,name,arrow()))))),
    h('section',{className:'home-wrap home-approach'},
      h('div',{className:'home-split'},
        h('figure',null,image('dr-bloc-1200.webp',t('Dr François Lozach au bloc opératoire','Dr François Lozach in the operating theatre'))),
        h('div',null,title(t('Mon approche','My approach'),t('Le geste juste,','The right care,'),t('pas le geste de trop.','at the right time.')),
          h('p',null,t('Marcher sans douleur, reprendre le sport ou simplement monter un escalier. En consultation, je vous demande d’abord quels gestes vous manquent au quotidien.','Walking without pain, returning to sport or simply climbing stairs. In a consultation, I start by asking which everyday movements you miss.')),
          h('p',null,t('Nous examinons ensemble les options de traitement. Si une opération est indiquée, je vous explique le geste proposé et les étapes de votre récupération.','We review your options together. If surgery is appropriate, I explain the proposed procedure and what to expect during recovery.')),
          more('parcours.html',t('Découvrir mon parcours','About my training'))))),
    h('section',{className:'home-wrap home-care',id:'traitements'},
      h('div',{className:'home-heading'},
        title(t('Soins et interventions','Care and procedures'),t('Les options de','Your treatment'),t('traitement.','options.')),
        more('pathologies.html',t('Explorer les pathologies','Browse conditions'))),
      h(en ? React.Fragment : 'details',en ? null : {className:'home-options',open:location.hash==='#traitements',id:'options-soins'},
      !en && h('summary',null,'Explorer les six familles de soins'),
      h('div',{className:'care-grid'},techniques.map(({name,text,img,links})=>{
        const src = asset+'techniques/tech-'+img;
        return h('article',{key:img},
          h('img',{src:src+'-480.webp',srcSet:src+'-480.webp 480w, '+src+'-960.webp 960w',
            sizes:'(max-width:620px) 90vw, (max-width:980px) 44vw, 30vw',
            alt:'',loading:'lazy',decoding:'async',width:960,height:720}),
          h('h3',null,name),h('p',null,text),
          h('div',{className:'care-links'},links.map(([label,href])=>
            h('a',{key:href,href,'aria-label':name+' — '+label},label,arrow()))));
      })))),
    h('aside',{className:'home-wrap home-nerve'},
      h('p',null,t('Fourmillements ou perte de sensibilité dans la jambe ou le pied ?','Tingling or numbness in your leg or foot?')),
      more(en?'pathologie-compressions-dynamiques-neurologiques-nerf-sciatique.html':'chirurgie-nerfs-peripheriques.html#nerfs',t('Comprendre les compressions nerveuses','Understanding nerve compression'))),
    !en && h(HomeJournal),
    h('section',{className:'home-place',id:'consultation-sete'},
      h('picture',null,
        h('source',{media:'(max-width: 520px)',srcSet:asset+'cabinet-sete-mobile.webp'}),
        image('cabinet-sete.webp',t('Vue de Sète','View of Sète'),{width:1400,height:564})),
      h('div',{className:'home-wrap'},
        title(t('Informations pratiques','Practical information'),t('Consultations','Consultations'),t('à Sète.','in Sète.')),
        h('p',null,t('Le Dr François Lozach reçoit au Pôle Santé Thau, 310 avenue du Maréchal Juin, 34200 Sète (Hérault).','Dr François Lozach sees patients at Pôle Santé Thau, 310 avenue du Maréchal Juin, 34200 Sète, Hérault.')),
        h('p',null,t('Les interventions ont lieu à la Polyclinique Sainte-Thérèse, 6 quai du Mas Coulet, à Sète.','Surgery takes place at Polyclinique Sainte-Thérèse, 6 quai du Mas Coulet, Sète.')),
        h('div',{className:'home-contact'},more('contact.html#acces',t('Adresses et itinéraires','Addresses and directions')),more('tel:0467530924','04 67 53 09 24')))));
}

// Keep the pre-rendered links available if the public journal cannot be reached.
const journalSnapshot = Array.from(document.querySelectorAll('#journal article'), card => ({
  href: card.querySelector('a').pathname,
  title: card.querySelector('h3').textContent,
  category: card.querySelector('b').textContent,
  duration: card.querySelector('small').textContent,
  poster: card.querySelector('img').getAttribute('src'),
  video: card.dataset.video
}));

function readJournal(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const local = (path, pattern) => {
    if (!path) return;
    try {
      const url = new URL(path, location.origin + '/actualites/');
      if (url.origin === location.origin && pattern.test(url.pathname)) return url.pathname;
    } catch { /* Skip malformed media links. */ }
  };
  const articles = new Map();
  for (const card of template.content.querySelectorAll('.grid article.card')) {
    const href = local(card.querySelector('a')?.getAttribute('href'), /^\/actualites\/[\w-]+\.html$/);
    const title = card.querySelector('h3')?.textContent.trim();
    const poster = local(card.dataset.poster || card.querySelector('video')?.getAttribute('poster') ||
      card.querySelector('img')?.getAttribute('src'), /\.(webp|jpe?g|avif|png)$/i);
    if (!href || !title || !poster || articles.has(href)) continue;
    const video = local(card.dataset.video || card.querySelector('video[src], video source[src]')?.getAttribute('src'), /\.(mp4|webm)$/i);
    const duration = card.querySelector('.meta span')?.textContent.replace(' de lecture','');
    articles.set(href, {href, title, poster, video, duration, category:card.dataset.category});
    if (articles.size === 3) break;
  }
  return [...articles.values()];
}

function JournalMedia({item}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const node = ref.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!window.IntersectionObserver || navigator.connection?.saveData) return;
    let visible = false;
    const update = () => {
      const play = visible && !document.hidden && !motion.matches;
      node.classList.toggle('moving', play);
      const film = node.querySelector('video');
      if (!film) return;
      if (!play) return film.pause();
      if (!film.src) film.src = item.video;
      film.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .2;
      update();
    }, {threshold:.2});
    observer.observe(node);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      node.querySelector('video')?.pause();
    };
  }, [item.video]);
  const h = React.createElement;
  return h('span',{className:'journal-media',ref,'aria-hidden':true},
    h('img',{src:item.poster,alt:'',loading:'lazy',decoding:'async'}),
    item.video && h('video',{key:item.video,muted:true,loop:true,playsInline:true,preload:'none',
      onPlaying:e=>e.currentTarget.classList.add('ready'),onError:e=>e.currentTarget.classList.remove('ready')}),
    h('span',{className:'home-arrow'},'↗'));
}

function HomeJournal() {
  const h = React.createElement;
  const [items,setItems] = React.useState(journalSnapshot);
  React.useEffect(() => {
    const controller = new AbortController();
    fetch('/actualites/', {cache:'no-cache',signal:controller.signal})
      .then(response => response.ok ? response.text() : '')
      .then(readJournal)
      .then(list => { if (list.length) setItems(list); })
      .catch(() => {}); // Offline: keep the HTML snapshot.
    return () => controller.abort();
  }, []);
  return h('section',{id:'journal',className:'home-wrap home-journal'},
    h('header',null,h('div',{className:'home-label mono'},'Le journal'),
      h('h2',null,'Dernières ',h('em',null,'actualités.'))),
    h('div',{className:'journal-grid'},items.map(item =>
      h('article',{key:item.href},h('a',{href:item.href},
        h(JournalMedia,{item}),
        h('div',null,h('div',{className:'journal-info'},h('b',null,item.category),h('small',null,item.duration)),
          h('h3',null,item.title)))))),
    h('a',{className:'home-more',href:'/actualites/'},'Toutes les actualités',h('span',{className:'home-arrow','aria-hidden':true},'↗')));
}
