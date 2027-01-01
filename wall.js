// The walls in the Den: records (music.js) and posters (watching.js) hang on the inside of a sphere,
// with a sheet beside them for the one you open. Each script calls denWall() with what goes on its wall.
(function () {
  var den = document.querySelector('.den'), blank = document.querySelector('[data-collection]');
  if (!den || !blank || !blank.showModal) return;
  blank.remove();
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  // o.root: the part of the Den it belongs to, and the start of its addresses
  // o.groups: { id, name, note, items } or, for plain names that lead elsewhere, { id, name, note, links: [[name, address]] }
  // o.art, o.by, o.facts and o.link draw one item; o.words are the labels for screen readers
  // o.wide, o.tall, o.gapX, o.gapY, o.least and o.round shape the wall (see layout below)
  function denWall(o) {
  var opener = document.querySelector('[data-collection-open="' + o.root + '"]');
  if (!opener) return;
  var box = blank.cloneNode(true), groups = o.groups;
  var $ = function (k) { return box.querySelector('[data-mc="' + k + '"]'); };
  box.dataset.collection = o.root; box.setAttribute('aria-label', o.title); box.querySelector('h2').textContent = o.title;
  $('names').setAttribute('aria-label', o.words.groups); box.querySelector('.mc-sheet').setAttribute('aria-label', o.words.sheet);
  $('close').setAttribute('aria-label', o.words.close); $('prev').setAttribute('aria-label', o.words.prev); $('next').setAttribute('aria-label', o.words.next);
  if (!o.spins) { var still = make('div', 'mc-art'); still.dataset.mc = 'art'; $('art').replaceWith(still); }
  den.append(box); opener.hidden = false;
  var grid = box.querySelector('.mc-wall'), space = box.querySelector('.mc-space'), sheet = box.querySelector('.mc-sheet'), others = box.querySelector('.mc-more');
  var group = groups[0], current = -1, built = null, items = [], showName;
  groups.forEach(function (g) {
    var l = make('a', '', g.name); l.href = '#' + o.root + '/' + g.id; $('names').append(l);
    if (!g.links) return;
    others.setAttribute('aria-label', g.name);
    g.links.forEach(function (x) { var li = make('li'), a = make('a', '', x[0]); a.href = x[1]; a.target = '_blank'; a.rel = 'noopener'; li.append(a); others.append(li); });
  });

  function build() {
    if (built === group) return; built = group; items = group.items; current = -1; grid.replaceChildren();
    $('note').textContent = group.note;
    var here;
    others.hidden = !group.links; space.hidden = !others.hidden;
    [].forEach.call($('names').children, function (l, i) { if (groups[i] === group) { l.setAttribute('aria-current', 'true'); here = l; } else l.removeAttribute('aria-current'); });
    showName = function () { var n = $('names'); n.scrollLeft = here.offsetLeft - (n.clientWidth - here.offsetWidth) / 2; };
    items.forEach(function (it, i) {
      var li = make('li'), b = make('button', 'mc-tile');
      b.type = 'button';
      var pop = make('span', 'mc-pop'), tag = make('span', 'mc-tag');
      tag.append(make('span', 'mc-name', it.title), make('span', 'mc-code', it.code)); pop.append(o.art(it, group), tag); b.append(pop);
      b.addEventListener('click', function () { go(it.id); });
      li.append(b); grid.append(li);
    });
  }
  // The wall is the inside of a sphere. Everything is measured in item widths, projected by hand,
  // then scaled by k so the whole wall fits the space. Hovered items come forward, flat, at twice their size.
  // WIDE is the part of the width that the sleeve or poster covers (a record sticks out of its sleeve).
  var WIDE = o.wide, TALL = o.tall;
  grid.style.setProperty('--tall', TALL);
  function plan(cols, W, H, GAP_X, GAP_Y) {
    var BEND = W < 700 ? .46 : .74, n = items.length, rows = Math.ceil(n / cols), counts = [], spots = [], i, j;
    for (i = 0; i < rows; i++) counts.push(Math.floor(n / rows));
    // spare items go to the middle rows first
    var order = counts.map(function (_, k) { return k; }).sort(function (a, b) { return Math.abs(a - (rows - 1) / 2) - Math.abs(b - (rows - 1) / 2); });
    for (i = 0; i < n % rows; i++) counts[order[i]]++;
    var wide = Math.max.apply(null, counts), R = Math.max((wide - 1) * GAP_X / 2 / BEND, (rows - 1) * GAP_Y / 2 / BEND, o.round || 0), P = R * 1.15, bx = 0, by = 0, deep = 0;
    for (i = 0; i < rows; i++) for (j = 0; j < counts[i]; j++) {
      var t = (j - (counts[i] - 1) / 2) * GAP_X / R, f = (i - (rows - 1) / 2) * GAP_Y / R;
      var s = { t: t, f: f, x: R * Math.sin(t) * Math.cos(f), y: R * Math.sin(f), z: R - R * Math.cos(t) * Math.cos(f) };
      var xs = [], ys = [];
      [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5], [WIDE - .5, -.5], [WIDE - .5, .5]].forEach(function (q, corner) {
        var u = q[0], v = q[1] * TALL, z1 = v * Math.sin(f), y1 = v * Math.cos(f), x = s.x + u * Math.cos(t) - z1 * Math.sin(t), z = s.z + u * Math.sin(t) + z1 * Math.cos(t), m = P / (P - z);
        if (corner % 2 === 0 && corner < 4 || corner > 3) { xs.push(x * m); ys.push((s.y + y1) * m); }
        bx = Math.max(bx, Math.abs(x * m)); by = Math.max(by, Math.abs((s.y + y1) * m)); deep = Math.max(deep, z);
      });
      // how big the item looks where it hangs, so that twice that size is a true 2x
      s.m = Math.max((Math.max.apply(null, xs) - Math.min.apply(null, xs)) / WIDE, (Math.max.apply(null, ys) - Math.min.apply(null, ys)) / TALL);
      spots.push(s);
    }
    return { spots: spots, cols: cols, gx: GAP_X, gy: GAP_Y, R: R, P: P, deep: deep, k: Math.min((W - 40) / 2 / bx, (H - 36) / 2 / by) };
  }
  function layout() {
    var W = space.clientWidth, H = space.clientHeight, best = null;
    if (!W || !H || !items.length) return;
    for (var c = 2; c <= items.length; c++) { var p = plan(c, W, H, o.gapX[0], o.gapY[0]); if (!best || p.k > best.k) best = p; }
    // then spread out into whatever space is left without shrinking anything
    var full = best.k * .96, g, wider;
    for (g = o.gapY[1]; g > o.gapY[0]; g -= .03) { wider = plan(best.cols, W, H, best.gx, g); if (wider.k >= full) { best = wider; break; } }
    for (g = o.gapX[1]; g > o.gapX[0]; g -= .03) { wider = plan(best.cols, W, H, g, best.gy); if (wider.k >= full) { best = wider; break; } }
    // A wall of few items has big ones: shrink it a little so that twice the size still fits, and on very
    // short screens let them grow a bit less than twice. 48 is the height of a name tag.
    var room = Math.min.apply(null, best.spots.map(function (s) { return Math.min((W - 36) / (2 * s.m), (H - 74) / (2 * s.m * TALL)); }));
    best.k = Math.max(Math.min(best.k, room), best.k * o.least);
    best.spots.forEach(function (s) { s.big = Math.min(2 * s.m, (W - 36) / best.k, (H - 74) / (best.k * TALL)); });
    var k = best.k, P = best.P, R = best.R, px = function (v) { return (v * k).toFixed(2) + 'px'; }, rad = function (v) { return v.toFixed(4) + 'rad'; };
    space.style.perspective = px(P); grid.style.setProperty('--w', px(1));
    var near = Math.min(best.deep + .3, P * .6), mt = P / (P - near);
    best.spots.forEach(function (s, i) { grid.children[i].style.setProperty('--px', (1 / s.big).toFixed(4) + 'px'); });
    var tags = best.spots.map(function (s, i) { return (grid.children[i].querySelector('.mc-tag').offsetHeight + 1) * s.big + 12; });
    best.spots.forEach(function (s, i) {
      var li = grid.children[i], m = P / (P - s.z), big = s.big;
      var hw = big * k / 2, hh = big * k * TALL / 2, tag = tags[i];
      var lim = function (v, lo, hi) { return lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)); };
      var sx = lim(s.x * m * k, hw - W / 2 + 16, W / 2 - hw - 16), sy = lim(s.y * m * k, hh - H / 2 + 14, H / 2 - hh - tag - 10);
      li.style.transform = 'translate3d(' + px(s.x) + ',' + px(s.y) + ',' + px(s.z) + ') rotateY(' + rad(-s.t) + ') rotateX(' + rad(s.f) + ')';
      li.style.setProperty('--pop', 'rotateX(' + rad(-s.f) + ') rotateY(' + rad(s.t) + ') translate3d(' + (sx / mt - s.x * k).toFixed(2) + 'px,' + (sy / mt - s.y * k).toFixed(2) + 'px,' + px(near - s.z) + ') scale(' + (big / mt).toFixed(4) + ')');
    });
    // Lines of the sphere behind the items, drawn with the same projection
    var path = '', line = function (at) {
      var on = false;
      for (var q = -1.3; q <= 1.3; q += .05) {
        var a = at(q), z = R - R * Math.cos(a[0]) * Math.cos(a[1]), m = P / (P - z);
        if (z > P * .82) { on = false; continue; }
        path += (on ? 'L' : 'M') + (W / 2 + R * Math.sin(a[0]) * Math.cos(a[1]) * m * k).toFixed(1) + ' ' + (H / 2 + R * Math.sin(a[1]) * m * k).toFixed(1); on = true;
      }
    };
    for (var n = -9; n <= 9; n++) { (function (n) {
      var a = (n + .5) * best.gx / R, b = (n + .5) * best.gy / R;
      if (Math.abs(a) < 1.25) line(function (q) { return [a, q]; });
      if (Math.abs(b) < 1.25) line(function (q) { return [q, b]; });
    })(n); }
    box.querySelector('.mc-lines path').setAttribute('d', path);
  }
  if (window.ResizeObserver) new ResizeObserver(layout).observe(space); else window.addEventListener('resize', layout);
  // The wall leans a little towards the pointer
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    var asked = 0;
    space.addEventListener('pointermove', function (e) {
      if (asked) return;
      asked = requestAnimationFrame(function () {
        asked = 0; var b = space.getBoundingClientRect();
        grid.style.transform = 'rotateY(' + ((e.clientX - b.left) / b.width - .5) * 5 + 'deg) rotateX(' + (.5 - (e.clientY - b.top) / b.height) * 4 + 'deg)';
      });
    });
    space.addEventListener('pointerleave', function () { grid.style.transform = ''; });
  }

  function tile(i) { return grid.children[i] && grid.children[i].firstChild; }

  // Addresses: #music/drake is the grid and #music/drake/views is one object
  function path(id) { return '#' + o.root + '/' + group.id + (id ? '/' + id : ''); }
  function go(id) { history.pushState(null, '', path(id)); sync(true); }
  function leave() { history.pushState(null, '', '#' + o.root); sync(true); }

  function sync(focus) {
    var p = location.hash.slice(1).split('/'), who = p[0] === o.root && groups.find(function (a) { return a.id === p[1]; }), was = current, changed = who && who !== built;
    if (!who) {
      if (box.open) { box.close(); if (focus) opener.focus(); }
      // another wall may be open by now, so look before uncovering the page
      var any = !!document.querySelector('.mc[open]');
      den.classList.toggle('is-covered', any); document.documentElement.classList.toggle('mc-open', any); current = -1; return;
    }
    group = who; if (changed) was = -1;
    build();
    if (!box.open) { box.showModal(); box.focus(); document.documentElement.classList.add('mc-open'); den.classList.add('is-covered'); layout(); }
    else if (changed) layout();
    current = items.findIndex(function (it) { return it.id === p[2]; });
    box.classList.toggle('is-detail', current >= 0);
    sheet.hidden = current < 0;
    if (changed || was < 0 !== current < 0) showName();
    [].forEach.call(grid.children, function (li, i) { li.firstChild.classList.toggle('is-on', i === current); if (i === current) li.firstChild.setAttribute('aria-current', 'true'); else li.firstChild.removeAttribute('aria-current'); });
    if (current < 0) { if (was >= 0 && tile(was)) tile(was).focus({ preventScroll: true }); return; }
    var it = items[current];
    $('code').textContent = it.code; $('title').textContent = it.title; $('text').textContent = it.text;
    $('art').replaceChildren(o.art(it, group)); if (o.spins) spin(true);
    $('by').textContent = o.by(it, group);
    $('facts').replaceChildren.apply($('facts'), o.facts(it).reduce(function (all, f) { return all.concat(make('dt', '', f[0]), make('dd', '', f[1])); }, []));
    var out = o.link(it, group); $('link').textContent = out[0]; $('link').href = out[1];
    $('share').textContent = 'Share';
    sheet.scrollTop = 0;
    if (was < 0) $('title').focus({ preventScroll: true });
  }
  function spin(on) {
    $('art').classList.toggle('is-still', !on);
    $('art').setAttribute('aria-label', items[current].title + ' on vinyl. ' + (on ? 'Stop the record' : 'Spin the record'));
  }
  function turn(by) { history.replaceState(null, '', path(items[(current + by + items.length) % items.length].id)); sync(true); }

  opener.addEventListener('click', function () { go(); });
  $('close-all').addEventListener('click', leave);
  $('close').addEventListener('click', function () { go(); });
  if (o.spins) $('art').addEventListener('click', function () { spin(this.classList.contains('is-still')); });
  $('prev').addEventListener('click', function () { turn(-1); });
  $('next').addEventListener('click', function () { turn(1); });
  $('share').parentNode.addEventListener('click', function () {
    var url = location.href, title = items[current].title + ' · Duke’s Den';
    var said = function (t) { $('share').textContent = t; };
    if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: title, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { said('Link copied'); }, function () { said('Copy the address above'); });
  });
  box.addEventListener('cancel', function (e) { e.preventDefault(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (current >= 0) go(); else leave(); }
    else if (current >= 0 && e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
    else if (current >= 0 && e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
  });
  window.addEventListener('popstate', function () { sync(false); });
  sync(false);
  }
  denWall.make = make;
  window.denWall = denWall;
})();
