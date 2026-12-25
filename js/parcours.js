(()=>{
 const root=document.querySelector('.care-guide');
 if(!root)return;
 const nav=root.querySelector('.guide-nav'),head=document.querySelector('#site-navigation .nav');
 const links=[...nav.querySelectorAll('a')],targets=links.map(a=>document.getElementById(a.hash.slice(1)));
 function resize(){
  root.style.setProperty('--bar',Math.ceil(head?.getBoundingClientRect().height||92)+'px');
 }
 if(head)new ResizeObserver(resize).observe(head);
 resize();
 let frame=0;
 function setActive(){
  frame=0;
  let index=0,threshold=nav.getBoundingClientRect().bottom+45;
  targets.forEach((s,i)=>{if(s.getBoundingClientRect().top<=threshold)index=i});
  links.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(setActive)}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);addEventListener('pageshow',schedule);
 // Native fragment jumps may precede the layout of the 3D viewer.
 function alignTarget(){
  const target=document.querySelector(':target');
  if(!target||!root.contains(target))return;
  const top=target.getBoundingClientRect().top;
  const offset=parseFloat(getComputedStyle(root).getPropertyValue('--bar'))+nav.offsetHeight;
  if(top>=0 && top<offset) window.scrollBy({top:top-offset-16,behavior:'instant'});
 }
 addEventListener('hashchange',()=>requestAnimationFrame(alignTarget));
 addEventListener('load',()=>requestAnimationFrame(alignTarget),{once:true});
 setActive();
 const tracker=root.querySelector('.care-progress');
 if(tracker){
  const tasks=[...root.querySelectorAll('.task input[type="checkbox"]')];
  const meter=tracker.querySelector('progress'),summary=tracker.querySelector('output');
  function updateProgress(){
   const done=tasks.filter(task=>task.checked).length;
   meter.max=tasks.length;
   meter.value=done;
   summary.textContent=done===tasks.length?'Tous les points sont cochés':done+(done>1?' points cochés sur ':' point coché sur ')+tasks.length;
  }
  tasks.forEach(task=>task.addEventListener('change',updateProgress));
  addEventListener('pageshow',updateProgress);
  updateProgress();
  tracker.hidden=false;
 }
 const printButton=root.querySelector('.print-care');
 if(!printButton)return;
 printButton.hidden=false;printButton.onclick=()=>window.print();
})();
