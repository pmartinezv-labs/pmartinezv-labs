function bookFor(label){
 const names=['c230dd2f6f9383','56a9206a187252','073f5f0e7610c4','aae1158fba80ef'];
 const i=/Ortografía/.test(label)?0:/Gramática|Reflexión/.test(label)?1:/Comunicaci|escritura/.test(label)?2:/Lectura|Mitos|Sesión/.test(label)?3:-1;
 return i<0?'historia-de-papel.webp':'mitos-img/'+names[i]+'.svg';
}
document.querySelectorAll('.course-menu').forEach(menu => {
  const trigger = menu.firstElementChild;
  function position() {
    menu.style.setProperty('--indice-x',trigger.getBoundingClientRect().left+'px');
    menu.style.setProperty('--course-menu-top', Math.min(trigger.getBoundingClientRect().bottom + 8, window.innerHeight * .42) + 'px');
  }
  trigger.addEventListener('click', position);
  const wide = matchMedia('(min-width:851px)');
  let opening, closing, keyboard = false;
  function cancelOpen(){ clearTimeout(opening); }
  function cancelClose(){ clearTimeout(closing); }
  menu.addEventListener('pointerover', e => {
    if(e.pointerType !== 'mouse' || !wide.matches) return;
    cancelClose();
    const label = e.target.closest('summary');
    if(!label || label.contains(e.relatedTarget)) return;
    cancelOpen();
    const branch = label.parentElement;
    if(branch.open || e.buttons) return;
    opening = setTimeout(() => {
      if(!wide.matches || !label.matches(':hover') || (branch !== menu && !menu.open)) return;
      if(keyboard && menu.contains(document.activeElement)) return;
      if(branch === menu) position();
      branch.open = true;
    }, branch === menu ? 130 : (branch.parentElement.closest('details').querySelector('details[open]') ? 275 : 145));
  });
  menu.addEventListener('pointerout', e => {
    const label = e.target.closest('summary');
    if(label && !label.contains(e.relatedTarget)) cancelOpen();
  });
  menu.addEventListener('pointerleave', e => {
    if(e.pointerType !== 'mouse' || !wide.matches) return;
    cancelOpen();
    cancelClose();
    closing = setTimeout(() => {
      if(!menu.matches(':hover') && !(keyboard && menu.contains(document.activeElement))) menu.open=false;
    }, 420);
  });
  menu.addEventListener('pointerdown', () => { keyboard=false; cancelOpen(); cancelClose(); });
  menu.addEventListener('keydown', () => { keyboard=true; cancelOpen(); cancelClose(); }, true);
  menu.addEventListener('focusin', e => { keyboard=e.target.matches(':focus-visible'); });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape' && !menu.contains(e.target)){cancelOpen();menu.open=false;}
  });
  document.addEventListener('pointerdown', cancelOpen);
  menu.addEventListener('toggle', () => {if(!menu.open) keyboard=false;});
  window.addEventListener('resize', position);
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    event.preventDefault();
    menu.open = false;
    trigger.focus();
  });
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.pathname === location.pathname) trigger.focus({preventScroll:true});
    menu.open = false;
  });
});

const cabeceraPaneles = '.cabecera-comun .course-menu[open], .cabecera-comun .reading-tools > details[open]';
function recogerPanelesFuera(event) {
  document.querySelectorAll(cabeceraPaneles).forEach(panel => {
    if (!panel.contains(event.target)) panel.open = false;
  });
}
document.addEventListener('pointerdown', recogerPanelesFuera);
document.addEventListener('focusin', recogerPanelesFuera);

