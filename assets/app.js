/* Build a path · ENSA Kénitra. No framework, no build step. */
(function () {
  'use strict';

  /* ---------- Small helpers ---------- */
  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var calm = function () { return reduceMotion.matches; };
  var store = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var session = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var haptic = function () { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} };

  // Focus rings are for keyboard users. Note how the page is being driven so CSS can
  // keep rings hidden for touch and mouse (focus still moves, for screen readers).
  doc.addEventListener('pointerdown', function () { root.setAttribute('data-input', 'pointer'); }, { capture: true, passive: true });
  doc.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    root.setAttribute('data-input', 'keyboard');
  }, true);

  var STROKE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    chevR: '<svg class="br-go" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg>',
    chevD: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + STROKE + '><path d="M7 7h10v10M7 17 17 7"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>'
  };

  /* ---------- State ---------- */
  var DATA = null;
  var RES = {};
  var PATHS = [];
  var PATH_OF = {};           // resource id -> path id
  var TRACK = {};             // track id -> { track, path }
  var ORDER = ['board', 'cyber', 'ai', 'soft', 'saved'];
  var saved = store.get('bap:saved', []);
  if (!Array.isArray(saved)) saved = [];
  var weeks = store.get('bap:weeks', [false, false, false, false]);
  if (!Array.isArray(weeks) || weeks.length !== 4) weeks = [false, false, false, false];

  var current = null;         // current route name
  var scrollMemo = {};
  var view = $('#view');
  var top = $('#top');
  var topTitle = $('#top-title');
  var clockTimer = 0;
  var cleanup = [];

  var isSaved = function (id) { return saved.indexOf(id) !== -1; };

  /* ---------- Routing ---------- */
  function parseHash() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var q = h.indexOf('?');
    var name = (q === -1 ? h : h.slice(0, q)).replace(/\/$/, '');
    var params = {};
    if (q !== -1) {
      h.slice(q + 1).split('&').forEach(function (pair) {
        var kv = pair.split('=');
        if (kv[0]) params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
      });
    }
    if (ORDER.indexOf(name) === -1) name = 'board';
    return { name: name, params: params };
  }
  function baseHash(name) { return name === 'board' ? '#/' : '#/' + name; }

  function route(opts) {
    opts = opts || {};
    var r = parseHash();
    var same = r.name === current;

    if (!same) {
      var from = current;
      if (from) scrollMemo[from] = window.scrollY;
      if (sheet.isOpen) sheet.close({ silent: true, instant: true });
      swapView(from, r.name, opts.initial);
    }

    var wanted = r.params.r ? { kind: 'res', id: r.params.r } : r.params.t ? { kind: 'track', id: r.params.t } : null;
    if (wanted && (wanted.kind === 'res' ? RES[wanted.id] : TRACK[wanted.id])) {
      if (!sheet.isOpen || sheet.key !== wanted.kind + ':' + wanted.id) {
        sheet.open(wanted.kind, wanted.id, { push: false, from: null });
      }
    } else if (sheet.isOpen && !sheet.closing) {
      sheet.close({ fromHistory: true });
    }
  }

  function swapView(from, to, initial) {
    var dir = ORDER.indexOf(to) >= ORDER.indexOf(from) ? 1 : -1;
    root.style.setProperty('--dir', String(dir));

    var morph = null;
    if (from === 'board' && isPath(to)) {
      var row = $('.board-row[data-line="' + to + '"]');
      if (row && inView(row)) { morph = to; nameMorph(row, $('.br-dest', row), to); }
    } else if (isPath(from) && to === 'board') {
      var head = $('#line-head');
      if (head && inView(head)) { morph = from; nameMorph(head, $('.lh-name', head), from); }
    }

    var update = function () {
      teardown();
      render(to, morph);
      var y = scrollMemo[to] || 0;
      window.scrollTo(0, y);
      updateTabs(to, !initial);
      if (!initial) {
        var h1 = $('#page-h1');
        if (h1) h1.focus({ preventScroll: true });
      }
    };

    if (!initial && !calm() && doc.startViewTransition) {
      var t = doc.startViewTransition(update);
      t.finished.then(clearMorphNames, clearMorphNames);
    } else {
      update();
      clearMorphNames();
    }
    current = to;
  }

  function isPath(name) { return name === 'cyber' || name === 'ai' || name === 'soft'; }
  function inView(el) {
    var b = el.getBoundingClientRect();
    return b.bottom > 64 && b.top < window.innerHeight - 80;
  }
  function nameMorph(panelEl, nameEl, id) {
    if (panelEl) panelEl.style.viewTransitionName = 'panel-' + id;
    if (nameEl) nameEl.style.viewTransitionName = 'dest-' + id;
  }
  function clearMorphNames() {
    $$('[style*="view-transition-name"]', view).forEach(function (el) { el.style.viewTransitionName = ''; });
  }

  function teardown() {
    while (cleanup.length) { try { cleanup.pop()(); } catch (e) {} }
    clearInterval(clockTimer);
  }

  function render(name, morph) {
    var path = PATHS.filter(function (p) { return p.id === name; })[0];
    if (name === 'saved') {
      view.innerHTML = viewSaved();
      doc.title = 'Saved · Build a path';
      setTopTitle(null);
    } else if (path) {
      view.innerHTML = viewPath(path);
      doc.title = path.name + ' · Build a path';
      if (morph === path.id) nameMorph($('#line-head'), $('.lh-name'), path.id);
      bindPath(path);
    } else {
      view.innerHTML = viewBoard();
      doc.title = 'Build a path · ENSA Kénitra';
      setTopTitle(null);
      if (morph) {
        var row = $('.board-row[data-line="' + morph + '"]');
        if (row) nameMorph(row, $('.br-dest', row), morph);
      }
      bindBoard();
    }
    view.removeAttribute('aria-busy');
    bindCommon();
  }

  /* ---------- Tabs ---------- */
  var pill = $('#tab-pill');
  function updateTabs(name, animate) {
    var active = null;
    $$('.tab').forEach(function (tab) {
      var on = tab.getAttribute('data-tab') === name;
      if (on) { tab.setAttribute('aria-current', 'page'); active = tab; }
      else tab.removeAttribute('aria-current');
    });
    if (!active) return;
    if (!animate) pill.classList.add('no-anim');
    pill.style.setProperty('--pill-x', active.offsetLeft + 'px');
    pill.style.setProperty('--pill-w', active.offsetWidth + 'px');
    if (!animate) { void pill.offsetWidth; pill.classList.remove('no-anim'); }
  }
  window.addEventListener('resize', function () { if (current) updateTabs(current, false); });

  function updateCount(bump) {
    var c = $('#tab-count');
    if (!c) return;
    if (saved.length) {
      c.hidden = false;
      c.textContent = saved.length;
      if (bump && !calm()) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
    } else {
      c.hidden = true;
    }
    var tab = $('.tab[data-tab="saved"]');
    if (tab) tab.setAttribute('aria-label', saved.length ? 'Saved, ' + saved.length + (saved.length === 1 ? ' course' : ' courses') : 'Saved');
  }

  /* ---------- Shared pieces ---------- */
  function fareChip(r) {
    if (r.fare && DATA.fares[r.fare]) {
      return '<span class="fare fare-' + esc(r.fare) + '" title="' + esc(DATA.fares[r.fare].long) + '">' + esc(DATA.fares[r.fare].label) + '</span>';
    }
    if (r.tag) return '<span class="tag">' + esc(r.tag) + '</span>';
    return '';
  }
  function metaChips(r) {
    var out = '';
    if (r.time) out += '<span class="meta-chip">' + esc(r.time) + '</span>';
    if (r.cost) out += '<span class="meta-chip">' + esc(r.cost) + '</span>';
    return out;
  }
  function svcRow(id) {
    var r = RES[id];
    if (!r) return '';
    var on = isSaved(id);
    return '<li class="svc" data-id="' + esc(id) + '">' +
      '<button class="svc-main" type="button" data-open="' + esc(id) + '" aria-haspopup="dialog">' +
        '<span class="svc-prov">' + esc(r.provider) + '</span>' +
        '<span class="svc-title">' + esc(r.title) + '</span>' +
        '<span class="svc-meta">' + fareChip(r) + metaChips(r) + '</span>' +
      '</button>' +
      '<button class="save" type="button" data-save="' + esc(id) + '" aria-pressed="' + on + '" aria-label="Save ' + esc(r.title) + '">' + ICON.bookmark + '</button>' +
    '</li>';
  }
  function countCourses(p) {
    var seen = {};
    p.stations.forEach(function (s) {
      (s.groups || []).forEach(function (g) { g.items.forEach(function (id) { seen[id] = 1; }); });
      (s.tracks || []).forEach(function (t) { seen[t.resource] = 1; });
    });
    if (p.plan) p.plan.weeks.forEach(function (w) { w.links.forEach(function (id) { seen[id] = 1; }); });
    return Object.keys(seen).length;
  }
  function lineStyle(id) { return '--line: var(--' + id + '); --line-ink: var(--' + id + '-ink)'; }

  /* ---------- Board ---------- */
  function viewBoard() {
    var rows = PATHS.map(function (p) {
      var stops = p.stations.map(function (s) { return s.name; });
      var n = countCourses(p);
      var label = p.name + '. ' + p.durationLong + '. Calling at ' + stops.join(', ') + '. ' + n + ' courses.';
      return '<li><a class="board-row" href="#/' + p.id + '" data-line="' + p.id + '" style="' + lineStyle(p.id) + '" aria-label="' + esc(label) + '">' +
        '<span class="br-time" aria-hidden="true">' + esc(p.duration) + '</span>' +
        '<span class="br-main" aria-hidden="true">' +
          '<span class="br-dest"><span class="led">' + esc(p.name) + '</span></span>' +
          '<span class="br-via">Calling at ' + stops.map(esc).join(' · ') + '</span>' +
          '<span class="br-count">' + n + ' courses</span>' +
        '</span>' + ICON.chevR +
      '</a></li>';
    }).join('');

    var fares = Object.keys(DATA.fares).map(function (k) {
      var f = DATA.fares[k];
      return '<li><span class="fare fare-' + k + '">' + esc(f.label) + '</span><p>' + esc(f.long) + '</p></li>';
    }).join('');

    var types = DATA.credentialTypes.map(function (t) {
      return '<div><dt>' + esc(t.name) + '</dt><dd>' + esc(t.proves) + '</dd></div>';
    }).join('');

    var steps = DATA.choose.steps.map(function (s) {
      return '<li><h3>' + esc(s.name) + '</h3><p>' + esc(s.text) + '</p></li>';
    }).join('');

    var checks = DATA.choose.check.map(function (q, i) {
      return '<label class="check"><input type="checkbox" data-check="' + i + '"><span class="box" aria-hidden="true">' + ICON.check + '</span><span>' + esc(q) + '</span></label>';
    }).join('');

    var myths = DATA.myths.map(function (m, i) {
      return '<li class="myth" data-disclosure>' +
        '<button class="myth-btn" type="button" aria-expanded="false" aria-controls="myth-' + i + '">' +
          '<span class="m">' + esc(m.myth) + '</span>' + ICON.chevD +
        '</button>' +
        '<div class="reveal" id="myth-' + i + '"><div class="reveal-in"><div class="myth-real"><p><span class="sr-only">Reality: </span>' + ICON.check + '<span>' + esc(m.reality) + '</span></p></div></div></div>' +
      '</li>';
    }).join('');

    return '' +
      '<section class="hero">' +
        '<h1 class="enter" id="page-h1" tabindex="-1"><span class="dim">Don’t collect certificates.</span> Build a path.</h1>' +
        '<p class="enter" style="--d:60ms">Three roadmaps from the 2 December talk at ENSA Kénitra: ' + Object.keys(RES).length + ' courses and programs, each labeled with what it really costs.</p>' +
      '</section>' +
      '<section class="panel board enter" style="--d:110ms" aria-labelledby="board-title">' +
        '<div class="board-head">' +
          '<p class="board-title" id="board-title">Departures</p>' +
          '<span class="board-where">ENSA Kénitra</span>' +
          '<span class="board-clock" id="board-clock" aria-hidden="true"></span>' +
        '</div>' +
        '<div class="board-cols" aria-hidden="true"><span>Time</span><span>Destination</span></div>' +
        '<ul class="board-rows">' + rows + '</ul>' +
      '</section>' +

      '<section class="section" aria-labelledby="fares-h">' +
        '<h2 id="fares-h">Free doesn’t always mean free</h2>' +
        '<p class="section-lead">Every course here carries one of these labels, so you know what you will pay before you start.</p>' +
        '<ul class="fares">' + fares + '</ul>' +
        '<p class="line-note"><strong>Before you enroll</strong>, check four things: the exam, who issues the credential, how anyone can verify it, and the total cost.</p>' +
      '</section>' +

      '<section class="section" aria-labelledby="types-h">' +
        '<h2 id="types-h">Not every certificate is a certification</h2>' +
        '<p class="section-lead">Know what each credential proves, and what it does not.</p>' +
        '<dl class="defs">' + types + '</dl>' +
      '</section>' +

      '<section class="section" aria-labelledby="choose-h">' +
        '<h2 id="choose-h">Choose your line</h2>' +
        '<p class="section-lead">' + esc(DATA.choose.line) + '</p>' +
        '<ol class="steps">' + steps + '</ol>' +
        '<h3 class="sub-h" id="check-h">Three questions before you board</h3>' +
        '<div class="checks" role="group" aria-labelledby="check-h">' + checks + '</div>' +
        '<p class="check-result" id="check-result" aria-live="polite"></p>' +
      '</section>' +

      '<section class="section" aria-labelledby="myth-h">' +
        '<h2 id="myth-h">A certificate is a receipt, not the skill</h2>' +
        '<p class="section-lead">Four things people believe. Tap one to see the reality.</p>' +
        '<ul class="myths">' + myths + '</ul>' +
      '</section>' +

      footer();
  }

  function footer() {
    return '<footer class="foot">' +
      '<p><strong>ENSA Kénitra · Université Ibn Tofail · 2 December 2026.</strong> Roadmaps by Meriem Barhi, Hiba Allali, Mohammed Youssef Qrayim and Aymen Razine.</p>' +
      '<p>Links checked on ' + esc(DATA.checked) + '. Prices change by country and over time, so check the provider before you pay.</p>' +
    '</footer>';
  }

  function bindBoard() {
    var clock = $('#board-clock');
    var tick = function () {
      var d = new Date();
      clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    };
    tick();
    clockTimer = setInterval(tick, 15000);

    if (!calm() && !session.get('bap:lit')) {
      session.set('bap:lit', '1');
      $$('.led', view).forEach(function (el, i) { ledWipe(el, 200 + i * 100); });
    }

    var checks = $$('[data-check]', view);
    var result = $('#check-result');
    var onCheck = function () {
      var n = checks.filter(function (c) { return c.checked; }).length;
      if (n === checks.length) {
        result.textContent = 'Three yeses. That’s your line.';
        result.classList.add('on');
        haptic();
      } else {
        result.textContent = n ? n + ' of 3. Keep exploring before you commit.' : '';
        result.classList.toggle('on', n > 0);
      }
    };
    checks.forEach(function (c) { c.addEventListener('change', onCheck); });
  }

  /* A dot-matrix sign lights up column by column. The name is on screen from the
     first frame as unlit dots, so it is always readable; the lit copy wipes over it. */
  function ledWipe(el, delay) {
    var cells = Math.max(1, el.textContent.length);
    el.setAttribute('data-text', el.textContent);
    el.style.setProperty('--led-n', String(cells));
    el.style.setProperty('--led-ms', (cells * 36) + 'ms');
    el.style.setProperty('--led-delay', delay + 'ms');
    el.classList.add('lighting');
    var done = function () { el.classList.remove('lighting'); };
    el.addEventListener('animationend', done, { once: true });
    setTimeout(done, delay + cells * 36 + 400);
  }

  /* ---------- Path (timetable) ---------- */
  function viewPath(p) {
    var n = countCourses(p);
    var html = '<div class="path" style="' + lineStyle(p.id) + '">' +
      '<header class="panel line-head enter" id="line-head">' +
        '<h1 class="lh-name" id="page-h1" tabindex="-1">' + esc(p.name) + '</h1>' +
        '<p class="lh-meta"><span>' + esc(p.durationLong) + '</span><span>' + p.stations.length + ' stations</span><span>' + n + ' courses</span></p>' +
        '<p class="lh-tag">' + esc(p.tagline) + '</p>' +
      '</header>' +
      '<p class="intro enter" style="--d:60ms">' + esc(p.intro) + '</p>';

    if (p.stat) {
      html += '<figure class="stat enter" style="--d:100ms"><p>' + esc(p.stat.text) + '</p><cite>' + esc(p.stat.source) + '</cite></figure>';
    }

    // The timetable comes first: it is what the student came for.
    html += '<h2 class="tt-title" id="tt-h">Stations</h2>' +
      '<div class="tt" id="tt"><span class="tt-rail" aria-hidden="true"></span><span class="tt-fill" aria-hidden="true"></span><span class="tt-train" aria-hidden="true"></span>' +
      '<ol class="tt-list" aria-labelledby="tt-h">' + p.stations.map(function (s, i) { return station(p, s, i); }).join('') + '</ol></div>';

    if (p.roles) {
      html += '<section class="section" aria-labelledby="roles-h"><h2 id="roles-h">Three jobs, same data</h2>' +
        '<ul class="rows">' + p.roles.items.map(function (r) {
          return '<li><h3>' + esc(r.name) + '</h3><p class="q">' + esc(r.question) + '</p><p>' + esc(r.tools) + '</p></li>';
        }).join('') + '</ul>' +
        '<p class="line-note">' + esc(p.roles.line) + '</p></section>';
    }
    if (p.prereqs) {
      html += '<section class="section" aria-labelledby="pre-h"><h2 id="pre-h">Before your first model</h2>' +
        '<ul class="rows">' + p.prereqs.items.map(function (r) {
          return '<li><h3>' + esc(r.name) + '</h3><p>' + esc(r.text) + '</p></li>';
        }).join('') + '</ul>' +
        '<p class="line-note"><strong>Nobody here starts from zero.</strong> ' + esc(p.prereqs.line) + '</p></section>';
    }
    if (p.five) {
      html += '<section class="section" aria-labelledby="five-h"><h2 id="five-h">Five skills that decide how far you go</h2>' +
        '<ul class="five">' + p.five.items.map(function (f) {
          return '<li><p><b>' + esc(f.name) + '.</b> <span>' + esc(f.text) + '</span></p></li>';
        }).join('') + '</ul>' +
        '<p class="line-note">' + esc(p.five.source) + '</p></section>';
    }

    if (p.plan) html += planSection(p);
    if (p.payLess) {
      html += '<section class="section" aria-labelledby="pay-h"><h2 id="pay-h">Pay less for the paid ones</h2>' +
        '<div class="payless">' + p.payLess.map(function (x) {
          return '<article><h3>' + esc(x.name) + '</h3><ol>' + x.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></article>';
        }).join('') + '</div></section>';
    }
    if (p.famous) {
      html += '<section class="section" aria-labelledby="fam-h"><h2 id="fam-h">Five people, five soft skills</h2>' +
        '<ul class="rail" aria-label="Five examples">' + p.famous.items.map(function (f) {
          return '<li class="person"><h3>' + esc(f.skill) + '</h3><span class="from"><b>' + esc(f.name) + '</b> · ' + esc(f.from) + '</span><p>' + esc(f.text) + '</p></li>';
        }).join('') + '</ul>' +
        '<p class="closing">' + esc(p.famous.line) + '</p></section>';
    }
    if (p.maps && p.maps.length) {
      html += '<section class="section" aria-labelledby="maps-h"><h2 id="maps-h">The full map</h2>' +
        '<p class="section-lead">Don’t memorize it. Use it as a checklist.</p>' +
        '<div class="links-list">' + p.maps.map(function (m) {
          return '<a class="ext" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + esc(m.label) + ICON.ext + '</a>';
        }).join('') + '</div></section>';
    }

    var idx = PATHS.indexOf(p);
    var nextP = PATHS[idx + 1];
    if (nextP) {
      html += '<a class="panel next" href="#/' + nextP.id + '" style="' + lineStyle(nextP.id) + '"><span><small>Next line</small><strong>' + esc(nextP.name) + '</strong></span>' + ICON.arrowR + '</a>';
    } else {
      html += '<a class="panel next" href="#/" style="--line: var(--panel-ink)"><span><small>Back to</small><strong>Departures</strong></span>' + ICON.arrowR + '</a>';
    }
    html += footer() + '</div>';
    return html;
  }

  function station(p, s, i) {
    var open = i === 0;
    var inner = '';
    if (s.skills) inner += '<ul class="skills" aria-label="Skills">' + s.skills.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>';
    if (s.callout) inner += '<p class="callout"><strong>Accuracy can lie.</strong> ' + esc(s.callout) + '</p>';
    if (s.tracks) {
      inner += '<div class="group"><h4>Pick one track</h4><ul class="tracks">' + s.tracks.map(function (t) {
        return '<li><button class="track" type="button" data-track="' + esc(t.id) + '" aria-haspopup="dialog"><span class="name">' + esc(t.name) + '</span><span class="line">' + esc(t.line) + '</span></button></li>';
      }).join('') + '</ul></div>';
    }
    (s.groups || []).forEach(function (g) {
      inner += '<div class="group"><h4>' + esc(g.title) + '</h4><ul class="services">' + g.items.map(svcRow).join('') + '</ul></div>';
    });
    if (s.local) {
      inner += '<div class="group"><h4>' + esc(s.local.title) + '</h4><ul class="local">' + s.local.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    if (s.quote) {
      inner += '<blockquote class="quote"><p>“' + esc(s.quote.text) + '”</p><footer>' + esc(s.quote.by) + '</footer></blockquote>';
    }
    var hasMore = inner.length > 0;
    return '<li class="st' + (open && hasMore ? ' is-open' : '') + '" id="st-' + esc(s.id) + '" data-disclosure>' +
      '<span class="st-time">' + esc(s.time) + '</span>' +
      '<span class="st-dot" aria-hidden="true"></span>' +
      '<div class="st-body">' +
        (hasMore
          ? '<h3><button class="st-row" type="button" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="stm-' + esc(s.id) + '"><span><span class="st-name">' + esc(s.name) + '</span><span class="st-when">' + esc(s.when) + '</span></span>' + ICON.chevD + '</button></h3>'
          : '<h3 class="st-row"><span><span class="st-name">' + esc(s.name) + '</span><span class="st-when">' + esc(s.when) + '</span></span></h3>') +
        '<p class="st-sum">' + esc(s.summary) + '</p>' +
        (hasMore ? '<div class="reveal st-more" id="stm-' + esc(s.id) + '"><div class="reveal-in">' + inner + '</div></div>' : '') +
      '</div>' +
    '</li>';
  }

  function planSection(p) {
    var done = weeks.filter(Boolean).length;
    return '<section class="section" aria-labelledby="plan-h"><h2 id="plan-h">' + esc(p.plan.name) + '</h2>' +
      '<p class="section-lead">' + esc(p.plan.who) + '</p>' +
      '<ol class="plan">' + p.plan.weeks.map(function (w, i) {
        var links = w.links.map(function (id) {
          return RES[id] ? '<button type="button" data-open="' + esc(id) + '" aria-haspopup="dialog">' + esc(RES[id].title) + '</button>' : '';
        }).join('');
        var on = !!weeks[i];
        return '<li class="week' + (on ? ' done' : '') + '">' +
          '<span class="week-n" aria-hidden="true">Week<b>' + (i + 1) + '</b></span>' +
          '<div class="week-t"><span><span class="sr-only">Week ' + (i + 1) + ': </span>' + esc(w.text) + '</span>' + (links ? '<span class="links">' + links + '</span>' : '') + '</div>' +
          '<button class="week-done" type="button" data-week="' + i + '" aria-pressed="' + on + '" aria-label="Mark week ' + (i + 1) + ' as done"><span class="ring">' + ICON.check + '</span></button>' +
        '</li>';
      }).join('') + '</ol>' +
      '<p class="plan-progress" id="plan-progress" aria-live="polite">' + planProgressText(done) + '</p>' +
      '<p class="line-note">' + esc(p.plan.result) + '</p></section>';
  }
  function planProgressText(done) {
    if (done === 4) return 'All 4 weeks done. Put the project on GitHub and on your CV.';
    return done + ' of 4 weeks done';
  }

  function bindPath(p) {
    setTopTitle(null);
    var head = $('#line-head');
    if ('IntersectionObserver' in window && head) {
      var io = new IntersectionObserver(function (entries) {
        var e = entries[0];
        setTopTitle(e.isIntersecting ? null : p);
      }, { rootMargin: '-' + (top.offsetHeight + 4) + 'px 0px 0px 0px', threshold: 0 });
      io.observe(head);
      cleanup.push(function () { io.disconnect(); });
    }

    // Timetable: the marker rides the line as you read down it.
    var tt = $('#tt');
    if (tt && !calm()) {
      var fill = $('.tt-fill', tt);
      var train = $('.tt-train', tt);
      var dots = $$('.st', tt);
      var ticking = false;
      var update = function () {
        ticking = false;
        var rect = tt.getBoundingClientRect();
        var span = Math.max(1, rect.height - 24);
        var y = Math.min(span, Math.max(0, window.innerHeight * 0.5 - rect.top - 12));
        fill.style.transform = 'scaleY(' + (y / span).toFixed(4) + ')';
        train.style.transform = 'translateY(' + (y - 7).toFixed(1) + 'px)';
        // Positions in the timetable box: the rail starts 12px down, each station dot's
        // centre sits 16.5px below its row's top.
        var trainC = 12 + y;
        var nearStation = false;
        for (var i = 0; i < dots.length; i++) {
          var dotC = dots[i].offsetTop + 16.5;
          dots[i].classList.toggle('passed', trainC >= dotC - 2);
          if (Math.abs(trainC - dotC) < 20) nearStation = true;   // the station itself marks the spot
        }
        train.style.opacity = y > 20 && y < span - 4 && !nearStation ? '1' : '0';
      };
      var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      tt.addEventListener('transitionend', onScroll);
      cleanup.push(function () {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
      update();
    } else if (tt) {
      $$('.st', tt).forEach(function (s) { s.classList.add('passed'); });
    }
  }

  function setTopTitle(p) {
    if (p) {
      topTitle.textContent = p.name;
      topTitle.style.setProperty('--line', 'var(--' + p.id + ')');
      top.classList.add('show-title');
    } else {
      top.classList.remove('show-title');
    }
  }

  /* ---------- Saved ---------- */
  function viewSaved() {
    var html = '<header class="saved-head"><h1 class="page-title enter" id="page-h1" tabindex="-1">Saved</h1>' +
      '<p class="intro enter" style="--d:60ms">Your courses for later. They stay on this phone only, no account needed.</p></header>';
    if (!saved.length) {
      html += '<div class="empty enter" style="--d:100ms"><h2>Nothing saved yet</h2>' +
        '<p>Tap the bookmark next to any course to keep it here. Start with one line, not three.</p>' +
        '<a class="btn btn-quiet" href="#/">Open the board</a></div>';
    } else {
      PATHS.forEach(function (p) {
        var mine = saved.filter(function (id) { return PATH_OF[id] === p.id; });
        if (!mine.length) return;
        html += '<section class="saved-group enter" style="' + lineStyle(p.id) + '; --d:100ms" aria-labelledby="sg-' + p.id + '">' +
          '<h2 id="sg-' + p.id + '">' + esc(p.name) + '</h2>' +
          '<ul class="services">' + mine.map(svcRow).join('') + '</ul></section>';
      });
      html += '<p class="saved-note">Saved on this device. Clearing your browser data removes the list.</p>';
    }
    html += '<section class="section" aria-labelledby="after-h"><h2 id="after-h">After the click</h2>' +
      '<ol class="steps">' + DATA.afterClick.map(function (s) { return '<li><h3>' + esc(s.name) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol></section>';
    html += footer();
    return html;
  }

  /* ---------- Interactions shared by every view ---------- */
  function bindCommon() {
    // Disclosures (stations and myths)
    $$('[data-disclosure] > button, [data-disclosure] .st-row[aria-controls]', view).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var host = btn.closest('[data-disclosure]');
        var open = !host.classList.contains('is-open');
        host.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  view.addEventListener('click', function (e) {
    var t = e.target;
    var openBtn = t.closest('[data-open]');
    if (openBtn) { sheet.open('res', openBtn.getAttribute('data-open'), { push: true, from: openBtn }); return; }
    var trackBtn = t.closest('[data-track]');
    if (trackBtn) { sheet.open('track', trackBtn.getAttribute('data-track'), { push: true, from: trackBtn }); return; }
    var saveBtn = t.closest('[data-save]');
    if (saveBtn) { toggleSave(saveBtn.getAttribute('data-save'), saveBtn); return; }
    var weekBtn = t.closest('[data-week]');
    if (weekBtn) { toggleWeek(+weekBtn.getAttribute('data-week'), weekBtn); return; }
  });

  function toggleWeek(i, btn) {
    weeks[i] = !weeks[i];
    store.set('bap:weeks', weeks);
    btn.setAttribute('aria-pressed', String(weeks[i]));
    btn.closest('.week').classList.toggle('done', weeks[i]);
    var prog = $('#plan-progress');
    if (prog) prog.textContent = planProgressText(weeks.filter(Boolean).length);
    if (weeks[i]) haptic();
  }

  function toggleSave(id, btn, opts) {
    opts = opts || {};
    var r = RES[id];
    if (!r) return;
    var was = isSaved(id);
    if (was) saved = saved.filter(function (x) { return x !== id; });
    else saved.push(id);
    store.set('bap:saved', saved);
    syncSaveButtons(id);
    updateCount(!was);
    if (!was) haptic();
    if (btn && !was && !calm()) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }

    if (current === 'saved' && was && !opts.undo) {
      var row = $('.svc[data-id="' + id + '"]', view);
      var finish = function () { rerenderSaved(); };
      if (row && !calm()) { row.classList.add('leaving'); setTimeout(finish, 220); } else finish();
    } else if (current === 'saved' && opts.undo) {
      rerenderSaved();
    }

    if (!opts.undo) {
      toast(was ? 'Removed from Saved' : 'Saved for later', {
        label: 'Undo',
        run: function () { toggleSave(id, null, { undo: true }); }
      });
    }
  }
  function rerenderSaved() {
    var y = window.scrollY;
    view.innerHTML = viewSaved();
    bindCommon();
    window.scrollTo(0, y);
  }
  function syncSaveButtons(id) {
    var on = isSaved(id);
    $$('[data-save="' + id + '"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(on));
      var label = $('span', b);
      if (label && b.classList.contains('btn')) label.textContent = on ? 'Saved' : 'Save';
    });
  }

  /* ---------- Toasts ---------- */
  var toasts = $('#toasts');
  function toast(msg, action) {
    var el = doc.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (action ? '<button type="button">' + esc(action.label) + '</button>' : '');
    while (toasts.children.length >= 2) toasts.removeChild(toasts.firstChild);
    toasts.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); });
    var timer = 0;
    var hide = function () {
      clearTimeout(timer);
      el.classList.add('off');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
    };
    var arm = function () { clearTimeout(timer); timer = setTimeout(hide, 3600); };
    el.addEventListener('pointerenter', function () { clearTimeout(timer); });
    el.addEventListener('pointerleave', arm);
    if (action) {
      $('button', el).addEventListener('click', function () { action.run(); hide(); });
    }
    arm();
  }

  /* ---------- Bottom sheet ---------- */
  var sheet = (function () {
    var dlg = $('#sheet');
    var panel = $('#sheet-panel');
    var scrim = $('#sheet-scrim');
    var body = $('#sheet-body');
    var actions = $('#sheet-actions');
    var grip = $('#sheet-grip');
    var closeBtn = $('#sheet-close');
    var api = { isOpen: false, closing: false, key: null };
    var y = 0;
    var anim = null;
    var pushed = false;
    var returnFocus = null;

    var H = 600;
    var measure = function () { H = panel.offsetHeight || window.innerHeight * 0.8; return H; };
    var height = function () { return H; };
    var paint = function (v) {
      y = v;
      panel.style.transform = 'translate3d(0,' + v.toFixed(2) + 'px,0)';
      scrim.style.opacity = String(Math.max(0, Math.min(1, 1 - v / H)));
    };

    // The iOS sheet curve: steep start, soft landing, and it never passes its end
    // point, so the panel slides up and stops exactly in place. CSS transitions run
    // on the compositor and can be caught mid-flight (see stopAtCurrent).
    var SHEET_CURVE = 'cubic-bezier(0.32, 0.72, 0, 1)';
    function setTransition(ms, curve) {
      var t = ms ? 'transform ' + ms + 'ms ' + curve : 'none';
      panel.style.transition = t;
      scrim.style.transition = ms ? 'opacity ' + ms + 'ms ease' : 'none';
    }
    function stopAtCurrent() {
      if (!anim) return;
      anim.cancel();
      var m = new DOMMatrix(getComputedStyle(panel).transform);
      setTransition(0);
      paint(m.m42);
    }
    function slideTo(to, o) {
      o = o || {};
      stopAtCurrent();
      var ms = o.ms || 500;
      var finished = false;
      var timer = 0;
      var end = function (e) {
        if (finished || (e && (e.target !== panel || e.propertyName !== 'transform'))) return;
        finished = true;
        clearTimeout(timer);
        panel.removeEventListener('transitionend', end);
        anim = null;
        if (o.done) o.done();
      };
      void panel.offsetHeight;                    // commit the start position first
      setTransition(ms, o.curve || SHEET_CURVE);
      panel.addEventListener('transitionend', end);
      timer = setTimeout(end, ms + 120);          // no transitionend if nothing moved
      anim = { cancel: function () { finished = true; clearTimeout(timer); panel.removeEventListener('transitionend', end); anim = null; } };
      paint(to);
    }

    function fill(kind, id) {
      var pathId, r, head = '', track = null;
      if (kind === 'track') {
        track = TRACK[id].track;
        pathId = TRACK[id].path;
        r = RES[track.resource];
        head = '<div class="sheet-head"><p class="sheet-prov">' + esc(track.area) + ' track</p><h2 id="sheet-title" tabindex="-1">' + esc(track.name) + '</h2></div>' +
          '<p class="sheet-track-line">' + esc(track.line) + '</p>' +
          '<div class="sheet-start"><h3>Start here</h3><p class="sheet-prov">' + esc(r.provider) + '</p><h4>' + esc(r.title) + '</h4>' +
          '<div class="sheet-chips">' + fareChip(r) + metaChips(r) + '</div>' + details(r) + '</div>';
        api.res = track.resource;
      } else {
        r = RES[id];
        pathId = PATH_OF[id];
        head = '<div class="sheet-head"><p class="sheet-prov">' + esc(r.provider) + '</p><h2 id="sheet-title" tabindex="-1">' + esc(r.title) + '</h2>' +
          '<div class="sheet-chips">' + fareChip(r) + metaChips(r) + '</div></div>' + details(r);
        api.res = id;
      }
      panel.style.setProperty('--line', 'var(--' + (pathId || 'ai') + ')');
      panel.style.setProperty('--line-ink', 'var(--' + (pathId || 'ai') + '-ink)');
      body.innerHTML = head;
      body.scrollTop = 0;
      var on = isSaved(api.res);
      var cta = r.tag ? 'Visit site' : 'Open course';
      actions.innerHTML =
        '<button class="btn btn-quiet" type="button" data-save="' + esc(api.res) + '" aria-pressed="' + on + '">' + ICON.bookmark + '<span>' + (on ? 'Saved' : 'Save') + '</span></button>' +
        '<a class="btn btn-primary" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + cta + ICON.ext + '</a>';
    }

    function details(r) {
      var fare = r.fare && DATA.fares[r.fare];
      return (fare ? '<p class="sheet-fare">' + esc(fare.long) + '.</p>' : '') +
        '<section class="sheet-sec"><h3>What you learn</h3><ul class="chain">' + r.learn.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>' +
        '<section class="sheet-sec"><h3>How you earn it</h3><p>' + esc(r.earn) + '</p></section>' +
        '<section class="sheet-sec"><h3>Best for</h3><p>' + esc(r.bestFor) + '</p></section>' +
        (r.note ? '<p class="note">' + ICON.info + '<span>' + esc(r.note) + '</span></p>' : '') +
        (r.more ? '<p class="sheet-more"><a class="ext" href="' + esc(r.more.url) + '" target="_blank" rel="noopener">' + esc(r.more.label) + ICON.ext + '</a></p>' : '');
    }

    api.open = function (kind, id, o) {
      o = o || {};
      if (kind === 'res' && !RES[id]) return;
      if (kind === 'track' && !TRACK[id]) return;
      var wasOpen = api.isOpen;
      var wasClosing = api.closing;
      fill(kind, id);
      api.key = kind + ':' + id;
      api.isOpen = true;
      api.closing = false;
      if (o.push) {
        var base = baseHash(current);
        var url = base + '?' + (kind === 'track' ? 't=' : 'r=') + encodeURIComponent(id);
        if (pushed) history.replaceState({ sheet: 1 }, '', url);
        else { history.pushState({ sheet: 1 }, '', url); pushed = true; }
      }
      // Focus moves in only once the panel is on screen: Safari scrolls to bring a
      // focused element into view, and an element still below the screen is exactly
      // what made the sheet overshoot.
      var arrive = function () {
        panel.inert = false;
        resetScroll();
        var title = $('#sheet-title');
        if (title) title.focus({ preventScroll: true });
      };
      if (wasOpen && !wasClosing) { measure(); arrive(); return; }
      if (wasOpen && wasClosing) {                // caught on its way down: slide back up from where it is
        measure();
        slideTo(0, { ms: 400, done: arrive });
        return;
      }

      returnFocus = o.from || doc.activeElement;
      root.classList.add('sheet-open');
      panel.inert = true;                         // nothing inside can take focus while it slides in
      setTransition(0);
      dlg.showModal();
      resetScroll();
      measure();
      paint(H);
      if (calm()) { paint(0); arrive(); return; }
      slideTo(0, { ms: 500, done: arrive });
    };

    api.close = function (o) {
      o = o || {};
      if (!api.isOpen || (api.closing && !o.instant)) return;
      api.closing = true;
      var finish = function () {
        if (anim) anim.cancel();
        setTransition(0);
        panel.inert = false;
        dlg.close();
        root.classList.remove('sheet-open');
        api.isOpen = false;
        api.closing = false;
        api.key = null;
        if (returnFocus && doc.contains(returnFocus) && !o.silent) {
          try { returnFocus.focus({ preventScroll: true }); } catch (e) {}
        }
        returnFocus = null;
      };
      if (!o.fromHistory && !o.silent) {
        if (pushed) { pushed = false; history.back(); }
        else history.replaceState(null, '', baseHash(current));
      } else {
        pushed = false;
      }
      if (o.instant || calm()) { finish(); return; }
      stopAtCurrent();
      // A fling leaves at the finger's speed; a tap on close or the backdrop takes 300ms.
      var left = Math.max(0, H + 24 - y);
      var v = o.velocity || 0;                    // px per second
      var ms = v > 0 ? Math.max(160, Math.min(300, (left / v) * 1000 * 1.6)) : 300;
      slideTo(H + 24, { ms: Math.round(ms), curve: 'cubic-bezier(0.32, 0.72, 0, 1)', done: finish });
    };

    // Dragging: the panel tracks the finger 1:1, then a spring takes over.
    var drag = null;
    var onDown = function (e) {
      if (e.button !== 0 || drag) return;
      if (e.target.closest('button, a')) return;
      stopAtCurrent();
      setTransition(0);
      measure();
      drag = { id: e.pointerId, startY: e.clientY, startPos: y, lastY: e.clientY, lastT: performance.now(), v: 0, moved: false };
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    };
    var onMove = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var now = performance.now();
      var dy = e.clientY - drag.startY;
      var next = drag.startPos + dy;
      if (next < 0) next = 0;                     // the sheet never rises above its place
      if (Math.abs(dy) > 3) drag.moved = true;
      var dt = Math.max(1, now - drag.lastT);
      drag.v = 0.8 * ((e.clientY - drag.lastY) / dt) + 0.2 * drag.v;
      drag.lastY = e.clientY;
      drag.lastT = now;
      panel.classList.add('dragging');
      paint(next);
    };
    var onUp = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var v = drag.v;                              // px per ms
      if (performance.now() - drag.lastT > 80) v = 0; // held still before letting go: no fling
      var moved = drag.moved;
      drag = null;
      panel.classList.remove('dragging');
      if (!moved) return;
      var h = height();
      if (y > h * 0.35 || v > 0.5) {
        api.close({ velocity: v * 1000 });
      } else {
        slideTo(0, { ms: 320 });                  // settle back down, no bounce
      }
    };
    [grip, body].forEach(function (el) {
      el.addEventListener('pointerdown', function (e) {
        if (el === body && !e.target.closest('.sheet-head')) return;
        onDown(e);
      });
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
    });

    scrim.addEventListener('click', function () { api.close(); });
    closeBtn.addEventListener('click', function () { api.close(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); api.close(); });
    // Belt and braces for browsers without overflow: clip: the sheet's outer box must
    // never keep a scroll offset, or the panel sits above the bottom edge.
    function resetScroll() { if (dlg.scrollTop || dlg.scrollLeft) { dlg.scrollTop = 0; dlg.scrollLeft = 0; } }
    dlg.addEventListener('scroll', resetScroll);
    dlg.addEventListener('click', function (e) {
      var s = e.target.closest('[data-save]');
      if (s) toggleSave(s.getAttribute('data-save'), s);
    });
    window.addEventListener('resize', function () { if (api.isOpen && !anim && !drag) { measure(); paint(0); } });
    return api;
  })();

  /* ---------- Top bar, theme, share ---------- */
  var scrolled = false;
  window.addEventListener('scroll', function () {
    var s = window.scrollY > 4;
    if (s !== scrolled) { scrolled = s; top.classList.toggle('is-scrolled', s); }
  }, { passive: true });

  var themeBtn = $('#theme-btn');
  var mql = window.matchMedia('(prefers-color-scheme: dark)');
  function effectiveTheme() {
    var t = root.getAttribute('data-theme');
    return t || (mql.matches ? 'dark' : 'light');
  }
  function syncThemeUi() {
    var t = effectiveTheme();
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var bg = getComputedStyle(doc.body).backgroundColor;
    if (root.getAttribute('data-theme')) {
      $$('meta[name="theme-color"]').forEach(function (m) { m.setAttribute('content', bg); });
    }
  }
  themeBtn.addEventListener('click', function () {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    var apply = function () {
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('bap:theme', next); } catch (e) {}
      syncThemeUi();
    };
    themeBtn.classList.add('spin');
    setTimeout(function () { themeBtn.classList.remove('spin'); }, 420);
    if (doc.startViewTransition && !calm()) {
      root.classList.add('vt-theme');
      var t = doc.startViewTransition(apply);
      t.finished.then(function () { root.classList.remove('vt-theme'); }, function () { root.classList.remove('vt-theme'); });
    } else apply();
  });
  mql.addEventListener && mql.addEventListener('change', syncThemeUi);

  $('#share-btn').addEventListener('click', function () {
    var url = location.href.replace(/\?.*$/, '');
    var data = { title: 'Build a path', text: 'Cybersecurity, AI / Data and Soft skills roadmaps, with every free course and what it really costs.', url: url };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast('Copy the link from the address bar'); });
    } else {
      toast('Copy the link from the address bar');
    }
  });

  /* ---------- Boot ---------- */
  function index(data) {
    DATA = data;
    RES = data.resources;
    PATHS = data.paths;
    PATHS.forEach(function (p) {
      p.stations.forEach(function (s) {
        (s.groups || []).forEach(function (g) { g.items.forEach(function (id) { if (!PATH_OF[id]) PATH_OF[id] = p.id; }); });
        (s.tracks || []).forEach(function (t) {
          TRACK[t.id] = { track: t, path: p.id };
          if (!PATH_OF[t.resource]) PATH_OF[t.resource] = p.id;
        });
      });
      if (p.plan) p.plan.weeks.forEach(function (w) { w.links.forEach(function (id) { if (!PATH_OF[id]) PATH_OF[id] = p.id; }); });
    });
    saved = saved.filter(function (id) { return !!RES[id]; });
  }

  function showError() {
    view.removeAttribute('aria-busy');
    view.innerHTML = '<div class="error"><h1 class="page-title" id="page-h1" tabindex="-1">The board didn’t load</h1>' +
      '<p>Your connection dropped before the timetable arrived. Check the Wi-Fi or mobile data, then try again.</p>' +
      '<button class="btn btn-quiet" type="button" id="retry">Try again</button></div>';
    $('#retry').addEventListener('click', function () {
      view.innerHTML = '<p class="intro" role="status">Loading the departures board…</p>';
      load();
    });
  }

  function load() {
    fetch('data/roadmaps.json', { cache: 'no-cache' })
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (data) {
        index(data);
        updateCount(false);
        syncThemeUi();
        route({ initial: true });
        window.addEventListener('hashchange', function () { route(); });
      })
      .catch(showError);
  }

  load();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
