/* ============================================================================
   CONSENT, added 10 December 2026. Global: every page loads it.

   Google Analytics is not fetched until the reader accepts. head.html defines
   window.adLoadAnalytics (only on amitdusane.com) and runs it on page load
   when an earlier visit stored "granted". This file asks the question and
   stores the answer.

   - The choice lives in localStorage "site-consent": "granted" or "denied".
     Not a cookie, and it is never sent anywhere.
   - No choice yet: a bar at the foot of the screen, Accept and Decline at the
     same size, because declining has to be as easy as accepting. Ignoring the
     bar is a decline in effect: nothing loads.
   - The question is about Google Analytics only. The page counter in head.html
     runs whatever the reader answers, so nothing here may say "nothing is
     collected" (26 December 2026).
   - The bar never covers content: the body gets bottom padding equal to its
     height, and the Ask Amit bar waits until the question is answered.
   - The privacy page carries an element with data-consent-controls; this file
     fills it with the current choice and a button to change it. Turning
     analytics off deletes the Google Analytics cookies and reloads, so the
     page in front of the reader really is untracked.
   - On staging and locally the bar shows too, so it can be reviewed, but
     adLoadAnalytics does not exist there and Accept loads nothing.
   ============================================================================ */
(function () {
  var KEY = 'site-consent';
  var PRIVACY = '/privacy/';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: asked again next visit */ } }
  function load() { if (typeof window.adLoadAnalytics === 'function') window.adLoadAnalytics(); }

  /* Google Analytics sets _ga and _ga_<id> on the site's top domain. Clear
     both the host and the domain forms, since either may hold them. */
  function clearGaCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga/.test(name)) return;
      ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  function choose(v) {
    set(v);
    closeBar();
    if (v === 'granted') load();
    renderControls();
  }

  var bar = null;
  function fit() {
    if (!bar) return;
    document.body.style.setProperty('--consent-h', bar.offsetHeight + 'px');
  }
  function closeBar() {
    if (!bar) return;
    bar.remove();
    bar = null;
    document.body.classList.remove('consent-open');
    document.body.style.removeProperty('--consent-h');
    window.removeEventListener('resize', fit);
  }
  function openBar() {
    bar = document.createElement('div');
    bar.className = 'consent-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Analytics consent');
    bar.setAttribute('data-nosnippet', '');
    bar.innerHTML =
      '<p class="consent-text">This site uses Google Analytics cookies to see which pages help readers. ' +
      'Is that okay? <a href="' + PRIVACY + '">Privacy and cookies</a></p>' +
      '<div class="consent-btns">' +
      '<button type="button" class="consent-btn" data-v="denied">Decline</button>' +
      '<button type="button" class="consent-btn" data-v="granted">Accept</button>' +
      '</div>';
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]');
      if (b) choose(b.getAttribute('data-v'));
    });
    document.body.appendChild(bar);
    document.body.classList.add('consent-open');
    fit();
    window.addEventListener('resize', fit);
  }

  /* The privacy page's own controls: what is chosen now, and the way back. */
  function renderControls() {
    var box = document.querySelector('[data-consent-controls]');
    if (!box) return;
    var v = get();
    var state = v === 'granted' ? 'You have allowed Google Analytics on this site.'
      : v === 'denied' ? 'You have declined Google Analytics cookies.'
      : 'You have not chosen yet, so Google Analytics is off.';
    box.innerHTML = '<p class="consent-state">' + state + '</p>' +
      '<div class="consent-btns">' +
      (v === 'granted'
        ? '<button type="button" class="consent-btn" data-set="denied">Turn analytics off</button>'
        : '<button type="button" class="consent-btn" data-set="granted">Allow analytics</button>') +
      '</div>';
    box.querySelector('button').addEventListener('click', function (e) {
      var to = e.currentTarget.getAttribute('data-set');
      if (to === 'denied') {
        set('denied');
        clearGaCookies();
        location.reload();      /* the tag already on this page stops only when the page goes */
      } else {
        choose('granted');
      }
    });
  }

  var v = get();
  if (v !== 'granted' && v !== 'denied') openBar();
  renderControls();
})();
