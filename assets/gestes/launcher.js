(()=>{
 const en=document.documentElement.lang==='en';
 const catalog={
  "1": [
    "geste-01.html",
    "Prothèse totale de hanche",
    "Total hip replacement"
  ],
  "2": [
    "geste-02.html",
    "Reprise de prothèse totale de hanche",
    "Revision hip replacement"
  ],
  "3": [
    "geste-03.html",
    "Forage de la tête fémorale avec autogreffe osseuse",
    "Femoral head decompression and bone grafting"
  ],
  "4": [
    "geste-04.html",
    "Neurolyse du nerf sciatique en région fessière",
    "Sciatic nerve release"
  ],
  "5": [
    "geste-05.html",
    "Prothèse totale du genou",
    "Total knee replacement"
  ],
  "6": [
    "geste-06.html",
    "Prothèse unicompartimentale du genou (PUC)",
    "Partial knee replacement"
  ],
  "7": [
    "geste-07.html#osteotomie",
    "Ostéotomie tibiale de valgisation",
    "High tibial osteotomy"
  ],
  "8": [
    "geste-07.html#lca",
    "Reconstruction arthroscopique du LCA par DT4",
    "ACL reconstruction (DT4)"
  ],
  "9": [
    "geste-07.html#lcp",
    "Reconstruction arthroscopique du LCP",
    "PCL reconstruction"
  ],
  "10": [
    "geste-07.html#meniscectomie",
    "Traitement arthroscopique des lésions méniscales · méniscectomie partielle",
    "Partial meniscectomy"
  ],
  "11": [
    "geste-07.html#suture",
    "Traitement arthroscopique des lésions méniscales · suture",
    "Meniscal repair"
  ],
  "12": [
    "geste-07.html#cartilage",
    "Greffe autologue de cartilage du genou en un temps",
    "One-stage autologous knee cartilage graft"
  ],
  "13": [
    "geste-07.html#rotule",
    "Instabilité rotulienne · transposition de la TTA et reconstruction du MPFL",
    "Tibial tubercle transfer and MPFL reconstruction"
  ],
  "14": [
    "geste-14.html",
    "Ligamentoplastie latérale de cheville au rétinaculum des extenseurs",
    "Lateral ankle ligament reconstruction"
  ],
  "15": [
    "geste-15.html",
    "Conflit antérieur de cheville sous arthroscopie",
    "Anterior ankle impingement"
  ],
  "16": [
    "geste-16.html",
    "Conflit postérieur de cheville · os trigone",
    "Posterior ankle impingement (os trigonum)"
  ],
  "17": [
    "geste-17.html",
    "Greffe cartilagineuse du dôme du talus",
    "Talar cartilage graft"
  ],
  "18": [
    "geste-18.html#peignage",
    "Peignage du tendon d’Achille",
    "Achilles tendon longitudinal tenotomies"
  ],
  "19": [
    "geste-18.html#fhl",
    "Transfert du long fléchisseur de l’hallux",
    "Flexor hallucis longus transfer"
  ],
  "21": [
    "geste-21.html",
    "Hallux valgus · ostéotomies en chevron et d’Akin",
    "Hallux valgus correction"
  ],
  "22": [
    "geste-22.html",
    "Griffe fixée des rayons latéraux",
    "Fixed lesser toe deformity"
  ],
  "23": [
    "geste-23.html",
    "Griffe souple des rayons latéraux",
    "Flexible lesser toe deformity"
  ],
  "24": [
    "geste-24.html",
    "Névrome de Morton du troisième espace",
    "Morton’s neuroma"
  ],
  "25": [
    "geste-25.html",
    "Arthrodèse de Lisfranc",
    "Lisfranc fusion"
  ],
  "26": [
    "geste-26.html",
    "Métatarsalgies · ostéotomie rétrocapitale percutanée",
    "Percutaneous metatarsal osteotomy"
  ],
  "27": [
    "geste-27.html",
    "Fracture bimalléolaire de cheville",
    "Bimalleolar fracture"
  ],
  "28": [
    "geste-28.html",
    "Vissage en triangulation d’une fracture du col fémoral",
    "Femoral neck fracture"
  ],
  "29": [
    "geste-29.html",
    "Ostéosynthèse percutanée d’une fracture du massif trochantérien (clou Gamma)",
    "Trochanteric fracture"
  ],
  "30": [
    "geste-30.html",
    "Ostéosynthèse percutanée d’une fracture de la diaphyse fémorale (clou verrouillé)",
    "Femoral shaft fracture"
  ],
  "31": [
    "geste-31.html",
    "Ostéosynthèse percutanée d’une fracture de la diaphyse tibiale (clou verrouillé)",
    "Tibial shaft fracture"
  ],
  "32": [
    "geste-32.html",
    "Ostéosynthèse d’une fracture du plateau tibial",
    "Tibial plateau fracture"
  ],
  "33": [
    "geste-33.html",
    "Réinsertion du ligament collatéral fibulaire",
    "Fibular collateral ligament repair"
  ],
  "34": [
    "geste-34.html",
    "Suture du tendon d’Achille",
    "Achilles tendon repair"
  ],
  "35": [
    "geste-35.html",
    "Réinsertion du tendon rotulien",
    "Patellar tendon repair"
  ],
  "36": [
    "geste-36.html",
    "Réinsertion du tendon quadricipital",
    "Quadriceps tendon repair"
  ],
  "37": [
    "geste-37.html",
    "Réduction d’une luxation postérieure de hanche",
    "Posterior hip dislocation"
  ],
  "38": [
    "geste-38.html",
    "Réduction et stabilisation d’une luxation du genou",
    "Knee dislocation"
  ],
  "39": [
    "geste-39.html",
    "Luxation postérieure de prothèse totale de hanche",
    "Hip replacement dislocation"
  ],
  "40": [
    "geste-40.html",
    "Luxation de prothèse totale du genou",
    "Knee replacement dislocation"
  ],
  "41": [
    "geste-41.html",
    "Arthrodèse de cheville par vissage en compression",
    "Ankle fusion"
  ],
  "42": [
    "geste-42.html",
    "Neurolyse du nerf fibulaire commun",
    "Common fibular nerve release"
  ],
  "43": [
    "geste-43.html",
    "Neurolyse de la branche infrapatellaire du nerf saphène",
    "Infrapatellar branch of the saphenous nerve release"
  ]
};
 function el(tag,cls,text){
   const node=document.createElement(tag);node.className=cls;
   if(text)node.textContent=text;
   return node;
 }
 function show(trigger,title,url){
   const dialog=el('dialog','g-window'),bar=el('div','g-top');
   const close=el('button','g-close',en?'Close ×':'Fermer ×');
   close.type='button';close.onclick=()=>dialog.close();
   dialog.setAttribute('aria-label',title);
   bar.append(el('span','g-title',title),close);
   const frame=el('iframe','g-frame');
   frame.title=title;frame.lang=en?'en':'fr';frame.allowFullscreen=true;
   if(trigger.dataset.geste!=='1'){
     const usePoster=()=>{
       const doc=frame.contentDocument;
       const sync=()=>{
         const img=doc?.querySelector('#model img');
         const src='/assets/gestes/apercus/'+trigger.dataset.geste+'.webp';
         if(img&&img.getAttribute('src')!==src){img.src=src;img.alt=title}
       };
       if(doc?.getElementById('model')){
         const watcher=new MutationObserver(sync);
         watcher.observe(doc.getElementById('model'),{childList:true});
         dialog.addEventListener('close',()=>watcher.disconnect(),{once:true});
         sync();
       }
     };
     frame.addEventListener('load',usePoster,{once:true});
   }
   frame.src='/assets/gestes/'+(en?'en/':'')+url;
   dialog.append(bar,frame);document.body.append(dialog);
   dialog.onclose=()=>{dialog.remove();trigger.focus({preventScroll:true})};
   dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
   dialog.showModal();
 }
 customElements.define('geste-3d',class extends HTMLElement{
   connectedCallback(){
     if(this.childElementCount)return;
     const options=el('div','g-options');
     for(const id of this.getAttribute('scenes').split(',')){
       const [url,fr,english]=catalog[id],title=en?english:fr;
       const button=el('button','g-open',this.closest('.acte-detail')?(en?'Watch the procedure in 3D':'Voir le geste en 3D'):this.closest('.hip-media')?(en?'Watch hip replacement in 3D':'Voir la pose en 3D'):title);
       button.type='button';button.dataset.geste=id;
       if(this.hasAttribute('data-label'))button.textContent=this.dataset.label;
       button.setAttribute('aria-haspopup','dialog');
       button.onclick=()=>show(button,title,url);options.append(button);
     }
     this.append(el('div','g-heading',en?'Explore the procedure in 3D':'Comprendre le geste en 3D'),options);
   }
 });
})();

{
 const hipCards=document.querySelectorAll('.fiche .hip-item');
 if(hipCards.length && window.IntersectionObserver){
  const reveal=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){e.target.classList.add('hip-shown');reveal.unobserve(e.target)}
  },{threshold:.18});
  hipCards.forEach(card=>reveal.observe(card));
 }
}
