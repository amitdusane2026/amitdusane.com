/* ===========================================================================
   world-mock.js — the Mock Tests section. 5 December 2026.

   Three pages use it, and each is found by its own root element:
     .mt-start   an exam's start page: asks the Worker for a paper
     #mtRun      the test: one question at a time, the clock, the grid
     #mtResult   the result: score, sections, and the full review

   The attempt lives in this tab's sessionStorage ("mt-attempt"), so a reload
   keeps the test running and closing the tab ends it. When the test is
   marked, the Worker's report replaces it ("mt-report"). Nothing else is kept
   anywhere: no account, no history.

   The Worker holds the bank. This file never sees an answer until the test is
   submitted, and every string from the Worker is set with textContent, never
   as HTML. certifications-plan.md section 3 has the design.
   =========================================================================== */
(function () {
  'use strict';
  var KA = 'mt-attempt', KR = 'mt-report';

  function load(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function save(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: the test still runs */ } }
  function drop(k) { try { sessionStorage.removeItem(k); } catch (e) {} }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function post(api, path, body) {
    return fetch(api.replace(/\/$/, '') + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; });
    });
  }
  var WORDS = ['', 'one', 'two', 'three', 'four', 'five'];
  function chooseLine(n) { return n > 1 ? 'Choose ' + (WORDS[n] || n) + '.' : 'Choose one.'; }
  function clock(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  var GRACE = 2 * 60 * 1000;
  function live(a) { return a && a.token && Date.now() + (a.skew || 0) < a.deadline + GRACE; }

  /* ---------------------------------------------------------------- start */
  var start = document.querySelector('.mt-start');
  if (start) {
    var btn = document.getElementById('mtStart'), msg = document.getElementById('mtMsg');
    var api = start.getAttribute('data-api'), exam = start.getAttribute('data-exam');
    var running = load(KA);
    if (live(running)) {
      msg.textContent = '';
      msg.appendChild(document.createTextNode('A ' + running.exam + ' mock test is already running in this tab. '));
      var cont = el('a', null, 'Go back to it');
      cont.href = start.getAttribute('data-test');
      msg.appendChild(cont);
    }
    if (!api) {
      btn.disabled = true;
      msg.textContent = 'Mock tests are not switched on in this copy of the site yet.';
    }
    btn.addEventListener('click', function () {
      if (live(load(KA)) && !window.confirm('Starting a new test ends the one already running in this tab. Start a new test?')) return;
      btn.disabled = true;
      msg.textContent = 'Preparing your test…';
      var t0 = Date.now();
      post(api, '/start', { exam: exam }).then(function (r) {
        if (r.status !== 200) throw new Error(r.j && r.j.error || 'status ' + r.status);
        var j = r.j, t1 = Date.now();
        save(KA, {
          exam: j.exam, title: start.getAttribute('data-title'), startUrl: location.pathname,
          guide: start.getAttribute('data-guide') || '',
          token: j.token, deadline: j.deadline, skew: j.now - Math.round((t0 + t1) / 2),
          count: j.count, minutes: j.minutes, pass: j.pass, sections: j.sections,
          answers: [], marked: [], cur: 0, q: {}
        });
        drop(KR);
        location.href = start.getAttribute('data-test');
      }).catch(function () {
        btn.disabled = false;
        msg.textContent = 'The test could not start. Check your connection and press Start again.';
      });
    });
  }

  /* ----------------------------------------------------------------- test */
  var run = document.getElementById('mtRun');
  if (run) {
    var A = load(KA), API = run.getAttribute('data-api');
    run.textContent = '';
    if (!live(A)) {
      drop(KA);
      var none = el('div', 'mt-none');
      none.appendChild(el('h1', null, 'No mock test is running'));
      none.appendChild(el('p', null, 'A mock test runs in the browser tab where it was started, and ends when that tab closes or its time runs out.'));
      var go = el('a', 'mt-btn', 'Start a mock test');
      go.href = run.getAttribute('data-home');
      none.appendChild(go);
      run.appendChild(none);
      return;
    }
    if (!A.answers) A.answers = [];
    if (!A.marked) A.marked = [];
    if (!A.q) A.q = {};
    var leaving = false, finishing = false;
    var secName = {};
    (A.sections || []).forEach(function (s) { secName[s.n] = s.name; });

    /* The frame, built once. */
    var bar = el('div', 'mt-bar');
    var h1 = el('h1', 'mt-h1', A.exam + ' mock test');
    var pos = el('span', 'mt-pos');
    var tim = el('span', 'mt-time'); tim.setAttribute('role', 'timer'); tim.setAttribute('aria-label', 'Time left');
    var fin = el('button', 'mt-btn mt-btn-line', 'Finish'); fin.type = 'button';
    var barL = el('div', 'mt-bar-l'); barL.appendChild(h1); barL.appendChild(pos);
    var barR = el('div', 'mt-bar-r'); barR.appendChild(tim); barR.appendChild(fin);
    bar.appendChild(barL); bar.appendChild(barR);

    var qbox = el('div', 'mt-q'); qbox.setAttribute('aria-live', 'polite');
    var nav = el('div', 'mt-qnav');
    var prev = el('button', 'mt-btn mt-btn-line', 'Previous'); prev.type = 'button';
    var mark = el('button', 'mt-btn mt-btn-mark', 'Mark for review'); mark.type = 'button'; mark.setAttribute('aria-pressed', 'false');
    var next = el('button', 'mt-btn', 'Next'); next.type = 'button';
    nav.appendChild(prev); nav.appendChild(mark); nav.appendChild(next);

    var gridWrap = el('section', 'mt-gridwrap');
    var gh = el('h2', 'mt-grid-h', 'All questions');
    var key = el('p', 'mt-key');
    [['is-done', 'Answered'], ['is-marked', 'Marked for review'], ['', 'Not answered']].forEach(function (k) {
      var s = el('span', 'mt-key-i'); var d = el('i', 'mt-cell-dot ' + k[0]); d.setAttribute('aria-hidden', 'true');
      s.appendChild(d); s.appendChild(document.createTextNode(k[1])); key.appendChild(s);
    });
    var grid = el('div', 'mt-grid');
    var cells = [];
    for (var i = 0; i < A.count; i++) {
      var c = el('button', 'mt-cell', String(i + 1)); c.type = 'button';
      c.setAttribute('data-i', i);
      c.addEventListener('click', function () { show(+this.getAttribute('data-i')); });
      cells.push(c); grid.appendChild(c);
    }
    gridWrap.appendChild(gh); gridWrap.appendChild(key); gridWrap.appendChild(grid);

    var confirmBox = el('div', 'mt-confirm'); confirmBox.hidden = true;
    confirmBox.setAttribute('role', 'dialog'); confirmBox.setAttribute('aria-modal', 'false'); confirmBox.setAttribute('aria-labelledby', 'mtConfirmH');

    var status = el('p', 'mt-msg'); status.setAttribute('role', 'status');

    run.appendChild(bar); run.appendChild(confirmBox); run.appendChild(qbox); run.appendChild(status);
    run.appendChild(nav); run.appendChild(gridWrap);

    function persist() { save(KA, A); }
    function answered(i) { return A.answers[i] && A.answers[i].length > 0; }
    function isMarked(i) { return A.marked.indexOf(i) > -1; }
    function paintGrid() {
      cells.forEach(function (c, i) {
        c.classList.toggle('is-done', !!answered(i));
        c.classList.toggle('is-marked', isMarked(i));
        c.classList.toggle('is-cur', i === A.cur);
        var label = 'Question ' + (i + 1) + (answered(i) ? ', answered' : ', not answered') + (isMarked(i) ? ', marked for review' : '');
        c.setAttribute('aria-label', label);
        if (i === A.cur) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current');
      });
    }

    function getQ(i) {
      if (A.q[i]) return Promise.resolve(A.q[i]);
      return post(API, '/question', { token: A.token, i: i }).then(function (r) {
        if (r.status === 410) { submit(true); throw new Error('time'); }
        if (r.status !== 200) throw new Error('status ' + r.status);
        A.q[i] = r.j; persist();
        return r.j;
      });
    }

    function show(i) {
      if (i < 0 || i >= A.count) return;
      A.cur = i; persist();
      pos.textContent = 'Question ' + (i + 1) + ' of ' + A.count;
      prev.disabled = i === 0;
      next.textContent = i === A.count - 1 ? 'Review and finish' : 'Next';
      mark.setAttribute('aria-pressed', String(isMarked(i)));
      mark.textContent = isMarked(i) ? 'Marked for review' : 'Mark for review';
      paintGrid();
      status.textContent = '';
      qbox.classList.add('is-loading');
      getQ(i).then(function (q) {
        if (A.cur !== i) return;
        render(q);
        qbox.classList.remove('is-loading');
        if (i + 1 < A.count) getQ(i + 1).catch(function () {});
      }).catch(function (e) {
        if (e && e.message === 'time') return;
        qbox.classList.remove('is-loading');
        qbox.textContent = '';
        status.textContent = 'This question could not load. Check your connection, then press Next or Previous to try again.';
      });
    }

    function render(q) {
      qbox.textContent = '';
      var meta = el('p', 'mt-qsec', 'Section ' + q.section + (secName[q.section] ? ': ' + secName[q.section] : ''));
      var stem = el('p', 'mt-stem', q.stem); stem.id = 'mtStem';
      var multi = q.choose > 1;
      var fs = el('fieldset', 'mt-opts'); fs.setAttribute('aria-labelledby', 'mtStem');
      var lg = el('legend', 'mt-choose', chooseLine(q.choose));
      fs.appendChild(lg);
      var mine = A.answers[q.i] || [];
      q.options.forEach(function (o, k) {
        var lab = el('label', 'mt-opt');
        var inp = document.createElement('input');
        inp.type = multi ? 'checkbox' : 'radio'; inp.name = 'mtopt'; inp.value = k;
        inp.checked = mine.indexOf(k) > -1;
        lab.classList.toggle('is-on', inp.checked);
        var letter = el('b', 'mt-letter', String.fromCharCode(65 + k));
        var txt = el('span', 'mt-otext', o);
        lab.appendChild(inp); lab.appendChild(letter); lab.appendChild(txt);
        inp.addEventListener('change', function () {
          var picked = [].slice.call(fs.querySelectorAll('input:checked')).map(function (x) { return +x.value; });
          if (multi && picked.length > q.choose) {
            inp.checked = false;
            status.textContent = 'This question takes ' + (WORDS[q.choose] || q.choose) + ' answers. Clear one before picking another.';
            return;
          }
          status.textContent = '';
          A.answers[q.i] = picked.sort(); persist();
          [].forEach.call(fs.querySelectorAll('.mt-opt'), function (l) { l.classList.toggle('is-on', l.querySelector('input').checked); });
          paintGrid();
        });
        fs.appendChild(lab);
      });
      qbox.appendChild(meta); qbox.appendChild(stem); qbox.appendChild(fs);
    }

    prev.addEventListener('click', function () { show(A.cur - 1); });
    next.addEventListener('click', function () { if (A.cur === A.count - 1) askFinish(); else show(A.cur + 1); });
    mark.addEventListener('click', function () {
      var k = A.marked.indexOf(A.cur);
      if (k > -1) A.marked.splice(k, 1); else A.marked.push(A.cur);
      persist(); show(A.cur);
    });
    fin.addEventListener('click', askFinish);

    function askFinish() {
      var done = 0; for (var i = 0; i < A.count; i++) if (answered(i)) done++;
      confirmBox.textContent = '';
      confirmBox.appendChild(el('h2', null, 'Finish the test?')); confirmBox.firstChild.id = 'mtConfirmH';
      var line = 'You have answered ' + done + ' of ' + A.count + ' questions.';
      if (done < A.count) line += ' A question left blank counts as wrong.';
      if (A.marked.length) line += ' ' + A.marked.length + (A.marked.length === 1 ? ' question is' : ' questions are') + ' marked for review.';
      confirmBox.appendChild(el('p', null, line));
      var row = el('div', 'mt-confirm-row');
      var yes = el('button', 'mt-btn', 'Finish and see my result'); yes.type = 'button';
      var no = el('button', 'mt-btn mt-btn-line', 'Keep going'); no.type = 'button';
      yes.addEventListener('click', function () { submit(false); });
      no.addEventListener('click', function () { confirmBox.hidden = true; fin.focus(); });
      row.appendChild(yes); row.appendChild(no); confirmBox.appendChild(row);
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ block: 'nearest' });
      yes.focus();
    }

    function submit(timeUp) {
      if (finishing) return;
      finishing = true;
      clearInterval(timer);
      confirmBox.hidden = true;
      qbox.textContent = '';
      nav.hidden = true; gridWrap.hidden = true; fin.disabled = true;
      status.textContent = timeUp ? 'Time is up. Marking your answers…' : 'Marking your answers…';
      var answers = [];
      for (var i = 0; i < A.count; i++) answers.push(A.answers[i] || []);
      post(API, '/submit', { token: A.token, answers: answers }).then(function (r) {
        if (r.status !== 200) throw new Error('status ' + r.status);
        var rep = r.j;
        rep.title = A.title; rep.startUrl = A.startUrl; rep.guide = A.guide; rep.marked = A.marked.slice();
        rep.timeUp = !!timeUp;
        save(KR, rep);
        drop(KA);
        leaving = true;
        location.replace(run.getAttribute('data-result'));
      }).catch(function () {
        finishing = false;
        status.textContent = '';
        status.appendChild(document.createTextNode('Your answers could not be sent. They are still saved in this tab. '));
        var again = el('button', 'mt-btn', 'Try again'); again.type = 'button';
        again.addEventListener('click', function () { submit(timeUp); });
        status.appendChild(again);
      });
    }

    function tick() {
      var left = A.deadline - (Date.now() + (A.skew || 0));
      tim.textContent = clock(left);
      tim.classList.toggle('is-low', left <= 5 * 60 * 1000);
      if (left <= 0) submit(true);
    }
    var timer = setInterval(tick, 1000);
    tick();

    window.addEventListener('beforeunload', function (e) {
      if (leaving || finishing) return;
      e.preventDefault(); e.returnValue = '';
    });
    document.addEventListener('keydown', function (e) {
      /* Arrows inside the options move between them, as a radio group should. */
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (finishing || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' && A.cur < A.count - 1) show(A.cur + 1);
      if (e.key === 'ArrowLeft' && A.cur > 0) show(A.cur - 1);
    });

    if (!finishing) show(Math.min(A.cur || 0, A.count - 1));
  }

  /* --------------------------------------------------------------- result */
  var res = document.getElementById('mtResult');
  if (res) {
    var R = load(KR);
    res.textContent = '';
    var home = res.getAttribute('data-home');
    if (!R || !R.items) {
      var n0 = el('div', 'mt-none');
      n0.appendChild(el('h1', null, 'No result to show'));
      n0.appendChild(el('p', null, 'A result is kept only in the browser tab where the test was taken, and goes when that tab closes.'));
      var g0 = el('a', 'mt-btn', 'Start a mock test'); g0.href = home;
      n0.appendChild(g0);
      res.appendChild(n0);
      return;
    }
    var marked = R.marked || [];
    var pct = R.count ? Math.round(100 * R.correct / R.count) : 0;

    var head = el('header', 'k-head mt-rhead');
    var crumb = el('p', 'crumb');
    var ch = el('a', null, 'Mock Tests'); ch.href = home; crumb.appendChild(ch);
    crumb.appendChild(document.createTextNode(' › ' + R.exam + ' result'));
    head.appendChild(crumb);
    head.appendChild(el('p', 'k-eyebrow', 'Mock test result · ' + R.exam));
    head.appendChild(el('h1', null, R.passed ? 'You passed this mock test' : 'Not a pass this time'));
    head.appendChild(el('p', 'k-lead', (R.title ? R.title + '. ' : '') + R.correct + ' of ' + R.count + ' correct, and the pass mark is ' + R.pass + '.'));
    res.appendChild(head);

    var card = el('div', 'mt-score ' + (R.passed ? 'is-pass' : 'is-fail'));
    function tile(label, big, small) {
      var t = el('div', 'mt-tile'); t.appendChild(el('span', 'mt-tile-l', label)); t.appendChild(el('b', null, big));
      if (small) t.appendChild(el('span', 'mt-tile-s', small)); return t;
    }
    card.appendChild(tile('Score', R.correct + ' / ' + R.count, pct + '%'));
    card.appendChild(tile('Result', R.passed ? 'Pass' : 'Fail', 'Pass mark ' + R.pass));
    var took = Math.max(0, Math.min(R.finished, R.started + R.minutes * 60000) - R.started);
    card.appendChild(tile('Time taken', Math.round(took / 60000) + ' min', 'of ' + R.minutes));
    res.appendChild(card);
    var when = new Date(R.finished);
    var whenTxt = when.toLocaleString(undefined, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    var meta = 'Taken ' + whenTxt + '.';
    if (R.timeUp || R.late) meta += ' The time ran out, so the test was marked with the answers given by then.';
    res.appendChild(el('p', 'mt-when', meta));

    var acts = el('div', 'mt-acts');
    var pr = el('button', 'mt-btn', 'Download scorecard'); pr.type = 'button';
    pr.title = 'Opens your browser’s print window. Choose Save as PDF.';
    pr.addEventListener('click', function () { window.print(); });
    acts.appendChild(pr);
    if (R.startUrl) { var ag = el('a', 'mt-btn mt-btn-line', 'Take another ' + R.exam + ' test'); ag.href = R.startUrl; acts.appendChild(ag); }
    if (R.guide) { var gd = el('a', 'mt-btn mt-btn-line', 'Open the study guide'); gd.href = R.guide; acts.appendChild(gd); }
    res.appendChild(acts);

    /* Score per section. */
    var ss = el('section', 'mt-secs'); ss.setAttribute('aria-labelledby', 'mtSecsH');
    var sh = el('h2', null, 'Score by exam section'); sh.id = 'mtSecsH'; ss.appendChild(sh);
    var ol = el('ol', 'mt-sec-list');
    (R.sections || []).forEach(function (s) {
      var p = s.total ? Math.round(100 * s.correct / s.total) : 0;
      var li = el('li');
      li.appendChild(el('span', 'k-wn', 'Section ' + s.n));
      li.appendChild(el('span', 'k-wname', s.name));
      var b = el('span', 'k-wbar'); var bi = el('i'); bi.style.width = p + '%'; b.appendChild(bi); li.appendChild(b);
      li.appendChild(el('span', 'mt-sec-n', s.correct + ' / ' + s.total));
      ol.appendChild(li);
    });
    ss.appendChild(ol);
    res.appendChild(ss);

    /* The review. */
    var rv = el('section', 'mt-review'); rv.setAttribute('aria-labelledby', 'mtRevH');
    var rh = el('h2', null, 'Every question, with the answers'); rh.id = 'mtRevH'; rv.appendChild(rh);
    var groups = {
      all: function () { return true; },
      wrong: function (it) { return !it.ok && it.picked && it.picked.length; },
      blank: function (it) { return !it.picked || !it.picked.length; },
      marked: function (it) { return marked.indexOf(it.i) > -1; },
      right: function (it) { return it.ok; }
    };
    var names = { all: 'All', wrong: 'Wrong', blank: 'Not answered', marked: 'Marked', right: 'Correct' };
    var filt = el('div', 'mt-filter'); filt.setAttribute('role', 'group'); filt.setAttribute('aria-label', 'Show questions');
    var list = el('div', 'mt-items');
    var arts = [];
    Object.keys(groups).forEach(function (g) {
      var count = R.items.filter(groups[g]).length;
      if (!count && g !== 'all') return;
      var fb = el('button', 'mt-fbtn', names[g] + ' (' + count + ')'); fb.type = 'button';
      fb.setAttribute('aria-pressed', g === 'all' ? 'true' : 'false');
      fb.addEventListener('click', function () {
        [].forEach.call(filt.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        fb.setAttribute('aria-pressed', 'true');
        arts.forEach(function (a) { a.node.classList.toggle('is-off', !groups[g](a.it)); });
      });
      filt.appendChild(fb);
    });
    rv.appendChild(filt);

    R.items.forEach(function (it) {
      var blank = !it.picked || !it.picked.length;
      var a = el('article', 'mt-item ' + (it.ok ? 'is-ok' : blank ? 'is-blank' : 'is-bad'));
      var top = el('p', 'mt-item-top');
      top.appendChild(el('b', null, 'Question ' + (it.i + 1)));
      top.appendChild(el('span', 'mt-item-sec', 'Section ' + it.section + (secOf(it.section) ? ': ' + secOf(it.section) : '')));
      top.appendChild(el('span', 'mt-verdict', it.ok ? 'Correct' : blank ? 'Not answered' : 'Wrong'));
      if (marked.indexOf(it.i) > -1) top.appendChild(el('span', 'mt-flag', 'Marked'));
      a.appendChild(top);
      a.appendChild(el('p', 'mt-stem', it.stem));
      a.appendChild(el('p', 'mt-choose', chooseLine(it.choose)));
      var ul = el('ol', 'mt-ropts');
      it.options.forEach(function (o, k) {
        var isC = it.correct.indexOf(k) > -1, isP = (it.picked || []).indexOf(k) > -1;
        var li = el('li', 'mt-ropt' + (isC ? ' is-correct' : '') + (isP ? ' is-picked' : '') + (isP && !isC ? ' is-wrongpick' : ''));
        li.appendChild(el('b', 'mt-letter', String.fromCharCode(65 + k)));
        var body = el('div', 'mt-ropt-b');
        body.appendChild(el('span', 'mt-otext', o));
        var tags = el('span', 'mt-tags');
        if (isC) tags.appendChild(el('span', 'mt-tag mt-tag-c', 'Correct answer'));
        if (isP) tags.appendChild(el('span', 'mt-tag mt-tag-p', 'Your answer'));
        if (tags.childNodes.length) body.appendChild(tags);
        var why = it.whyWrong && it.whyWrong[k];
        if (!isC && why) body.appendChild(el('span', 'mt-whynot', why));
        li.appendChild(body);
        ul.appendChild(li);
      });
      a.appendChild(ul);
      if (it.explanation) {
        var ex = el('div', 'mt-why');
        ex.appendChild(el('b', null, 'Why'));
        ex.appendChild(el('p', null, it.explanation));
        a.appendChild(ex);
      }
      list.appendChild(a);
      arts.push({ node: a, it: it });
    });
    rv.appendChild(list);
    res.appendChild(rv);

    function secOf(n) {
      for (var i = 0; i < (R.sections || []).length; i++) if (String(R.sections[i].n) === String(n)) return R.sections[i].name;
      return '';
    }
  }
})();
