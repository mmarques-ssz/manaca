
/* ===================== ROTEADOR DE PÁGINAS ===================== */
(function(){
  var ROUTE_MAP = {
    '/': 'page-home',
    '/bertioga': 'page-bertioga',
    '/salesopolis': 'page-salesopolis',
    '/experiencia/trilha-do-guardiao': 'page-exp-trilha-do-guardiao',
    '/experiencia/trilha-do-balcao': 'page-exp-trilha-do-balcao',
    '/experiencia/poco-bonito': 'page-exp-poco-bonito',
    '/experiencia/pedra-da-boraceia': 'page-exp-pedra-da-boraceia',
    '/experiencia/cachoeira-do-altino': 'page-exp-cachoeira-do-altino',
    '/experiencia/3-cachoeiras-em-um-dia': 'page-exp-3-cachoeiras-em-um-dia',
    '/experiencia/nascente-do-rio-tiete': 'page-exp-nascente-do-rio-tiete',
    '/experiencia/museu-da-energia-salesopolis': 'page-exp-museu-da-energia-salesopolis',
    '/pedagogico': 'page-pedagogico-full',
    '/experiencias': 'page-experiencias',
    '/agenda': 'page-agenda',
    '/politicas/cancelamento': 'page-politica-cancelamento',
    '/politicas/privacidade': 'page-politica-privacidade',
    '/politicas/termos': 'page-politica-termos',
    '/experiencia/trilha-dagua': 'page-exp-trilha-dagua',
    '/experiencia/cachoeira-do-elefante': 'page-exp-cachoeira-do-elefante',
    '/experiencia/poco-da-nena': 'page-exp-poco-da-nena',
    '/experiencia/poco-do-limao': 'page-exp-poco-do-limao'
  };

  var drawer = document.getElementById('mobileDrawer');
  function openDrawer(){ drawer.classList.add('open'); document.body.style.overflow='hidden'; }
  function closeDrawer(){ drawer.classList.remove('open'); document.body.style.overflow=''; }
  document.getElementById('menuToggle').addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);

  function parseHash(){
    var h = location.hash || '#/';
    if (h.indexOf('#/') === 0) return {type:'route', route: h.slice(1) || '/'};
    if (h.length > 1) return {type:'anchor', id: h.slice(1)};
    return {type:'route', route:'/'};
  }

  function showPage(route){
    var id = ROUTE_MAP[route] || 'page-home';
    document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
    var target = document.getElementById(id);
    if (target) target.classList.add('active');
    return id;
  }

  function route(){
    var parsed = parseHash();
    if (parsed.type === 'route'){
      showPage(parsed.route);
      window.scrollTo(0,0);
    } else {
      showPage('/');
      requestAnimationFrame(function(){
        var el = document.getElementById(parsed.id);
        if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
      });
    }
    closeDrawer();
  }

  // clique em qualquer .nav-link: SEMPRE tratado via JS (nunca pela navegação
  // nativa do <a>), porque o navegador embutido de alguns apps (ex.: app da
  // Claude no iPhone) intercepta cliques em links, mesmo internos, como se
  // fossem navegação externa, e pede confirmação ("Abrir Link"). Mudar o hash
  // por JS evita esse comportamento.
  document.addEventListener('click', function(e){
    var el = e.target.closest('.nav-link');
    if (!el) return;
    e.preventDefault();
    var href = el.getAttribute('href');
    var target = (href && href.charAt(0) === '#') ? href.slice(1) : el.dataset.route;
    if (target === undefined || target === null) return;
    if ('#' + target === location.hash) { route(); }
    else { location.hash = target; }
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
  route();
})();

/* ===================== RECOMENDADOR DE EXPERIÊNCIAS ===================== */
(function(){
  var grid = document.getElementById('experienciasGrid');
  var filterBar = document.getElementById('experienciasFilterBar');
  var page = document.getElementById('page-experiencias');
  if(!grid || !filterBar || !page) return;

  var activeFilter = 'all';

  var FILTERS = {
    all: {
      label: 'Todas',
      title: 'Todas as experiências',
      intro: 'Explore os roteiros da Manacá em Salesópolis e Bertioga.'
    },
    salesopolis: {
      label: 'Salesópolis',
      title: 'Experiências em Salesópolis',
      intro: 'Trilhas, águas, paisagens e vivências no território de Salesópolis.'
    },
    bertioga: {
      label: 'Bertioga',
      title: 'Experiências em Bertioga',
      intro: 'Mata Atlântica, rios, poços e cachoeiras entre o Parque Estadual Serra do Mar e a Restinga de Bertioga.'
    },
    primeira: {
      label: 'Minha primeira trilha',
      title: 'Boas escolhas para sua primeira trilha',
      intro: 'Começamos pelas opções de nível fácil e incluímos algumas moderadas para quem quer evoluir com calma.',
      routes: [
        '/experiencia/trilha-dagua',
        '/experiencia/trilha-do-guardiao',
        '/experiencia/poco-da-nena',
        '/experiencia/poco-do-limao'
      ]
    },
    agua: {
      label: 'Cachoeira e banho',
      title: 'Trilhas com cachoeira, poço e banho',
      intro: 'Roteiros em que a água faz parte da experiência: cachoeiras, poços, piscinas naturais e banho de rio.',
      routes: [
        '/experiencia/trilha-dagua',
        '/experiencia/cachoeira-do-elefante',
        '/experiencia/poco-da-nena',
        '/experiencia/poco-do-limao',
        '/experiencia/trilha-do-balcao',
        '/experiencia/poco-bonito',
        '/experiencia/cachoeira-do-altino',
        '/experiencia/3-cachoeiras-em-um-dia'
      ]
    },
    tranquilo: {
      label: 'Algo mais tranquilo',
      title: 'Experiências para curtir com mais tranquilidade',
      intro: 'Uma seleção de roteiros menos procurados, para quem prefere descobrir lugares com um ritmo mais reservado.',
      routes: [
        '/experiencia/trilha-dagua',
        '/experiencia/trilha-do-balcao',
        '/experiencia/poco-bonito'
      ]
    },
    desafio: {
      label: 'Um desafio maior',
      title: 'Trilhas para quem busca um desafio maior',
      intro: 'Percursos que pedem mais preparo físico e disposição, incluindo as modalidades da Cachoeira do Elefante e os roteiros do Balcão e Poço Bonito.',
      routes: [
        '/experiencia/cachoeira-do-elefante',
        '/experiencia/trilha-do-balcao',
        '/experiencia/poco-bonito'
      ]
    }
  };

  var FILTER_ORDER = ['all','salesopolis','bertioga','primeira','agua','tranquilo','desafio'];

  function buildCatalog(){
    var map = {};
    ['page-bertioga','page-salesopolis'].forEach(function(pageId){
      var sourcePage = document.getElementById(pageId);
      if(!sourcePage) return;
      sourcePage.querySelectorAll('.card-saida[data-route]').forEach(function(card){
        var route = card.getAttribute('data-route');
        if(route && !map[route]) map[route] = {card:card, territory:pageId === 'page-bertioga' ? 'bertioga' : 'salesopolis'};
      });
    });
    return map;
  }

  function renderFilterBar(){
    filterBar.innerHTML = '';
    FILTER_ORDER.forEach(function(key){
      var cfg = FILTERS[key];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filtro-chip' + (key === activeFilter ? ' active' : '');
      btn.setAttribute('data-exp-filter', key);
      btn.textContent = cfg.label;
      filterBar.appendChild(btn);
    });
  }

  function renderExperiences(filterKey){
    if(!FILTERS[filterKey]) filterKey = 'all';
    activeFilter = filterKey;
    var cfg = FILTERS[filterKey];
    var catalog = buildCatalog();
    var routes;

    if(cfg.routes){
      routes = cfg.routes.slice();
    } else if(filterKey === 'salesopolis' || filterKey === 'bertioga'){
      routes = Object.keys(catalog).filter(function(route){ return catalog[route].territory === filterKey; });
    } else {
      routes = Object.keys(catalog);
    }

    grid.innerHTML = '';
    routes.forEach(function(route){
      var item = catalog[route];
      if(!item) return;
      var clone = item.card.cloneNode(true);
      clone.setAttribute('data-recommendation-card','true');
      clone.querySelectorAll('.lightbox-trigger').forEach(function(img){ img.classList.remove('lightbox-trigger'); });
      grid.appendChild(clone);
    });

    var h1 = page.querySelector('.page-hero h1');
    var p = page.querySelector('.page-hero p');
    if(h1) h1.textContent = cfg.title;
    if(p) p.textContent = cfg.intro;
    renderFilterBar();
  }

  filterBar.addEventListener('click', function(e){
    var btn = e.target.closest('[data-exp-filter]');
    if(!btn) return;
    renderExperiences(btn.getAttribute('data-exp-filter'));
    window.scrollTo(0,0);
  });

  document.addEventListener('click', function(e){
    var rec = e.target.closest('.rec-filter-link');
    if(rec){
      e.preventDefault();
      var key = rec.getAttribute('data-rec-filter') || 'all';
      renderExperiences(key);
      if(location.hash === '#/experiencias'){
        window.scrollTo(0,0);
      } else {
        location.hash = '/experiencias';
      }
      return;
    }

    var directExperiences = e.target.closest('.nav-link[data-route="/experiencias"]');
    if(directExperiences){
      activeFilter = 'all';
      renderExperiences('all');
    }
  });

  window.addEventListener('hashchange', function(){
    if(location.hash === '#/experiencias') renderExperiences(activeFilter);
  });

  renderExperiences('all');
})();

/* ===================== CALENDÁRIO / AGENDA ===================== */
(function(){
  var calGrid = document.getElementById('calGrid');
  var calLabel = document.getElementById('calLabel');
  var calPrev = document.getElementById('calPrev');
  var calNext = document.getElementById('calNext');
  var selectedBox = document.getElementById('agendaSelectedBox');
  var whatsBtn = document.getElementById('agendaWhatsBtn');
  if(!calGrid) return;

  var today = new Date(); today.setHours(0,0,0,0);
  var view = new Date(today.getFullYear(), today.getMonth(), 1);
  var selected = null;

  var MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  var DOWS = ['D','S','T','Q','Q','S','S'];
  var DIAS_SEMANA = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];

  function render(){
    calLabel.textContent = MESES[view.getMonth()].charAt(0).toUpperCase() + MESES[view.getMonth()].slice(1) + ' de ' + view.getFullYear();
    calGrid.innerHTML = '';
    DOWS.forEach(function(d){
      var el = document.createElement('div');
      el.className = 'dow'; el.textContent = d;
      calGrid.appendChild(el);
    });
    var firstDow = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
    var daysInMonth = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    for(var i=0;i<firstDow;i++){
      var empty = document.createElement('div');
      empty.className = 'cal-day empty';
      calGrid.appendChild(empty);
    }
    for(var d=1; d<=daysInMonth; d++){
      var cellDate = new Date(view.getFullYear(), view.getMonth(), d);
      var cell = document.createElement('div');
      cell.className = 'cal-day';
      cell.textContent = d;
      if (cellDate < today){
        cell.classList.add('past');
      } else {
        cell.addEventListener('click', (function(cd){
          return function(){ selectDate(cd); };
        })(cellDate));
      }
      if (selected && cellDate.getTime() === selected.getTime()) cell.classList.add('selected');
      calGrid.appendChild(cell);
    }
  }

  function selectDate(d){
    selected = d;
    var texto = DIAS_SEMANA[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
    selectedBox.textContent = 'Data escolhida: ' + texto;
    var msg = 'Oi! Vim pelo site da Manacá e tenho interesse em uma saída no dia ' + texto + '. Pode me ajudar a ver disponibilidade?';
    whatsBtn.href = 'https://wa.me/5511974211755?text=' + encodeURIComponent(msg);
    render();
  }

  calPrev.addEventListener('click', function(){ view.setMonth(view.getMonth()-1); render(); });
  calNext.addEventListener('click', function(){ view.setMonth(view.getMonth()+1); render(); });
  whatsBtn.addEventListener('click', function(e){
    if(!selected){
      e.preventDefault();
      selectedBox.textContent = 'Escolha uma data no calendário antes de confirmar.';
    }
  });

  render();
})();

/* Navegação lateral das galerias */
(function(){
  function wire(gallerySel, prevSel, nextSel){
    var g=document.querySelector(gallerySel), p=document.querySelector(prevSel), n=document.querySelector(nextSel);
    if(!g||!p||!n) return;
    function step(dir){var card=g.firstElementChild; var amount=card ? card.getBoundingClientRect().width+12 : g.clientWidth*.85; g.scrollBy({left:dir*amount,behavior:'smooth'});}
    p.addEventListener('click',function(e){e.stopPropagation();step(-1)});
    n.addEventListener('click',function(e){e.stopPropagation();step(1)});
  }
  wire('.nena-gallery','.nena-prev','.nena-next');
  wire('.balcao-gallery','.balcao-prev','.balcao-next');
})();
