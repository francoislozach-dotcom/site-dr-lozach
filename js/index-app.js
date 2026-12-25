const guideMarkup=document.getElementById('guides-patients').innerHTML;function guideScroll(node){if(node && location.hash==='#guides-patients')requestAnimationFrame(()=>node.scrollIntoView({behavior:'instant'}))}
function App() {
  useReveal();
  const h = React.createElement;
  return h(React.Fragment, null, h(Cursor), h(Nav, {active:'accueil'}),
    h('main', null, h(HeroStride), h(HomeSections, {en:false}), React.createElement('section',{id:'guides-patients',className:'guide-focus',dangerouslySetInnerHTML:{__html:guideMarkup},ref:guideScroll})), h(Footer));
}
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App));
