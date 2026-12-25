(()=>{
 const observed=new WeakSet();
 const reveal=entries=>{
   let count=0;
   for(const e of entries)if(e.isIntersecting){
     const x=e.target;
     x.style.setProperty('--arrival',Math.min(count++,3)*75+'ms');
     x.classList.add('hip-shown');
     observer.unobserve(x);
   }
 };
 const observer='IntersectionObserver' in window?new IntersectionObserver(reveal,{threshold:.08}):null;
 function prepare(root){
   root.querySelectorAll('.steps li,.hip-item,.fiche .viewpoint,.fiche>section:not(.hip-facts,#etapes,#urgence,#animation-3d),.fiche>.article-consult').forEach(el=>{
     if(observed.has(el))return;
     observed.add(el);
     if(observer)observer.observe(el);else el.classList.add('hip-shown');
   });
 }
 prepare(document);
 const app=document.querySelector('#app');
 if(app)new MutationObserver(events=>{
   for(const e of events)for(const node of e.addedNodes)
     if(node.nodeType===1&&node.querySelector('.hip-item'))prepare(node);
 }).observe(app,{childList:true,subtree:true});
})();
