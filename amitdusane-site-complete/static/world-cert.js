/* Certification-world behaviour. Created 3 December 2026; the rail, spine and
   map arrived the same day, on Amit's call, to match the learning world.

   1  THE LEFT RAIL (partials/certrail.html). A section row toggles its
      lessons rather than navigating. Below 880px the rail is a drawer on the
      header's menu button, closed by the overlay, by Escape, or by choosing a
      lesson.
   2  THE SPINE on the right of a lesson, built here from the lesson's seven
      part headings, with "Official Adobe pages" and the map button. Sticky
      from 1244px; below that a drawer on a quiet floating button. Same rules
      and the same breakpoints as world-learning.js, its own classes.

   The map itself is the site's pocket map (wherefits.html / wherefits.js).
   Screenshot zoom is the site's overlay in figures.js. */
(function () {
  var body = document.body;

  /* ---- 1  the rail ---- */
  var rail = document.getElementById('kRail'),
      veilL = document.getElementById('kOverlay'),
      menu = document.getElementById('siteMenuBtn');
  if (rail) {
    var closeNav = function () { body.classList.remove('knav-open'); };
    if (menu) menu.addEventListener('click', function () { body.classList.toggle('knav-open'); });
    if (veilL) veilL.addEventListener('click', closeNav);
    rail.addEventListener('click', function (ev) {
      var head = ev.target.closest('.k-rail-head');
      if (head) {
        var list = document.getElementById(head.getAttribute('aria-controls'));
        var open = !head.classList.contains('open');
        head.classList.toggle('open', open);
        head.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (list) list.classList.toggle('open', open);
        return;
      }
      if (ev.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.keyCode === 27) closeNav();
    });
    /* Bring the current lesson into view inside the rail, not the page. */
    var act = rail.querySelector('a.active');
    if (act) {
      var top = act.offsetTop - rail.clientHeight / 3;
      if (top > 0) rail.scrollTop = top;
    }
  }

  /* ---- 2  the spine ---- */
  if (!body.classList.contains('k-spine')) return;
  var lesson = document.querySelector('.k-lesson'),
      title = lesson && lesson.querySelector('h1'),
      heads = [].slice.call(document.querySelectorAll('.k-lesson > .cert-body > h2[id]'));
  if (!lesson || !heads.length) return;
  if (title && !title.id) title.id = 'top';

  var spine = document.createElement('aside');
  spine.className = 'k-spine-rail';
  spine.setAttribute('aria-label', 'On this page');

  /* The map, promoted into the spine as in the learning world: green and
     loud, because it carries the reader across the whole exam. */
  var pocket = document.getElementById('wfFab');
  if (pocket) {
    var mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'k-map-btn';
    mapBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13 13 8.5 15.5 11 11 15.5 8.5"/></svg>' +
      '<span><b>See where this fits</b><em>Across the whole exam</em></span>';
    mapBtn.addEventListener('click', function () { closeDrawer(); pocket.click(); });
    spine.appendChild(mapBtn);
  }

  var hd = document.createElement('p');
  hd.className = 'k-spine-h';
  hd.textContent = 'On this page';
  spine.appendChild(hd);

  var ol = document.createElement('ol');
  function addItem(href, text, cls, num) {
    var li = document.createElement('li'), a = document.createElement('a');
    if (cls) li.className = cls;
    a.href = href;
    if (num) { var n = document.createElement('span'); n.className = 'k-sn'; n.textContent = num; a.appendChild(n); }
    a.appendChild(document.createTextNode(text));
    li.appendChild(a);
    ol.appendChild(li);
    return li;
  }
  heads.forEach(function (h) {
    var chip = h.querySelector('.c-n');
    var label = h.textContent.replace(chip ? chip.textContent : '', '').trim();
    addItem('#' + h.id, label, '', chip ? chip.textContent.trim() : '');
  });
  /* The official pages, below a rule: not a part of the lesson, so no number. */
  var off = document.querySelector('.k-official');
  if (off) {
    if (!off.id) off.id = 'official-adobe-pages';
    addItem('#' + off.id, 'Official Adobe pages', 'k-spine-off');
  }
  spine.appendChild(ol);

  /* The next lesson, so the book can be read on without scrolling to the end. */
  var next = document.querySelector('.k-pn .k-next');
  if (next) {
    var nx = document.createElement('a');
    nx.className = 'k-spine-next';
    nx.href = next.getAttribute('href');
    nx.innerHTML = next.innerHTML;
    spine.appendChild(nx);
  }

  lesson.parentNode.appendChild(spine);

  /* ---- drawer below the three-column width ---- */
  var veil = document.createElement('div');
  veil.className = 'k-spine-veil';
  body.appendChild(veil);
  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'k-spine-fab';
  fab.setAttribute('aria-label', 'On this page');
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M4 12h16M4 18h7"/>' +
    '<circle cx="18" cy="6" r="2"/></svg>';
  body.appendChild(fab);

  function openDrawer() { spine.classList.add('open'); veil.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); }
  function closeDrawer() { spine.classList.remove('open'); veil.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); }
  fab.addEventListener('click', function () { spine.classList.contains('open') ? closeDrawer() : openDrawer(); });
  veil.addEventListener('click', closeDrawer);
  spine.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeDrawer(); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' || ev.keyCode === 27) closeDrawer();
  });

  /* ---- scrollspy ---- */
  var items = [].slice.call(ol.children), ticking = false;
  function sync() {
    var mark = window.innerHeight * 0.28, active = -1;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= mark) active = i; else break;
    }
    items.forEach(function (li, i) {
      li.classList.toggle('on', i === active);
      li.classList.toggle('seen', i < active);
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(sync); }
  }, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();
