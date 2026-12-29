/* =====================================================================
   POPPING JACKY · lo propio de popping-jacky.html
   (intro en video, contadores de ganancia y galería de reels)
   ===================================================================== */

/* ---------- Intro en video (una vez por visita) ---------- */
(function(){
  var box=document.getElementById('pjIntro'), v=document.getElementById('pjIntroVid');
  // arranque.js ya decidió si se ve la intro y empezó a bajar el video
  if(document.documentElement.classList.contains('no-intro')){ box.remove(); return; }
  var done=false;
  function fin(){
    if(done) return; done=true;
    try{ sessionStorage.setItem('pj_intro_vista','1'); }catch(e){}
    box.classList.add('is-out');
    document.documentElement.classList.remove('intro-lock');
    setTimeout(function(){ v.pause(); box.remove(); },800);
  }
  v.addEventListener('ended',fin);
  v.addEventListener('error',fin);
  document.getElementById('pjIntroSkip').addEventListener('click',fin);
  var snd=document.getElementById('pjIntroSound');
  snd.addEventListener('click',function(){ v.muted=false; snd.hidden=true; });
  var p=v.play();
  if(p&&p.catch) p.catch(function(){ v.muted=true; snd.hidden=false; var q=v.play(); if(q&&q.catch) q.catch(fin); });
  // Si sale a media intro, el teléfono pausa el video: al volver se abre la página
  document.addEventListener('visibilitychange',function(){ if(!document.hidden&&v.currentTime>0&&v.paused) fin(); });
  setTimeout(fin,15000); // por si el video no carga
})();

/* ---------- Contadores de ganancia ---------- */
(function(){
  var box=document.getElementById('profit'); if(!box) return;
  var nums=box.querySelectorAll('[data-count]');
  var fmt=function(v,d){return v.toLocaleString('es-PE',{minimumFractionDigits:d,maximumFractionDigits:d});};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var run=function(){
    box.classList.add('is-go');
    nums.forEach(function(el){
      var to=parseFloat(el.dataset.count), d=+el.dataset.dec, t0=null, dur=1400;
      if(reduce){el.textContent=fmt(to,d);return;}
      var step=function(t){ if(!t0) t0=t; var k=Math.min(1,(t-t0)/dur); var e=1-Math.pow(1-k,3); el.textContent=fmt(to*e,d); if(k<1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  };
  if(!('IntersectionObserver' in window)) return run();
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(); io.disconnect(); } }); },{threshold:.35});
  io.observe(box);
})();

(function(){var els=document.querySelectorAll('.pp-num');if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=parseFloat(el.dataset.to),t0=null;
function f(t){if(!t0)t0=t;var k=Math.min((t-t0)/1100,1),v=to*(1-Math.pow(1-k,3));el.textContent=v.toFixed(2);if(k<1)requestAnimationFrame(f);else el.textContent=el.dataset.to;}
el.textContent='0.00';requestAnimationFrame(f);});},{threshold:.6});els.forEach(function(el){io.observe(el)});})();

/* ---------- Galería de reels ---------- */
(function(){
  var track=document.getElementById('pjrTrack'); if(!track) return;
  var reels=[].slice.call(track.querySelectorAll('.pjr-reel'));
  var modal=document.getElementById('pjrModal'), player=document.getElementById('pjrPlayer');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Flechas
  document.querySelectorAll('[data-reel]').forEach(function(b){ b.addEventListener('click',function(){
    var w=reels[0].getBoundingClientRect().width+16; track.scrollBy({left:(b.dataset.reel==='next'?1:-1)*w*2,behavior:reduce?'auto':'smooth'}); }); });
  // Vista previa sin sonido: solo de los reels visibles y solo cuando la sección está en pantalla.
  // Usa un recorte liviano (nombre-vista.mp4, 8 s sin audio); si no existe, el video completo
  if('IntersectionObserver' in window && !reduce){
    var enPantalla=false, visibles=new Set();
    function previa(v){
      if(v.dataset.previa) return;
      v.dataset.previa='1';
      var completo=v.getAttribute('src')||'', recorte=completo.replace(/\.mp4(\?.*)?$/i,'-vista.mp4$1');
      if(recorte===completo || !/\/redes\//.test(completo)) return;
      v.addEventListener('error',function(){ if(v.currentSrc.indexOf('-vista.mp4')>-1){ v.src=completo; if(enPantalla&&visibles.has(v)) v.play().catch(function(){}); } });
      v.src=recorte;
    }
    function actualizar(){ reels.forEach(function(r){ var v=r.querySelector('video');
      if(enPantalla && visibles.has(v)){ previa(v); v.preload='auto'; var p=v.play(); if(p&&p.catch) p.catch(function(){}); r.classList.add('is-playing'); }
      else { v.pause(); r.classList.remove('is-playing'); } }); }
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ var v=e.target.querySelector('video');
      if(e.isIntersecting && e.intersectionRatio>.6) visibles.add(v); else visibles.delete(v); }); actualizar(); },{root:track,threshold:[0,.6,1]});
    reels.forEach(function(r){ io.observe(r); });
    new IntersectionObserver(function(es){ enPantalla=es[0].isIntersecting; actualizar(); },{threshold:.15}).observe(track);
  }
  // Inclinación 3D al pasar el mouse
  if(!reduce && matchMedia('(hover: hover)').matches) reels.forEach(function(r){
    r.addEventListener('pointermove',function(e){ var b=r.getBoundingClientRect(); var x=(e.clientX-b.left)/b.width-.5, y=(e.clientY-b.top)/b.height-.5;
      r.style.setProperty('--rx',(-y*10).toFixed(2)+'deg'); r.style.setProperty('--ry',(x*12).toFixed(2)+'deg'); });
    r.addEventListener('pointerleave',function(){ r.style.removeProperty('--rx'); r.style.removeProperty('--ry'); });
  });
  // Abrir con sonido
  reels.forEach(function(r){ r.addEventListener('click',function(){
    reels.forEach(function(x){ x.querySelector('video').pause(); });
    var m=document.getElementById('siteMusic'); if(m && !m.paused){ m.pause(); modal.dataset.music='1'; }
    player.src=r.dataset.src; player.poster=r.querySelector('video').poster;
    if(modal.showModal) modal.showModal(); else modal.setAttribute('open','');
    var p=player.play(); if(p&&p.catch) p.catch(function(){});
  }); });
  function close(){ player.pause(); player.removeAttribute('src'); player.load(); if(modal.open) modal.close(); }
  modal.addEventListener('click',function(e){ if(e.target===modal||e.target.closest('[data-pjr-close]')) close(); });
  modal.addEventListener('close',function(){ player.pause(); });
})();
