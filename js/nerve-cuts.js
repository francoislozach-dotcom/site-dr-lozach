// Explanatory sections, not patient measurements. See the references in each caption.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const save=navigator.connection?.saveData;
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 const bell=x=>Math.exp(-x*x);
 const round=n=>Math.round(n*10)/10;
 document.querySelectorAll('[data-cut]').forEach(draw);
 function draw(host){
  const key=host.dataset.cut, svg=host.querySelector('svg');
  const label=host.querySelector('[data-phase]');
  const id='nc-'+key+'-';
  function el(tag,props,parent=svg){
   const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [k,v] of Object.entries(props))n.setAttribute(k,v);
   parent.append(n);return n;
  }
  const defs=el('defs',{}), art=el('g',{});
  const url=name=>'url(#'+id+name+')';
  const group=(parent=art)=>el('g',{},parent);
  const path=(d,fill,stroke='none',w=1,parent=art)=>el('path',{d,fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},parent);
  const oval=(x,y,a,b,fill,stroke,w=1,parent=art)=>el('ellipse',{cx:x,cy:y,rx:a,ry:b,fill,stroke,'stroke-width':w},parent);
  const set=(n,d)=>n.setAttribute('d',d);
  function gradient(name,colors,radial=false){
   const g=el(radial?'radialGradient':'linearGradient',{id:id+name,...(radial?{}:{x1:0,x2:0,y1:0,y2:1})},defs);
   colors.forEach((v,i)=>el('stop',{offset:i/(colors.length-1),'stop-color':v},g));
  }
  gradient('bone',['#c7e4f2','#7997ae','#364e68','#112038']);
  gradient('muscle',['#4c2639','#b15b5e','#853a47','#54233b','#271934']);
  gradient('fascia',['#54849b','#d5f8ff','#7ebbda','#375777']);
  gradient('scar',['#bf8e77','#d7aea0','#846272']);
  gradient('skin',['#ffc6aa','#b97b6f','#483044']);
  gradient('nerve',['#824109','#ffb524','#fff1a7','#e18c0f','#71390a']);
  gradient('bundle',['#fff5b9','#ffd15c','#b26517','#622b0c'],true);
  gradient('heat',['#ff5b24d4','#ff531445','#ff571000'],true);
  gradient('light',['#fffef9','#fff9b795','#ffd70000'],true);
  gradient('fat',['#946a418c','#48374d77','#1b263455'],true);
  // Deterministic trabeculae and pennate fibre bundles, batched into paths.
  let seed=8147;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function tissue(d,type,angle=0,parent=art){
   const g=group(parent),bone=type==='bone',clip='t'+defs.children.length;
   path(d,url(type),bone?'#d7f0ff':'#deb4af66',bone?6:2,g);
   path(d,'white','none',1,el('clipPath',{id:id+clip},defs));
   const a=el('g',{'clip-path':url(clip)},g);
   if(bone){
    path(d,'none','#4d6c8655',21,a);path(d,'none','#b8dfedaa',10,a);
    let s='';
    for(let i=0;i<460;i++){
     const x=Math.floor(900*rand()),y=Math.floor(480*rand());
     s+='M'+x+' '+y+'l10 -12 8 7 11 -3m-11 3l-5 15';
    }
    path(s,'none','#cde7ee33',1.8,a);
    path(s,'none','#13294138',1,a).setAttribute('transform','translate(5 4) rotate(6 450 240)');
   }else{
    a.setAttribute('opacity','.78');
    const f=el('g',{transform:'rotate('+angle+' 450 240)'},a);
    for(const [width,color] of [[6,'#32132644'],[2,'#f3a39155'],[1,'#ffded880']]){
     let s='';
     for(let i=-410;i<900;i+=width===6?17:8){
      const y=Math.round(i+rand()*5);
      s+='M-90 '+y+'q260 -68 540 -10t560 -23';
     }
     path(s,'none',color,width,f);
    }
   }
   return g;
  }
  const bone=(d,parent)=>tissue(d,'bone',0,parent);
  const muscle=(d,angle,parent)=>tissue(d,'muscle',angle,parent);
  function cord(d,w,tint='#94c3da',parent=art){
   const g=group(parent);
   for(const [r,c] of [[1.14,'#071522a6'],[1,tint],[.73,'#193d593e'],[.47,'#ffffff50'],[.22,'#22436459'],[.09,'#f3ffff88']])path(d,'none',c,w*r,g);
   return d=>Array.from(g.children).forEach(n=>set(n,d));
  }
  function tendon(x,y,w,h,ang){
   const g=group();g.setAttribute('transform','translate('+x+' '+y+') rotate('+ang+')');
   oval(0,0,w+5,h+5,'#132738','#63899b',2,g);
   oval(0,0,w,h,url('fascia'),'#d7f3ff',2,g);
   for(let i=-2;i<=2;i++)path('M'+(-w*.74)+' '+(i*h*.29)+'q'+w*.7+' -6 '+w*1.48+' 0','none','#f8ffff92',1.6,g);
  }
  function vessel(x,y,r,vein=false){
   oval(x,y,r,vein?r*.74:r,vein?'#173d78':'#772038',vein?'#5cafe3':'#ec747e',5);
   oval(x-r*.2,y-r*.28,r*.48,r*.18,'#ffedf233','none');
  }
  function bundle(x,y,w,h,bulb=false){
   const g=group();
   oval(0,0,w+4,h+4,'#542c15','#edad4c',3,g);
   oval(0,0,w,h,bulb?'#885135':url('bundle'),'#ffe491',2,g);
   for(let j=0;j<14;j++){
    const a=2.4*j,r=.76*Math.sqrt(j/14);
    oval(Math.cos(a)*w*r,Math.sin(a)*h*r,w*(.12+rand()*.067),h*.155,url('bundle'),'#75380c',1.3,g);
   }
   const heat=oval(0,0,w*1.8,h*1.8,url('heat'),'none',0,g);
   return (dx,dy,sx,sy,l)=>{
    g.setAttribute('transform','translate('+(x+dx)+' '+(y+dy)+') scale('+sx+' '+sy+')');
    heat.setAttribute('opacity',l*.52);
   };
  }
  // Transverse views. The roof remains outside all tunnel contents.
  function transverse(){
   if(key==='morton'){
    const a=bone('M-25 56L222 43C392 21 436 222 324 272Q155 362 -25 255Z');
    const b=bone('M920 75L677 52C524 30 462 218 586 280Q747 339 920 244Z');
    const tie=cord('',24);
    path('M0 315Q450 366 900 307V460H0Z',url('fat'));
    cord('M0 409Q450 469 900 407',24,'#c28778');
    const n=bundle(450,283,66,59,true);
    return l=>{
     a.setAttribute('transform','translate('+(54*l)+' 0)');
     b.setAttribute('transform','translate('+(-54*l)+' 0)');
     tie('M'+(292+54*l)+' 193Q450 '+(213+28*l)+' '+(614-54*l)+' 193');
     n(0,55*l,1-.045*l,1+.03*l,0);
    };
   }
   if(key==='canal'){
    muscle('M0 86Q183 44 322 145Q413 230 502 486H0Z',-17);
    muscle('M900 78Q761 84 636 144Q528 213 438 485H900Z',22);
    const top=muscle('M119 70Q401 -17 804 68Q657 165 447 124Q215 143 119 70Z',3);
    vessel(460,265,36);vessel(517,299,31,true);
    const cover=cord('',19),n=bundle(448,187,33,23);
    return l=>{
     top.setAttribute('transform','translate(0 '+l*14+')');
     cover('M278 129Q409 '+(160+70*l)+' 665 130');
     n(0,14*l,1+.21*l,1-.41*l,l);
    };
   }
   if(key==='ankle'){
    // Anterior (medial malleolus) on the left, posterior (calcaneus) on the right.
    bone('M0 124Q141 48 215 136Q224 286 378 357L182 489H0Z');
    bone('M370 480Q506 333 622 292Q718 220 775 167Q875 130 918 206V490Z');
    tendon(275,217,37,48,-20);tendon(357,260,32,38,-24);
    vessel(403,202,18,true);vessel(449,216,25);vessel(453,262,17,true);
    tendon(606,246,52,43,-35);
    const roof=cord('',24),n=bundle(526,175,35,26);
    return l=>{
     roof('M175 114Q339 74 524 '+(112+44*l)+'Q641 131 789 172');
     n(0,11*l,1+.17*l,1-.44*l,l);
    };
   }
   // Anterior tarsal tunnel. Medial on the left. One arterial variant.
   bone('M0 390Q153 241 463 248Q710 241 910 385V490H0Z');
   tendon(153,182,53,39,-17);tendon(322,163,40,40,-8);
   tendon(590,166,35,34,15);tendon(677,191,36,32,15);tendon(761,217,33,28,25);
   vessel(416,212,21);vessel(385,221,11,true);
   const roof=cord('',22),n=bundle(484,213,30,22);
   return l=>{
    roof('M54 158Q247 25 387 93C441 110 442 '+(117+84*l)+' 484 '+(117+84*l)+'S538 109 555 99Q700 72 860 224');
    n(0,10*l,1+.2*l,1-.44*l,l);
   };
  }
  // Longitudinal sections, local x increases distally. Lower contour follows
  // the deep bed. Change in thickness and tethering are independent.
  function longitudinal(){
   const [r,width,loss,depth]={
    sciatic:[29,83,.29,5],groin:[17,60,.38,3],scar:[13,94,.065,-43],
    spe:[23,75,.39,0],soleus:[25,85,.34,4],sural:[14,94,.34,18],
    baxter:[14,72,.36,4],plantar:[17,68,.33,1]
   }[key];
   const floor=x=>({
    sciatic:275+.099*x-35*bell(x/213),
    groin:280-.108*x-31*bell((x+87)/191),
    scar:241-.07*x+18*bell(x/145),
    spe:325-.085*x-82*bell((x+18)/177),
    soleus:280+.08*x+18*Math.tanh(x/150),
    sural:221+.067*x-29*bell(x/195),
    baxter:291+.135*x+35*Math.tanh(x/122),
    plantar:318+.038*x-61*bell(x/160)
   })[key];
   function line(start,end,f,num=88){
    let d='';
    for(let i=0;i<=num;i++){
     const x=start+(end-start)*i/num;
     d+=(i?'L':'M')+round(450+x)+' '+round(f(x));
    }
    return d;
   }
   const bed=(dy=0)=>line(-460,460,x=>floor(x)+dy)+'V490H-10Z';
   let scar,skin,shoe,top;
   switch(key){
    case 'sciatic':
     muscle('M0 42Q365 -5 900 51L900 110Q374 78 0 128Z',-4);
     muscle('M0 117Q151 66 385 131L504 145Q375 168 265 160L0 206Z',18);
     muscle(bed(4),-19);
     break;
    case 'groin':
     muscle(bed(4),16);
     muscle('M490 377Q672 221 977 240L960 388Q710 327 490 377Z',-13);
     break;
    case 'scar':
     bone('M446 368Q538 260 667 301L913 340V500H440Z');
     cord('M40 383Q384 282 600 299',29,'#c7cbd6');
     skin=path('',url('skin'));
     scar=Array.from({length:11},(_,i)=>path('','none',i%3?'#b47a6c':'#f3c7ac',i%3?10:4));
     break;
    case 'spe':
     bone(bed(5));
     muscle('M401 81Q550 14 931 83V317Q715 234 538 166Z',13);
     break;
    case 'soleus':
     muscle(bed(6),-24);
     muscle('M356 86Q532 18 925 88V282Q723 237 543 178Z',26);
     break;
    case 'sural':
     bone('M175 443Q206 305 371 301Q578 263 676 453Z');
     cord('M-3 337Q339 221 911 332',27,'#bfc9ce');
     cord('M-3 372Q339 259 911 367',23,'#bfc9ce');
     skin=path('',url('skin'));
     shoe=cord('',46,'#597b98');
     break;
    case 'baxter':
     muscle(bed(5),-19);
     break;
    case 'plantar':
     bone(bed(4));
     break;
   }
   const trunk=path('',url('nerve'),'#fcc554',2);
   const fibres=Array.from({length:11},(_,j)=>path('','none',['#9a4907','#ffd341','#fff09b','#ef9610'][j%4],r*.115));
   const hot=oval(450,225,width*1.35,66,url('heat'),'none');
   const pulse=oval(0,0,85,54,url('light'),'none');
   const streaks=Array.from({length:7},()=>path('','none','#ffffed',3));
   if(key==='groin')bone('M-10 56Q168 34 215 107Q237 138 185 155L-6 191Z');
   if(['plantar','baxter'].includes(key)){
    top=path('',url('muscle'),'#c4878a',1.8);
    const clip=el('clipPath',{id:id+'abductor'},defs);
    top.edge=path('','white','none',1,clip);
    const texture=el('g',{'clip-path':url('abductor')},art);
    let pennation='';
    for(let i=0;i<48;i++)pennation+='M100 '+(i*6-65)+'q240 -49 700 120';
    path(pennation,'none','#fec7b74d',1.6,texture);
   }
   const span={sciatic:135,groin:250,spe:183,soleus:190,baxter:305,plantar:284}[key];
   if(key==='soleus')muscle('M0 37Q224 28 297 128L249 167Q197 135 0 202Z',-17);

   const roof=span?cord('',key==='sciatic'?14:key==='groin'?26:19):null;
   function y(x,l,k=0){
    const b=l*bell(x/width),radius=r*(1-loss*b);
    return floor(x)+depth*b-(1-k)*radius;
   }
   return (l,x,blocked)=>{
    if(prev!==l){
     set(trunk,line(-460,460,u=>y(u,l,-1))+line(460,-460,u=>y(u,l,1)).replace('M','L')+'Z');
     fibres.forEach((f,j)=>set(f,line(-460,460,u=>y(u,l,(j-5)*.165+.025*Math.sin(u/30+j)))));
     hot.setAttribute('cy',y(0,l));hot.setAttribute('opacity',l*(key==='scar'?.5:.84));
     if(roof){
      const offset=key==='groin'?13:key==='sciatic'?7:9.5;
      const border=u=>{
       const v=u/span;
       const lift={sciatic:101*v*v-14*v,groin:84*v*v-34*v,spe:57*v*v+44*v,
        soleus:97*v*v+9*v,baxter:57*v*v-15*v,plantar:66*v*v+7*v}[key];
       const clearance=8*(1-l)*(1-v*v)+Math.max(0,lift);
       return y(u,l,-1)-offset-clearance;
      };
      roof(line(-span,span,border));
      if(top){
       const end=span+6;
       // The deep fascia follows the underside of abductor hallucis.
       const contour=line(-end,end,u=>border(u)-7);
       set(top,contour+'Q750 53 572 41Q267 1 '+(450-end)+' '+round(border(-end)-7)+'Z');
       set(top.edge,top.getAttribute('d'));
      }
     }

     if(scar){
      const a=373-37*l,b=y(0,l,-1);
      set(skin,'M0 82Q260 58 '+a+' 87T900 99V128Q615 146 '+a+' 117T0 114Z');
      scar.forEach((f,i)=>set(f,'M'+(a+i*5-19)+' 108 Q'+(407+i*3-28*l)+' '+(b-55)+' '+(423+i*5)+' '+y(i*5-27,l,-.95)));
     }
     if(shoe){
      const rim=u=>y(u,l,-1)-33-40*(1-l)-35*(1-bell(u/120));
      set(skin,line(-460,460,rim)+line(460,-460,u=>rim(u)+32).replace('M','L')+'Z');
      shoe(line(-183,181,u=>rim(u)-24-21*(u/180)**2));
     }
    }
    const fade=smooth((x+530)/122)*smooth((502-x)/103);
    pulse.setAttribute('cx',450+x);pulse.setAttribute('cy',y(x,l));
    pulse.setAttribute('opacity',fade*(blocked?.22+.78*smooth((x+24)/65):1));
    streaks.forEach((p,j)=>{
     const pos=x+(j%4)*4;
     set(p,line(pos-25,pos+25,u=>y(u,l,(j-3)*.255),8));
     p.setAttribute('opacity',fade*(!blocked||j===1||j===5?1:smooth((x+32)/65)));
    });
   };
  }
  const axial=['ankle','deep','canal','morton'].includes(key);
  const scene=axial?transverse():longitudinal();
  let prev=-1;
  function paint(t){
   const l=smooth((t-2.85)/1.35)*(1-smooth((t-8.55)/1.4)),blocked=l>.47;
   const dt=t-4.1;
   const x=t<3.2?540-(t-.23)*422:key==='scar'?540-(t-4.9)*422:dt<1.12?540-dt*410:dt<3.25?81-(dt-1.12)*76:-81-(dt-3.25)*410;
   if(l!==prev){
    label.textContent=blocked?label.dataset.phase:label.dataset.free;
    label.classList.toggle('pinched',blocked);
    art.setAttribute('transform','translate(450 240) scale('+(1+l*.07)+') translate(-450 -240)');
   }
   if(!axial||prev!==l)scene(l,x,blocked&&key!=='scar');
   prev=l;
  }
  let start=0,raf=0,on=false,last=0;
  function step(now){
   if(now-last>32){paint(((now-start)%10000)/1000);last=now}
   raf=requestAnimationFrame(step);
  }
  function sync(){
   cancelAnimationFrame(raf);
   if(reduced.matches||save){paint(6.45);return}
   if(on&&!document.hidden){start=performance.now();raf=requestAnimationFrame(step)}
  }
  svg.removeAttribute('hidden');paint(6.45);
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{on=e.isIntersecting;sync()}).observe(host);
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
 }
})();
