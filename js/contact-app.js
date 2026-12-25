const guideMarkup=document.getElementById('avant-visite').innerHTML;function guideScroll(node){if(node && location.hash==='#avant-visite')requestAnimationFrame(()=>node.scrollIntoView({behavior:'instant'}))}
/* Vidéo d'ambiance « consultation » : 3 plans en boucle, discrète, bords fondus dans la page.
   Lue seulement quand elle est visible ; image fixe si l'utilisateur limite les animations. */
function ConsultVideo() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current && ref.current.querySelector('video');
    if (!v) return;
    v.muted = true;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) { v.play().catch(() => {}); return; }
    const io = new IntersectionObserver((en) => {
      en.forEach((e) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    }, { rootMargin: '200px 0px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const fade = 'radial-gradient(ellipse 58% 64% at 50% 50%, #000 18%, rgba(0,0,0,0.4) 55%, transparent 92%)';
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: "consult-video",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    style: { width: '100%', aspectRatio: '1280 / 536', opacity: 0.58, WebkitMaskImage: fade, maskImage: fade },
    dangerouslySetInnerHTML: { __html: '<video muted loop playsinline preload="none" poster="assets/consultation-poster.jpg?v=4" width="1280" height="536" style="display:block;width:100%;height:100%;object-fit:cover"><source src="assets/consultation.webm?v=4" type="video/webm"><source src="assets/consultation.mp4?v=4" type="video/mp4"></video>' }
  }), /*#__PURE__*/React.createElement("style", null, `
    .consult-video { position: absolute; right: 3vw; top: 150px; width: min(46vw, 640px); pointer-events: none; z-index: 0; }
    @media (max-width: 800px) { .consult-hero { display: flex; flex-direction: column; } .consult-video { order: 2; position: relative; right: auto; top: auto; width: auto; margin: 28px 16px 0; } }
  `));
}

function App() {
  useReveal();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Cursor, null), /*#__PURE__*/React.createElement(Nav, {
    active: "contact"
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 180,
      paddingBottom: 80,
      position: 'relative'
    },
    className: "consult-hero"
  }, /*#__PURE__*/React.createElement(ConsultVideo, null), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: { position: 'relative', zIndex: 1 }
  }, /*#__PURE__*/React.createElement("h1", {className: "eyebrow page-topic"}, "Consultation et rendez-vous à Sète"), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display"
  }, "Prendre")), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display italic",
    style: {
      color: 'var(--gold)'
    }
  }, "rendez-vous.")))), /*#__PURE__*/React.createElement("section", {
    id: "rdv",
    style: {
      paddingTop: 0,
      paddingBottom: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24
    },
    className: "rdv-grid"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.doctolib.fr/chirurgien-orthopediste/sete/francois-lozach",
    target: "_blank",
    rel: "noopener",
    className: "hoverable",
    style: {
      padding: 48,
      background: 'var(--bg-deep)',
      color: 'var(--ink)',
      borderRadius: 4,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 320,
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.4s var(--ease-out)'
    },
    onMouseEnter: e => e.currentTarget.style.transform = 'translateY(-6px)',
    onMouseLeave: e => e.currentTarget.style.transform = 'none'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -100,
      bottom: -100,
      opacity: 0.15
    }
  }, /*#__PURE__*/React.createElement(JointGlyph, {
    kind: "hip",
    size: 400
  })), /*#__PURE__*/React.createElement("div", {
    className: "mono gold",
    style: {
      color: 'var(--gold)',
      position: 'relative'
    }
  }, "01 \u2014 En ligne"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "serif",
    style: {
      fontSize: 'clamp(40px, 5vw, 64px)',
      marginBottom: 16
    }
  }, "Doctolib"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(253,250,243,0.7)',
      marginBottom: 24,
      maxWidth: 360
    }
  }, "R\xE9servation imm\xE9diate, 24h/24. Premi\xE8re consultation ou suivi."), /*#__PURE__*/React.createElement("span", {
    className: "btn",
    style: {
      background: 'var(--gold)',
      color: '#001318'
    }
  }, "Prendre RDV en ligne", /*#__PURE__*/React.createElement("svg", {
    className: "arrow",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 14L14 2M14 2H4M14 2V12",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }))))), /*#__PURE__*/React.createElement("a", {
    href: "tel:0467530924",
    className: "hoverable",
    style: {
      padding: 48,
      background: 'var(--bg-deep)',
      border: '1px solid var(--line)',
      borderRadius: 4,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 320,
      transition: 'transform 0.4s var(--ease-out)'
    },
    onMouseEnter: e => e.currentTarget.style.transform = 'translateY(-6px)',
    onMouseLeave: e => e.currentTarget.style.transform = 'none'
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      color: 'var(--gold-deep)'
    }
  }, "02 \u2014 Par t\xE9l\xE9phone"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "serif",
    style: {
      fontSize: 'clamp(40px, 5vw, 64px)',
      marginBottom: 16
    }
  }, "Secr\xE9tariat"), /*#__PURE__*/React.createElement("p", {
    className: "serif",
    style: {
      fontSize: 32,
      color: 'var(--gold-deep)',
      marginBottom: 8
    }
  }, "04 67 53 09 24"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--muted)'
    }
  }, "Lun–jeu 9 h–13 h et 14 h–16 h 30 · Ven 9 h–13 h")))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 800px) { .rdv-grid { grid-template-columns: 1fr !important; } }`))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--bg-deep)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 80,
      alignItems: 'flex-start'
    },
    className: "cab-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "\u25CD Cabinet"), /*#__PURE__*/React.createElement("h2", {
    className: "serif",
    style: {
      fontSize: 'clamp(40px, 5vw, 72px)',
      marginBottom: 24
    }
  }, "P\xF4le Sant\xE9 Thau"), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--line)'
    }
  }, [['Adresse', '310 avenue du Maréchal Juin, 34200 Sète'], ['Téléphone', '04 67 53 09 24'], ['Email', 'secretariat@ortho-7.fr'], ['Horaires', 'Lun–jeu 9 h–13 h et 14 h–16 h 30 · Ven 9 h–13 h'], ['Accès', 'Parking disponible à la Polyclinique Sainte-Thérèse']].map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '20px 0',
      borderBottom: '1px solid var(--line)',
      display: 'grid',
      gridTemplateColumns: '120px 1fr',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: 'var(--muted)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontSize: 18
    }
  }, v))))), /*#__PURE__*/React.createElement("figure", {
    className: "reveal cab-img-frame", id: "panorama"
  }, React.createElement("img", {
    loading: "lazy", decoding: "async", src: "assets/cabinet-sete.jpg", width: 2793, height: 1126,
    alt: "Vue panoramique de Sète et de son port", className: "cab-img"
  }), React.createElement("figcaption", { className:"mono" }, "Sète · Le port et le mont Saint-Clair"))))), React.createElement(SeteAccess, {en:false}), React.createElement('section',{id:'avant-visite',className:'guide-focus',dangerouslySetInnerHTML:{__html:guideMarkup},ref:guideScroll}), React.createElement(ConsultationChecklist, null)), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('app')).render(/*#__PURE__*/React.createElement(App, null));
