function SeteAccess({en}) {
  const h = React.createElement;
  const t = (fr,eng) => en ? eng : fr;
  React.useLayoutEffect(() => {
    if (location.hash === '#acces') document.getElementById('acces').scrollIntoView({behavior:'instant'});
  }, []);
  const office = '310 avenue du Maréchal Juin';
  const route = (label, street, city) => {
    const destination = encodeURIComponent(street + ', 34200 Sète, France');
    const origin = city ? '&origin=' + encodeURIComponent(city + ', France') : '';
    return h('a', {key:label, href:'https://www.google.com/maps/dir/?api=1&destination=' + destination + origin,
      target:'_blank', rel:'noopener noreferrer'}, label, h('span', {'aria-hidden':'true'}, ' ↗'));
  };
  const place = (purpose,name,street,label) => h('div',null,
    h('div',{className:'mono'},purpose),h('h3',null,name),
    h('p',null,street + ', 34200 Sète'),route(label,street));
  return h('section',{id:'acces',className:'consultation-checklist container','aria-labelledby':'places-title'},
    h('h2',{id:'places-title'},t('Où se rendre à Sète ?','Where to go in Sète')),
    h('div',{className:'consultation-grid'},
      place(t('Consultations','Appointments'),'Pôle Santé Thau',office,t('Itinéraire vers le cabinet','Directions to the practice')),
      place(t('Interventions','Surgery'),'Polyclinique Sainte-Thérèse','6 quai du Mas Coulet',t('Itinéraire vers la clinique','Directions to the hospital'))),
    h('p',null,t('Avant de partir, vérifiez le lieu indiqué sur votre convocation.','Check the location on your appointment letter before you travel.')),
    h('div',{className:'origins'},h('h3',null,t('Venir au cabinet depuis Montpellier ou le bassin de Thau','Getting to the practice from Montpellier or the Thau lagoon area')),
      ['Montpellier','Frontignan','Balaruc-les-Bains','Mèze'].map(city => route(city,office,city))));
}
