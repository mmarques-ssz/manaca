
(function(){
  var track = document.getElementById('explorerTrack');
  var tabs = document.querySelectorAll('.etab');
  var dots = document.querySelectorAll('.edot');
  var total = tabs.length;
  var current = 0;
  var autoplayTimer;

  function goTo(i){
    current = (i + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    tabs.forEach(function(t,idx){ t.classList.toggle('active', idx === current); });
    dots.forEach(function(d,idx){ d.classList.toggle('active', idx === current); });
  }

  tabs.forEach(function(t){
    t.addEventListener('click', function(){
      goTo(parseInt(t.dataset.slide, 10));
      resetAutoplay();
    });
  });
  dots.forEach(function(d){
    d.addEventListener('click', function(){
      goTo(parseInt(d.dataset.slide, 10));
      resetAutoplay();
    });
  });

  function startAutoplay(){
    autoplayTimer = setInterval(function(){ goTo(current + 1); }, 6000);
  }
  function resetAutoplay(){
    clearInterval(autoplayTimer);
    startAutoplay();
  }
  startAutoplay();

  // swipe support
  var startX = null;
  var viewport = document.querySelector('.explorer-viewport');
  viewport.addEventListener('touchstart', function(e){ startX = e.touches[0].clientX; }, {passive:true});
  viewport.addEventListener('touchend', function(e){
    if(startX === null) return;
    var delta = e.changedTouches[0].clientX - startX;
    if(Math.abs(delta) > 40){
      goTo(current + (delta < 0 ? 1 : -1));
      resetAutoplay();
    }
    startX = null;
  }, {passive:true});

  // pause on hover (desktop)
  var explorer = document.getElementById('explorer');
  explorer.addEventListener('mouseenter', function(){ clearInterval(autoplayTimer); });
  explorer.addEventListener('mouseleave', function(){ startAutoplay(); });
})();

/* Visualizador de foto em tela cheia (lightbox) */
(function(){
  var overlay = document.getElementById('lightboxOverlay');
  var imgEl = document.getElementById('lightboxImg');
  if(!overlay) return;
  var photos = [];
  var currentPhoto = 0;
  var activeScope = null;
  function getScope(trigger){
    return trigger.closest('.dagua-gallery, .elefante-gallery, .guaratuba-gallery, .nena-gallery, .balcao-gallery') || trigger.closest('.page') || document;
  }
  function refreshPhotos(){
    var scope = activeScope || document;
    photos = Array.from(scope.querySelectorAll('.lightbox-trigger'));
  }
  function showPhoto(index){
    refreshPhotos();
    if(!photos.length) return;
    currentPhoto = (index + photos.length) % photos.length;
    imgEl.src = photos[currentPhoto].src;
    imgEl.alt = photos[currentPhoto].alt || '';
  }
  document.addEventListener('click', function(e){
    var trigger = e.target.closest('.lightbox-trigger');
    if(!trigger) return;
    activeScope = getScope(trigger);
    refreshPhotos();
    currentPhoto = photos.indexOf(trigger);
    showPhoto(currentPhoto);
    overlay.classList.add('open');
  });
  function closeLightbox(){ overlay.classList.remove('open'); imgEl.src=''; activeScope=null; photos=[]; }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', function(e){ e.stopPropagation(); showPhoto(currentPhoto - 1); });
  document.getElementById('lightboxNext').addEventListener('click', function(e){ e.stopPropagation(); showPhoto(currentPhoto + 1); });
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', function(e){
    if(!overlay.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
    if(e.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  });
})();

/* Pedagógico: abas de território */
(function(){
  var tabs = document.querySelectorAll('.pedag-tab-btn');
  if(!tabs.length) return;
  tabs.forEach(function(btn){
    btn.addEventListener('click', function(){
      var idx = btn.dataset.terr;
      tabs.forEach(function(b){ b.classList.toggle('active', b === btn); });
      document.querySelectorAll('.pedag-terr-panel').forEach(function(p){
        p.classList.toggle('active', p.id === 'pedagTerr' + idx);
      });
    });
  });
})();
