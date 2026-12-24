(function(){
  "use strict";

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PROJECTS = {
    termfees: {
      tag: "Fintech · In development",
      title: "TermFees",
      lede: "A payment collection platform built first for school fees, then generalized for multi-industry collection — with dedicated virtual accounts and instant WhatsApp confirmations.",
      stats: [["1:1","virtual accounts per payer"],["WhatsApp","payment alerts"],["Multi","industry ready"]],
      problem: "Schools and small institutions needed a reliable way to collect fees at scale without manual bank reconciliation, and payers needed confirmation they could trust without waiting on a receptionist.",
      approach: "Each payer gets a dedicated virtual account, so incoming payments reconcile automatically against the right record. A WhatsApp notification pipeline confirms payment the moment it lands, closing the loop without any manual follow-up.",
      stack: ["Node.js","Express","Virtual Accounts","WhatsApp API","MySQL"]
    },
    conashop: {
      tag: "PWA · Live · Collaboration",
      title: "Conashop",
      lede: "A progressive web app that gives Nigerian SMEs and kiosk stores real-time inventory and profit tracking — built for shop owners who've been running the numbers with pen, paper, and prayer.",
      stats: [["500+","shop owners"],["PWA","installs like an app"],["Backend","my contribution"]],
      problem: "Small shop and kiosk owners in Nigeria were tracking stock and profit by hand — no visibility into real margins, no easy way to convert bulk purchases into retail units, and no backup if a paper ledger got lost.",
      approach: "Conashop is a PWA built on React and Supabase. I built the backend as part of a small team — real-time inventory sync, automatic profit-margin calculation from cost and sale prices, and a unit-conversion engine so a shop buying in bulk (drums, bags) but selling in small units (cups, sachets) doesn't have to do the math by hand. It also handles PDF/CSV exports and growth analytics.",
      stack: ["React","Supabase","PWA","REST API"],
      link: "https://conashop.com",
      linkLabel: "conashop.com"
    },
    polykut: {
      tag: "AI · Live",
      title: "Polykut",
      lede: "Polykut turns the paper trail industries already have — invoices, receipts, contracts — into a searchable, well-documented database, while preserving the original documents.",
      stats: [["11s","PDF → searchable"],["Local-first","encrypted bundles"],["Gov't","Kwara State pilot"]],
      problem: "Institutions were sitting on decades of paper records — invoices, receipts, contracts — that were slow to search, easy to lose, and expensive to digitize by hand, all while needing to keep the original documents intact.",
      approach: "Polykut runs scanned documents through an AI extraction and OCR pipeline, pulling out vendors, totals, dates, and terms automatically, then indexes every field for plain-language search — \"invoices over $200 in August\" style queries — while archiving the original file to encrypted, per-workspace storage. A pilot is proposed with Kwara State's Teaching Service Commission.",
      stack: ["Python","OCR / AI","Node.js API","Semantic Search"],
      link: "https://polykut.orionisx.com",
      linkLabel: "polykut.orionisx.com"
    },
    hrms: {
      tag: "HR Tech · Internal · Multi-platform",
      title: "HRMS",
      lede: "A complete HR system spanning a staff-facing mobile app and PWA and a separate admin web dashboard, all backed by one API.",
      stats: [["3","client surfaces"],["React Native","staff app"],["React","admin dashboard"]],
      problem: "HR teams needed one system that worked for both staff — checking in, viewing HR info from a phone — and administrators managing staff records, approvals, and reporting from a desktop-grade dashboard, without duplicating logic across separate codebases.",
      approach: "Built as three coordinated front ends — a React Native mobile app and a PWA for staff, and a React admin dashboard for HR teams — sharing one backend API for HR data, approvals, and records. It isn't publicly deployed yet — it runs internally for the company — so the code is shared on GitHub instead of a live demo.",
      stack: ["React Native","React","Node.js","PWA"],
      link: "https://github.com/oluwarotimii/hrapps",
      linkLabel: "GitHub repo"
    },
    dbwatcher: {
      tag: ".NET · Windows Service",
      title: "DB Watcher",
      lede: "A lightweight Windows service that watches a database's availability around the clock and reports status back to a remote monitoring server.",
      stats: [["24/7","availability checks"],["Windows Service","background process"],["Remote","status reporting"]],
      problem: "Database outages or slowdowns were only discovered after someone noticed the application acting up — there was no automated, always-on watcher reporting status independently of the application itself.",
      approach: "Built as a standalone Windows service, separate from the main application, that periodically checks database availability and pushes status back to a remote server, so outages surface immediately instead of being discovered secondhand.",
      stack: [".NET","Windows Service","Monitoring / Alerts"]
    },
    frappeschool: {
      tag: "EdTech · Frappe/ERPNext",
      title: "Frappe School App",
      lede: "A school management system built on Frappe/ERPNext, customized to fit Nigeria's education system — grading scale, terms, and other local conventions the out-of-the-box module doesn't handle.",
      stats: [["Custom","grading scale"],["Frappe","ERPNext base"],["Nigeria","education context"]],
      problem: "Frappe's education module ships with grading and term conventions that don't match how Nigerian schools actually grade and structure the academic year, so schools adopting it needed real customization, not just configuration.",
      approach: "Extended Frappe/ERPNext's education module to support Nigeria's grading scale and school-term conventions, adapting the existing framework rather than building a school system from scratch.",
      stack: ["Frappe / ERPNext","Python","Grading Engine"],
      link: "https://github.com/oluwarotimii/ngschoolapp",
      linkLabel: "GitHub repo"
    }
  };

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- active nav spy ---------- */
  var navBtns = Array.prototype.slice.call(document.querySelectorAll('[data-nav-section]'));
  var sections = navBtns.map(function(btn){ return document.getElementById(btn.getAttribute('data-nav-section')); }).filter(Boolean);
  var activeId = sections.length ? sections[0].id : 'overview';

  function updateActiveNav(id){
    if(id === activeId && navBtns.some(function(b){ return b.classList.contains('is-active'); })) return;
    activeId = id;
    navBtns.forEach(function(btn){
      btn.classList.toggle('is-active', btn.getAttribute('data-nav-section') === id);
    });
  }
  updateActiveNav(activeId);

  function onScroll(){
    var offset = (window.scrollY || 0) + 180;
    var current = sections.length ? sections[0].id : 'overview';
    sections.forEach(function(sec){
      if(sec.offsetTop <= offset) current = sec.id;
    });
    updateActiveNav(current);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- static halftone heat-map background ---------- */
  var canvas = document.getElementById('halftone-bg');
  var ctx = canvas ? canvas.getContext('2d') : null;

  function lerp(a, b, t){ return a + (b - a) * t; }

  function drawHalftone(){
    if(!canvas || !ctx || canvas.hidden) return;
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2);
    if(canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)){
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    var c1 = [180, 247, 46];
    var c2 = [232, 184, 216];
    var cols = w < 640 ? 24 : (w < 1024 ? 34 : 42);
    var rows = w < 640 ? 18 : 24;
    var cellW = w / cols, cellH = h / rows;
    var maxRadius = Math.min(cellW, cellH) * 0.36;

    for(var r = 0; r < rows; r++){
      for(var c = 0; c < cols; c++){
        var nx = (c + 0.5) / cols;
        var ny = (r + 0.5) / rows;
        var inMain = nx >= 0.42 && nx <= 0.96 && ny >= 0.12 && ny <= 0.88;
        var inTopRightCut = nx > 0.72 && ny < 0.42;
        var inBottomLeftCut = nx < 0.56 && ny > 0.64;
        var mask = inMain && !inTopRightCut && !inBottomLeftCut ? 1 : 0.08;
        var wave = 0.5 + 0.5 * Math.sin(nx * 5.0 + ny * 3.2);
        var heat = Math.max(0, Math.min(1, nx * 0.65 + wave * 0.35));
        var red = Math.round(lerp(c1[0], c2[0], heat));
        var green = Math.round(lerp(c1[1], c2[1], heat));
        var blue = Math.round(lerp(c1[2], c2[2], heat));
        var radius = maxRadius * lerp(0.16, 0.42 + wave * 0.45, mask);

        ctx.beginPath();
        ctx.arc(nx * w, ny * h, radius, 0, Math.PI * 2);
        if(mask > 0.35){
          var alpha = Math.min(0.92, 0.25 + mask * 0.55);
          ctx.fillStyle = 'rgba(' + red + ',' + green + ',' + blue + ',' + alpha.toFixed(2) + ')';
        } else {
          ctx.fillStyle = 'rgba(58, 44, 53, 0.35)';
        }
        ctx.fill();
      }
    }
    ctx.restore();
  }

  if(ctx && !canvas.hidden){
    drawHalftone();
    window.addEventListener('resize', drawHalftone);
  }

  /* ---------- data-driven donut & domain filter ---------- */
  var DOMAINS = [
    { id: 'fintech', label: 'Fintech & Rails', color: '#B4F72E' },
    { id: 'systems', label: 'Systems & HR', color: '#E8B8D8' },
    { id: 'ai', label: 'AI & OCR', color: '#9AD43B' },
    { id: 'edtech', label: 'EdTech & ERP', color: '#8C7E87' }
  ];
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var radius = 82;
  var circumference = 2 * Math.PI * radius;
  var gap = 6.7;
  var projectCards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));
  var donutSegments = document.getElementById('donut-segments');
  var donutLegend = document.getElementById('donut-legend');
  var donutCount = document.getElementById('donut-count');
  var donutLabel = document.getElementById('donut-label');

  var counts = {};
  projectCards.forEach(function(card){
    var d = card.getAttribute('data-domain-card');
    counts[d] = (counts[d] || 0) + 1;
  });
  var total = projectCards.length;
  var cumulative = 0;
  var segments = [];
  var legendBtns = [];

  function createLegendBtn(domain, label, value, iconHtml){
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'legend-btn';
    btn.setAttribute('data-domain-btn', domain);
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span>' + iconHtml + label + '</span><span>' + value + '</span>';
    donutLegend.appendChild(btn);
    legendBtns.push(btn);
    return btn;
  }

  if(donutSegments && donutLegend){
    createLegendBtn('all', 'All Domains', total, '<svg class="icon icon-sm"><use href="#i-layers"/></svg>');
    DOMAINS.forEach(function(d){
      var count = counts[d.id] || 0;
      if(!count) return;
      var seg = document.createElementNS(SVG_NS, 'circle');
      var length = (count / total) * circumference - gap;
      seg.setAttribute('cx', '110');
      seg.setAttribute('cy', '110');
      seg.setAttribute('r', String(radius));
      seg.setAttribute('class', 'donut-segment');
      seg.setAttribute('stroke', d.color);
      seg.setAttribute('stroke-dasharray', length.toFixed(2) + ' ' + circumference.toFixed(2));
      seg.setAttribute('stroke-dashoffset', (-(cumulative / total) * circumference).toFixed(2));
      seg.setAttribute('data-domain', d.id);
      seg.setAttribute('tabindex', '0');
      seg.setAttribute('role', 'button');
      seg.setAttribute('aria-pressed', 'false');
      seg.setAttribute('aria-label', 'Filter by ' + d.label + ', ' + count + (count === 1 ? ' project' : ' projects'));
      donutSegments.appendChild(seg);
      segments.push(seg);
      cumulative += count;
      createLegendBtn(d.id, d.label, Math.round(count / total * 100) + '%', '<i class="dot" style="--dot:' + d.color + '"></i>');
    });
  }

  function applyDomainFilter(domain){
    var domainMeta = DOMAINS.filter(function(d){ return d.id === domain; })[0];
    var count = domain === 'all' ? total : (counts[domain] || 0);
    if(donutCount) donutCount.textContent = String(count);
    if(donutLabel) donutLabel.textContent = domain === 'all' ? 'Projects' : domainMeta.label;

    segments.forEach(function(seg){
      var match = domain === 'all' || seg.getAttribute('data-domain') === domain;
      seg.classList.toggle('is-dim', !match);
      seg.classList.toggle('is-selected', domain !== 'all' && match);
      seg.setAttribute('aria-pressed', domain === 'all' ? 'false' : String(match));
    });
    legendBtns.forEach(function(btn){
      var active = btn.getAttribute('data-domain-btn') === domain;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach(function(card){
      var show = domain === 'all' || card.getAttribute('data-domain-card') === domain;
      card.hidden = !show;
      if(show) card.classList.add('in');
    });
  }
  applyDomainFilter('all');

  segments.forEach(function(seg){
    seg.addEventListener('click', function(){ applyDomainFilter(seg.getAttribute('data-domain')); });
    seg.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); applyDomainFilter(seg.getAttribute('data-domain')); }
    });
  });
  legendBtns.forEach(function(btn){
    btn.addEventListener('click', function(){ applyDomainFilter(btn.getAttribute('data-domain-btn')); });
  });

  /* ---------- case study overlay ---------- */
  var overlay = document.getElementById('overlay');
  var overlayContent = document.getElementById('overlay-content');
  var overlayClose = document.getElementById('overlay-close');
  var lastFocused = null;

  function renderProject(key){
    var p = PROJECTS[key];
    if(!p) return false;
    var statsHtml = p.stats.map(function(s){
      return '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>';
    }).join('');
    var stackHtml = p.stack.map(function(s){ return '<span class="chip">' + s + '</span>'; }).join('');
    var linkHtml = p.link ?
      '<a class="overlay-visit" href="' + p.link + '" target="_blank" rel="noopener">Visit ' + p.linkLabel + ' <svg class="icon"><use href="#i-arrow-up-right"/></svg></a>' : '';
    overlayContent.innerHTML =
      '<span class="overlay-tag">' + p.tag + '</span>' +
      '<h2 id="overlay-title">' + p.title + '</h2>' +
      '<p class="overlay-lede">' + p.lede + '</p>' +
      linkHtml +
      '<div class="overlay-grid">' + statsHtml + '</div>' +
      '<div class="overlay-body">' +
        '<div><h4>The problem</h4><p>' + p.problem + '</p>' +
        '<h4>The approach</h4><p>' + p.approach + '</p></div>' +
        '<div><h4>Stack</h4><div class="chips">' + stackHtml + '</div></div>' +
      '</div>';
    return true;
  }

  var pageEl = document.querySelector('.page');

  function focusableInOverlay(){
    return Array.prototype.slice.call(overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  }
  function openOverlay(key){
    if(!renderProject(key)) return;
    lastFocused = document.activeElement;
    overlay.classList.add('open');
    overlayContent.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if(pageEl) pageEl.inert = true;
    overlayClose.focus();
  }
  function closeOverlay(){
    if(!overlay.classList.contains('open')) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if(pageEl) pageEl.inert = false;
    if(lastFocused && lastFocused.focus) lastFocused.focus();
  }

  document.querySelectorAll('.project-card').forEach(function(card){
    card.addEventListener('click', function(){
      openOverlay(card.getAttribute('data-project'));
    });
    card.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        openOverlay(card.getAttribute('data-project'));
      }
    });
  });
  overlayClose.addEventListener('click', closeOverlay);
  overlay.addEventListener('click', function(e){
    if(e.target === overlay) closeOverlay();
  });
  window.addEventListener('keydown', function(e){
    if(!overlay.classList.contains('open')) return;
    if(e.key === 'Escape') closeOverlay();
    if(e.key === 'Tab'){
      var items = focusableInOverlay();
      if(!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- mobile nav & in-page links ---------- */
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('nav-toggle');
  function closeNav(){
    if(nav && nav.classList.contains('open')){
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }
  if(nav && navToggle){
    navToggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      closeNav();
      if(target){
        e.preventDefault();
        var y = target.getBoundingClientRect().top + (window.scrollY || 0) - 72;
        window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });
})();
