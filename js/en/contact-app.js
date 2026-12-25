const guideMarkup=document.getElementById('avant-visite').innerHTML;function guideScroll(node){if(node && location.hash==='#avant-visite')requestAnimationFrame(()=>node.scrollIntoView({behavior:'instant'}))}
function App() {
  useReveal();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Cursor, null), /*#__PURE__*/React.createElement(Nav, {
    active: "contact"
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 180,
      paddingBottom: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("h1", {className: "eyebrow page-topic"}, "Consultation and appointments in Sète"), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display"
  }, "Book an")), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display italic",
    style: {
      color: 'var(--gold)'
    }
  }, "appointment.")))), /*#__PURE__*/React.createElement("section", {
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
  }, "/01 — Online"), /*#__PURE__*/React.createElement("div", {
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
  }, "Instant booking, 24/7. First consultation or follow-up."), /*#__PURE__*/React.createElement("span", {
    className: "btn",
    style: {
      background: 'var(--gold)',
      color: '#001318'
    }
  }, "Book on Doctolib", /*#__PURE__*/React.createElement("svg", {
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
  }, "/02 — By phone"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "serif",
    style: {
      fontSize: 'clamp(40px, 5vw, 64px)',
      marginBottom: 16
    }
  }, "Secretary"), /*#__PURE__*/React.createElement("p", {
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
  }, "Mon–Thu 9 am–1 pm and 2–4:30 pm · Fri 9 am–1 pm")))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 800px) { .rdv-grid { grid-template-columns: 1fr !important; } }`))), /*#__PURE__*/React.createElement("section", {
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
  }, "◍ Practice"), /*#__PURE__*/React.createElement("h2", {
    className: "serif",
    style: {
      fontSize: 'clamp(40px, 5vw, 72px)',
      marginBottom: 24
    }
  }, "P\xF4le Sant\xE9 Thau"), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--line)'
    }
  }, [['Address', '310 avenue du Maréchal Juin, 34200 Sète'], ['Phone', '04 67 53 09 24'], ['Email', 'secretariat@ortho-7.fr'], ['Hours', 'Mon–Thu 9 am–1 pm and 2–4:30 pm · Fri 9 am–1 pm'], ['Getting here', 'Parking available at Polyclinique Sainte-Thérèse']].map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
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
    loading: "lazy", decoding: "async", src: "../assets/cabinet-sete.jpg", width: 2793, height: 1126,
    alt: "Panoramic view of Sète and its harbour", className: "cab-img"
  }), React.createElement("figcaption", { className:"mono" }, "Sète · The harbour and Mont Saint-Clair"))))), React.createElement(SeteAccess, {en:true}), React.createElement('section',{id:'avant-visite',className:'guide-focus',dangerouslySetInnerHTML:{__html:guideMarkup},ref:guideScroll}), React.createElement(ConsultationChecklist, null)), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('app')).render(/*#__PURE__*/React.createElement(App, null));
