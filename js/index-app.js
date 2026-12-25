function App() {
  useReveal();
  const h = React.createElement;
  return h(React.Fragment, null, h(Cursor), h(Nav, {active:'accueil'}),
    h('main', null, h(HeroStride), h(HomeSections, {en:false})), h(Footer));
}
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App));