(()=>{
 const topics={"1-eso.html#temas-1":["Mayúsculas","Acentuación","Tilde diacrítica"],"1-eso.html#temas-2":["El sustantivo","Los determinantes","Los pronombres","El grupo nominal","El adjetivo","El verbo","El adverbio","La preposición","La conjunción","La interjección"],"1-eso.html#temas-3":["La comunicación","La noticia","El relato","Mi autobiografía"],"1-eso.html#temas-4":["Comprensión lectora"],"2-eso.html#temas-1":["Clases de palabras","Grupos sintácticos","Sujeto y predicado"],"2-eso.html#temas-2":["Narración y descripción","El diálogo","Redacciones de autoconocimiento"],"2-eso.html#temas-3":["El conde Lucanor"],"2-eso.html#temas-5":["El cuento y la moraleja"],"3-eso.html#temas-1":["Contexto de la Edad Media","Lírica popular: jarchas, cantigas y villancicos","Mester de juglaría y Cantar de mio Cid","Mester de clerecía: Berceo y el Arcipreste de Hita","Don Juan Manuel y El conde Lucanor","Jorge Manrique y las Coplas","La Celestina"],"3-eso.html#temas-2":["El texto explicativo","Planificación, redacción y revisión"],"3-eso.html#temas-3":["Relatos fantásticos y de terror","Rebeldes"],"4-eso.html#temas-1":["La oración simple","La oración compuesta","Léxico y formación de palabras"],"4-eso.html#temas-2":["El texto argumentativo","Cohesión y conectores","Comentario de texto"],"4-eso.html#temas-3":["Romanticismo y Realismo","Modernismo y Generación del 98","Generación del 27","Literatura contemporánea"]};
 const link=(url,title)=>'<a href="'+url+'">'+title+'</a>';
 const myths=link('mitos-griegos.html','Mitos griegos');
 document.querySelectorAll('.course-menu').forEach(menu=>{
  const panel=menu.querySelector('.course-menu-panel');
  const close=document.createElement('button');
  close.type='button';close.className='cerrar-indice';close.textContent='×';close.setAttribute('aria-label','Cerrar índice');
  close.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();menu.open=false;menu.firstElementChild.focus({preventScroll:true})},true);
  const shortcuts=document.createElement('nav');
  shortcuts.className='accesos-indice';shortcuts.setAttribute('aria-label','Accesos generales');
  const icons=['M3 11 12 3 21 11 M5 10V21H10V14H14V21H19V10','M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z'];
  panel.querySelectorAll(':scope > a').forEach((a,i)=>{
   a.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'+(i?'Todos los cursos':'Inicio');
   shortcuts.append(a);
  });
  panel.prepend(close,shortcuts);
  const title=document.createElement('strong');title.className='guia-indice';title.textContent='Cursos';close.after(title);
  function split(d,url){
    const summary=d.firstElementChild,name=summary.textContent;
    summary.innerHTML=link(url,name);
    summary.setAttribute('aria-label','Desplegar '+name);
    summary.firstElementChild.title='Ir a '+name;
  }
  menu.querySelectorAll('.course-menu-group').forEach(group=>{
   const ul=group.querySelector('ul');
   ul.querySelector('.course-menu-sub')?.remove();
   const course=ul.querySelector('a').getAttribute('href').split('#')[0];
   if(course==='1-eso.html')ul.innerHTML='<li><a href="1-eso.html#temas-1">Ortografía</a></li><li><a href="1-eso.html#temas-2">Gramática</a></li><li><a href="1-eso.html#temas-3">Comunicación y escritura</a></li><li><a href="1-eso.html#temas-5">Literatura</a></li><li><a href="1-eso.html#temas-4">Lectura</a></li>';
   if(course==='2-eso.html')ul.innerHTML='<li><a href="2-eso.html#temas-4">Ortografía</a></li><li><a href="2-eso.html#temas-1">Gramática</a></li><li><a href="2-eso.html#temas-2">Comunicación y escritura</a></li><li><a href="2-eso.html#temas-5">Literatura</a></li><li><a href="2-eso.html#temas-3">Lectura</a></li>';
   if(course==='3-eso.html')ul.innerHTML='<li><a href="3-eso.html#temas-5">Ortografía</a></li><li><a href="3-eso.html#temas-4">Gramática</a></li><li><a href="3-eso.html#temas-2">Comunicación y escritura</a></li><li><a href="3-eso.html#temas-1">Literatura</a></li><li><a href="3-eso.html#temas-3">Lectura</a></li>';
   if(course==='4-eso.html')ul.innerHTML='<li><a href="4-eso.html#temas-4">Ortografía</a></li><li><a href="4-eso.html#temas-1">Gramática</a></li><li><a href="4-eso.html#temas-2">Comunicación y escritura</a></li><li><a href="4-eso.html#temas-3">Literatura</a></li><li><a href="4-eso.html#temas-5">Lectura</a></li>';
   split(group,course);
   for(const li of ul.children){
    const a=li.querySelector('a'), url=a.getAttribute('href'), titles=topics[url]||[];
    const reading=url==='1-eso.html#temas-4';
    if(!reading&&!titles.length){
      a.className='area-directa';
      let reset;
      const collapse=()=>ul.querySelectorAll('.nivel-curso[open]').forEach(d=>d.open=false);
      a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')reset=setTimeout(collapse,150)});
      a.addEventListener('pointerleave',()=>clearTimeout(reset));
      a.addEventListener('focus',collapse);
      continue;
    }
    li.innerHTML='<details class="nivel-curso"><summary>'+a.textContent+'</summary><div class="temas-laterales">'+(reading?myths:
     (titles.length?'<small>Temario</small>':'')+titles.map((title,i)=>link(url==='2-eso.html#temas-3'?'2-eso.html#tema-3-2':url==='2-eso.html#temas-5'?'2-eso.html#tema-3-1':url.replace('#temas-','#tema-')+'-'+(i+1),title)) .join(''))+'</div></details>';
    split(li.firstElementChild,url);
    if(url==='3-eso.html#temas-1'){
      const box=li.querySelector('.temas-laterales');
      box.querySelector('small').textContent='Épocas literarias';
      box.firstElementChild.insertAdjacentHTML('afterend',"<a href=\"3-eso.html#medieval\">Edad Media y Prerrenacimiento</a><a href=\"3-eso.html#renacimiento\">Renacimiento</a><a href=\"3-eso.html#barroco\">El Barroco</a><small>Temario medieval y prerrenacentista</small>");
    }
    if(!reading)continue;
    const art=document.createElement('img');art.className='libro-indice';art.alt='';art.style.animation='none';
    art.src=bookFor(a.textContent);
    const area=li.querySelector('.temas-laterales');
    if(reading){const entry=area.querySelector('a');entry.className='entrada-mitos';entry.prepend(art)}
    else area.prepend(art);
   }
   ul.insertAdjacentHTML('afterbegin','<li class="guia-indice">Áreas · '+group.firstElementChild.textContent+'</li>');
  });
  menu.addEventListener('toggle',e=>{
   const d=e.target;
   if(!d.open){d.querySelectorAll('details[open]').forEach(x=>x.open=false);return}
   if(d===menu)return;
   const box=d.parentElement.closest('details');
   box.querySelectorAll('details[open]').forEach(x=>{if(x!==d&&x.parentElement.closest('details')===box)x.open=false});
   if(matchMedia('(min-width: 851px)').matches){menu.querySelector('.course-menu-panel').scrollTop=0;return}
   requestAnimationFrame(()=>{const panel=menu.querySelector('.course-menu-panel'),r=panel.getBoundingClientRect(),y=d.getBoundingClientRect().top;if(y<r.top||y>r.bottom-140)panel.scrollTop+=y-r.top-6});
  },true);
  menu.addEventListener('keydown',e=>{const d=e.target.closest('details[open]');if(e.key==='Escape'&&d&&d!==menu){e.stopImmediatePropagation();e.preventDefault();d.open=false;d.firstElementChild.focus()}},true);
  menu.addEventListener('click',e=>{
   const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
   if(a.pathname===location.pathname&&a.hash===location.hash&&a.hash){
    if(a.pathname.endsWith('/mitos-griegos.html'))window.dispatchEvent(new Event('hashchange'));
    else reveal();
   }
  });
 });
 document.querySelectorAll('.topic-groups section').forEach(section=>{
  const d=document.createElement('details'),summary=document.createElement('summary');
  d.className='temario-curso';
  summary.append(section.querySelector('img'),section.querySelector('h3'));
  d.append(summary,...section.childNodes);section.append(d);
 });
 function reveal(){
  if(!/^#(?:temas?-\d|mitologia)/.test(location.hash))return;
  const item=document.getElementById(location.hash.slice(1));if(!item)return;
  const card=item.closest('.tomo,.topic-groups section');if(!card)return;
  const d=card.matches('details')?card:card.querySelector('details');
  d.open=true;if(item.id==='mitologia')item.open=true;
  const target=item.matches('li')?item:(item.querySelector('summary')||item);
  requestAnimationFrame(()=>{target.focus({preventScroll:true});target.scrollIntoView({block:'center'})});
 }
 window.addEventListener('hashchange',reveal);reveal();
 document.querySelectorAll('.atajos-primero a').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  const d=document.querySelector(a.hash);
  if(d?.open){e.preventDefault();e.stopPropagation();d.open=false;if(location.hash===a.hash)history.replaceState(null,'',location.pathname+location.search)}
 }));
})();
/* Vista rápida de los temarios. Los apartados abiertos con teclado,
   enlace o pulsación conservan el comportamiento nativo de details. */
