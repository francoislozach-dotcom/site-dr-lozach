const guideMarkup=document.getElementById('honoraires').innerHTML;function guideScroll(node){if(node && location.hash==='#honoraires')requestAnimationFrame(()=>node.scrollIntoView({behavior:'instant'}))}
const THEMES = [
  {
    "id": "consultation",
    "key": "Consultation",
    "name": "Consultation",
    "accroche": "Before your surgery.",
    "items": [
      {
        "q": "Do I need a referral from my GP to book a consultation?",
        "a": "No, you can book a consultation directly without a referral. However, a letter from your GP is appreciated as it helps optimise the consultation. For reimbursement by the National Health Insurance (Assurance Maladie), it is always preferable to go through your GP within the coordinated care pathway. Your GP acts as a genuine 'control tower' who knows you well and will guide you to the right care pathway."
      },
      {
        "q": "How do I book an appointment?",
        "a": "Appointments can be booked via Doctolib or by phone on 04 67 53 09 24. The secretary's office is reachable Monday to Friday. For urgent trauma cases, contact the Pôle Santé Thau clinic directly, unscheduled medical care unit, level -1."
      },
      {
        "q": "What documents should I bring to the first consultation?",
        "a": "Please bring any recent imaging (X-rays, MRI, CT scan), your current prescriptions, your health insurance card and complementary insurance details, and if possible a summary of your medical and surgical history."
      },
      {
        "q": "Does Dr Lozach practise in the private sector (Sector 2)?",
        "a": "Yes, Dr Lozach practises in the private sector (Sector 2). A written estimate will be provided before any surgical procedure. Most complementary insurance plans cover all or part of the additional fees."
      }
    ]
  },
  {
    "id": "avant",
    "key": "Before surgery",
    "name": "Before surgery",
    "accroche": "What you need to know.",
    "items": [
      {
        "q": "How should I prepare for surgery?",
        "a": "Follow the personalised instructions given during your anaesthetic assessment, including fasting and medication advice. Do not stop any treatment without medical advice. If same-day discharge is planned, where appropriate, arrange an escort home."
      },
      {
        "q": "Which procedures can be performed as day surgery?",
        "a": "Several procedures can be performed as day surgery when the situation allows: hip replacement, knee replacement, knee and ankle arthroscopy, knee ligament reconstruction, meniscus surgery, cartilage grafting and peripheral nerve surgery. Otherwise, a short hospital stay is planned. The decision depends on your health, the procedure and your return home."
      },
      {
        "q": "What is the ROSA robot and why is it used?",
        "a": "ROSA assists the surgeon with planning and implant positioning during knee replacement. Its use depends on the indication; it does not guarantee faster recovery or a longer-lasting implant."
      },
      {
        "q": "What is a one-stage autologous cartilage graft?",
        "a": "This technique uses fragments of the patient’s cartilage during a single procedure. Suitability, operating time and recovery instructions are assessed individually. The Cartilage graft page explains the approach and its limitations."
      }
    ]
  },
  {
    "id": "apres",
    "key": "After surgery",
    "name": "After surgery",
    "accroche": "Recovery, step by step.",
    "items": [
      {
        "q": "When can I drive again after a hip replacement?",
        "a": "Driving can resume after reassessment, when you can control the vehicle and perform an emergency stop safely, and medication does not impair alertness. Ask your surgeon for individual advice."
      },
      {
        "q": "When can I return to sport after ACL reconstruction?",
        "a": "Straight-line sports without pivoting, such as running, resume from 3 months. Pivoting and rotational sports, and unrestricted activity, are allowed from 9 months, once objective criteria have been met (isokinetic tests, functional tests)."
      },
      {
        "q": "Is post-operative pain significant?",
        "a": "Pain management is adapted to the procedure and to each patient, in coordination with the anaesthesia team. Follow the discharge prescription and contact the care team if pain increases or is not relieved."
      },
      {
        "q": "When is the first post-operative consultation?",
        "a": "The first follow-up consultation takes place at 4 weeks for the majority of procedures, with clinical examination and X-ray review. Further consultations are scheduled at 3 months, 6 months, and 1 year."
      },
      {
        "q": "Can physiotherapy be done at home?",
        "a": "Outpatient physiotherapy with a private physiotherapist is sufficient for the vast majority of procedures. Inpatient rehabilitation (SSR) can be arranged for patients who live alone, elderly patients, or after certain complex revision surgeries. A detailed rehabilitation protocol will be provided at discharge."
      }
    ]
  },
  {
    "id": "protheses",
    "key": "Joint replacements",
    "name": "Joint replacements",
    "accroche": "What you need to know.",
    "items": [
      {
        "q": "How long does a hip or knee replacement last?",
        "a": "Implant longevity varies with the implant, the condition of the joint, activity and individual factors. Regular follow-up helps identify wear or complications; a revision may sometimes be required."
      },
      {
        "q": "Can I have an MRI scan with a joint replacement?",
        "a": "An MRI may be possible with a joint replacement, but its compatibility and scanning conditions must be checked for your specific implant by the radiology team. Inform them of all implanted devices before the examination and bring your implant card or operative report if available."
      },
      {
        "q": "What precautions should I take after a hip replacement?",
        "a": "For the first 3 months, avoid crossing your legs, bending the hip beyond 90°, and sitting in very low seats. These precautions are progressively lifted as the capsular healing progresses. A detailed list will be provided before discharge."
      }
    ]
  },
  {
    "id": "expertise",
    "key": "Medical expertise",
    "name": "Medical expertise",
    "accroche": "A complementary activity.",
    "items": [
      {
        "q": "Does Dr Lozach carry out medico-legal assessments?",
        "a": "Yes, Dr Lozach is a court-appointed expert at the Montpellier Court of Appeal. He carries out amicable and judicial assessments in personal injury cases (road traffic accidents, workplace accidents, medical liability)."
      },
      {
        "q": "How can I request an assessment?",
        "a": "Requests typically come from insurance companies, solicitors, or courts. Please contact the secretary's office at secretariat@ortho-7.fr, specifying the nature of the request (amicable, judicial, CCI) and enclosing available medical documents."
      }
    ]
  }
];
const TOTAL_Q = THEMES.reduce((n, t) => n + t.items.length, 0);
function FaqHero({
  filter,
  setFilter
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let raf, start;
    const tick = t => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / 1500);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * TOTAL_Q));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const filters = [{
    id: 'all',
    name: 'All'
  }, ...THEMES.map(t => ({
    id: t.id,
    name: t.key
  }))];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 180,
      paddingBottom: 80,
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    className: "faq-hero-img",
    src: "/assets/faq-hero-1600.webp",
    srcSet: "/assets/faq-hero-800.webp 800w, /assets/faq-hero-1600.webp 1600w",
    sizes: "100vw",
    width: 1600,
    height: 800,
    alt: "",
    "aria-hidden": "true",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("style", null, ".faq-hero-img{position:absolute;inset:0 0 0 auto;width:72%;height:100%;object-fit:cover;object-position:right center;opacity:.42;pointer-events:none;z-index:0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}@media(max-width:720px){.faq-hero-img{width:100%;opacity:.3}}"), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("h1", {className: "eyebrow page-topic"}, "Questions about consultations and surgery"), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display"
  }, "Questions")), /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display soft-dynamic",
    style: {
      color: 'var(--gold)',
      fontStyle: 'italic',
      display: 'inline-block'
    }
  }, "Frequently asked.")), /*#__PURE__*/React.createElement("p", {
    className: "reveal",
    style: {
      maxWidth: 600,
      fontSize: 18,
      lineHeight: 1.5,
      color: 'var(--ink-2)',
      marginTop: 48,
      fontFamily: 'var(--serif)',
      fontStyle: 'italic'
    }
  }, "Answers to the questions you ask before and after surgery."), /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      marginTop: 32,
      fontFamily: 'var(--mono)',
      fontSize: 13,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--gold)'
    }
  }, count, " question", count > 1 ? 's' : '', " · ", THEMES.length, " themes"), /*#__PURE__*/React.createElement("div", {
    className: "faq-filters reveal"
  }, filters.map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    className: 'faq-filter' + (filter === f.id ? ' active' : ''),
    onClick: () => {
      setFilter(f.id);
      if (f.id !== 'all') {
        setTimeout(() => {
          const el = document.getElementById('theme-' + f.id);
          if (el) window.scrollTo({
            top: el.offsetTop - 60,
            behavior: 'smooth'
          });
        }, 320);
      }
    }
  }, f.name)))));
}
function FaqRow({
  q,
  a,
  isOpen,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'faq-row' + (isOpen ? ' open' : '')
  }, /*#__PURE__*/React.createElement("button", {
    type: "button", onClick: onToggle, "aria-expanded": isOpen,
    className: "faq-q"
  }, /*#__PURE__*/React.createElement("div", {
    className: "faq-q-text"
  }, q), /*#__PURE__*/React.createElement("div", {
    className: "faq-chev"
  }, "›")), /*#__PURE__*/React.createElement("div", {
    className: "faq-a-wrap", hidden: !isOpen
  }, /*#__PURE__*/React.createElement("div", {
    className: "faq-a-line"
  }), /*#__PURE__*/React.createElement("div", {
    className: "faq-a"
  }, a)));
}
function FaqTheme({
  theme,
  index,
  filter
}) {
  const [openIdx, setOpenIdx] = useState(-1);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setInView(true), 80 + index * 50);
    return () => clearTimeout(t);
  }, [index]);
  const hidden = filter !== 'all' && filter !== theme.id;
  return /*#__PURE__*/React.createElement("section", {
    ref: ref,
    id: 'theme-' + theme.id,
    className: 'faq-theme' + (inView ? ' is-in' : '') + (hidden ? ' is-hidden' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "line-mask"
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 'clamp(40px, 5vw, 64px)'
    }
  }, theme.name, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: 'var(--gold)',
      fontSize: 20,
      marginTop: 12,
      marginBottom: 48
    }
  }, theme.accroche), /*#__PURE__*/React.createElement("div", null, theme.items.map((it, i) => /*#__PURE__*/React.createElement(FaqRow, {
    key: i,
    q: it.q,
    a: it.a,
    isOpen: openIdx === i,
    onToggle: () => setOpenIdx(openIdx === i ? -1 : i)
  })))));
}
function App() {
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    const bar = document.getElementById('scrollBar');
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (bar) bar.style.transform = 'scaleX(' + p + ')';
    };
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Cursor, null), /*#__PURE__*/React.createElement(Nav, {
    active: "faq"
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(FaqHero, {
    filter: filter,
    setFilter: setFilter
  }), React.createElement('section',{id:'honoraires',className:'guide-focus',dangerouslySetInnerHTML:{__html:guideMarkup},ref:guideScroll}), THEMES.map((t, i) => /*#__PURE__*/React.createElement(FaqTheme, {
    key: t.id,
    theme: t,
    index: i,
    filter: filter
  }))), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('app')).render(/*#__PURE__*/React.createElement(App, null));