document.querySelectorAll('main .tomo, main .temario-curso, main details#mitologia').forEach(card=>{
 const heading=card.firstElementChild;
 let show,hide,preview=false;
 function cancel(){clearTimeout(show);clearTimeout(hide)}
 function leave(){
   cancel();
   hide=setTimeout(()=>{
     if(preview && !card.matches(':hover,:focus-within')){
       card.open=false;
       preview=false;
     }
   },350);
 }
 card.addEventListener('pointerenter',e=>{
   cancel();
   if(e.pointerType!=='mouse'||e.buttons||card.open)return;
   show=setTimeout(()=>{
     if(!card.open&&card.matches(':hover')){
       preview=true;
       card.open=true;
     }
   },180);
 });
 card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')leave()});
 card.addEventListener('focusout',leave);
 card.addEventListener('toggle',()=>{if(!card.open){preview=false;cancel()}});
 heading.addEventListener('click',()=>{cancel();preview=false});
 card.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&card.open){
     e.stopPropagation();cancel();card.open=false;heading.focus({preventScroll:true});
   }
 });
});

document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.reading-panel').forEach(box=>{
  const sample=document.createElement('div');
  sample.className='muestra-lectura';
  sample.innerHTML='<strong>Tu forma de leer</strong><p>El hilo rojo atraviesa las páginas de un libro.</p>';
  box.prepend(sample);
  const update=()=>{
   const value=k=>box.querySelector('[data-pref="'+k+'"]')?.value;
   const style=sample.lastElementChild.style;
   style.fontFamily=value('font')==='sencilla'?'Arial,sans-serif':'Lora,Georgia,serif';
   style.lineHeight=({normal:1.45,amplio:1.8,extra:2.1})[value('spacing')]||1.45;
   style.fontSize=(Number(value('size'))||100)*.16+'px';
  };
  box.addEventListener('change',update);box.parentElement.addEventListener('toggle',update);update();
 });
});
/* Orientación antes de abrir cada bloque. */
(()=>{
 const css=document.createElement('style');
 css.textContent=`
 main summary .estado-tema{display:block;text-align:center;padding:.5rem .15rem .25rem;font:500 .9rem/1.4 var(--home-sans,system-ui);letter-spacing:normal;color:var(--ink);text-transform:none}
 main summary .estado-tema.disponible{font-weight:700;color:var(--tinta,var(--red))}
 main summary .estado-tema.pendiente{font-style:italic;color:var(--muted,var(--ink))}
 main .tomo li .acceso-mitos{display:flex;align-items:center;justify-content:space-between;gap:.45rem;min-height:44px;color:var(--tinta,var(--red))}
 main .tomo li .acceso-mitos::after{content:"→"}
 .reading-panel .movimiento-web{display:flex;align-items:center;gap:.6rem;min-height:44px;cursor:pointer}
 .reading-panel .movimiento-web input{width:1.15rem;height:1.15rem;flex:none;accent-color:var(--red)}
 html[data-quiet] *,html[data-quiet] *::before,html[data-quiet] *::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}
 html[data-quiet] .replay{display:none!important}
 @media(max-width:650px){body header.site-header.cabecera-comun .cabecera-fila .cabecera-lectura:not([hidden]){flex-wrap:wrap;white-space:normal}
 header.site-header.cabecera-comun .cabecera-fila .cabecera-enlaces{flex-wrap:wrap}
 body .cabecera-comun .cabecera-fila .cabecera-lectura .reading-panel{position:fixed!important;inset:10vh 3vw auto!important;width:94vw!important;max-height:76vh!important;overflow:auto}}
 @media(max-height:520px){body header.site-header.cabecera-comun{position:relative}}
 `;
 document.head.append(css);
 for(const card of document.querySelectorAll('main .tomo,main .temario-curso')){
  const entry=card.querySelector('a[href="mitos-griegos.html"]');
  const label=document.createElement('span');
  label.className='estado-tema';
  if(entry){
   label.textContent='Disponible · Mitos griegos';
   label.classList.add('disponible');
   const group=entry.closest('details#mitologia');
   if(group){
    const row=group.parentElement;
    group.removeAttribute('id');row.id='mitologia';row.tabIndex=-1;
    entry.classList.add('acceso-mitos');group.replaceWith(entry);
   }
  }else if(card.textContent.includes('Materiales pendientes')){
   label.textContent='Próximamente';label.classList.add('pendiente')
  }else{
   const count=card.querySelectorAll('li[id^="tema-"]').length;
   label.textContent=count?'Temario · '+count+(count===1?' tema':' temas'):'Temario';
  }
  card.firstElementChild.append(label);
 }
 function quiet(value){
  document.documentElement.toggleAttribute('data-quiet',value);
  if(value){
   document.documentElement.classList.remove('preparing');
   if(document.querySelector('.replay')&&typeof finishBook==='function')finishBook();
  }
 }
 document.addEventListener('DOMContentLoaded',()=>{
  let paused=false;
  try{paused=localStorage.getItem('mitos-movimiento')==='no'}catch{}
  const motion=document.getElementById('motion');
  const hilo=document.getElementById('tabs')&&typeof toggle==='function'&&typeof o!=='undefined';
  const panel=document.querySelector('[data-reading-tools] .reading-panel');
  if(hilo){
   try{if(localStorage.getItem('mitos-movimiento')!==null){o.still=paused;document.body.classList.toggle('still',paused)}}catch{}
   paused=!!o.still;
   document.addEventListener('click',e=>{
    if(!e.target.closest?.('[data-pref="still"]'))return;
    quiet(!!o.still);
    try{localStorage.setItem('mitos-movimiento',o.still?'no':'si')}catch{}
   });
  }
  quiet(paused);
  if(!panel)return;
  const label=document.createElement('label');
  label.className='movimiento-web';
  const check=document.createElement('input');check.type='checkbox';check.checked=paused;
  label.append(check,'Reducir movimiento');panel.append(label);
  check.addEventListener('change',()=>{
   if(motion&&!motion.disabled)motion.click();
   quiet(check.checked);
   try{localStorage.setItem('mitos-movimiento',check.checked?'no':'si')}catch{}
  });
  motion?.addEventListener('click',()=>{check.checked=!document.body.classList.contains('animar');quiet(check.checked)});
 });
})();

// Mantener los destinos de los temas al abrir la nueva portada de tercero.
document.querySelectorAll('.course-menu a[href^="3-eso.html"]').forEach(a=>(a.search='?v=epocas3'));
