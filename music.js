// The music collection in the Den: every album is a vinyl. Covers live in assets/music/<artist>/<album>.webp
(function () {
  // One line per album: picture name, title, date, type, guest, text, the record label's [background, ink],
  // and a special look for the record if it has one ('ice' or 'diamond').
  // No label colours means there is no cover yet: the sleeve shows the title instead.
  var ARTISTS = [{
    id: 'drake', code: 'DRK', name: 'Drake', note: 'My favourite artist of all time. I love every album.',
    albums: [
      ['so-far-gone', 'So Far Gone', '2009-02-13', 'Mixtape', '', 'The mixtape that broke through. “Best I Ever Had” is on it.', ['#D91F2A', '#FFFFFF']],
      ['thank-me-later', 'Thank Me Later', '2010-06-15', 'Album', '', 'Drake’s first studio album. “Over” and “Find Your Love” are both on it.', ['#D93A2B', '#FFFFFF']],
      ['take-care', 'Take Care', '2011-11-15', 'Album', '', 'It won the Grammy for Best Rap Album. “Headlines” and “Marvins Room” are both on it.', ['#C79A52', '#17120A']],
      ['nothing-was-the-same', 'Nothing Was the Same', '2013-09-24', 'Album', '', '“Started From the Bottom” and “Hold On, We’re Going Home” are both on it.', ['#2C8FDB', '#FFFFFF']],
      ['if-youre-reading-this', 'If You’re Reading This It’s Too Late', '2015-02-13', 'Mixtape', '', 'It came out as a surprise, with no warning at all. “Energy” and “Know Yourself” are both on it.', ['#F1F0EC', '#17181A']],
      ['what-a-time', 'What a Time to Be Alive', '2015-09-20', 'Mixtape', 'Future', 'Made with Future. “Jumpman” is on it.', ['#F5F7FA', '#17181A'], 'diamond'],
      ['views', 'Views', '2016-04-29', 'Album', '', 'First called Views From the 6, after Toronto, where Drake is from. “One Dance” and “Hotline Bling” are both on it.', ['#8B979C', '#11161A']],
      ['more-life', 'More Life', '2017-03-18', 'Playlist', '', 'Drake called this one a playlist instead of an album. “Passionfruit” is on it.', ['#1566B0', '#FFFFFF']],
      ['scorpion', 'Scorpion', '2018-06-29', 'Double album', '', 'Two sides, one mostly rap and one mostly R&B. “God’s Plan” and “In My Feelings” are both on it.', ['#8E8E8C', '#111214']],
      ['care-package', 'Care Package', '2019-08-02', 'Compilation', '', 'Older songs that never had an album to live on, all in one place.', ['#AFC3D2', '#0E1318']],
      ['dark-lane-demo-tapes', 'Dark Lane Demo Tapes', '2020-05-01', 'Mixtape', '', 'Loose songs and leaks, gathered up. “Toosie Slide” is on this one.', ['#8C8428', '#12140A']],
      ['certified-lover-boy', 'Certified Lover Boy', '2021-09-03', 'Album', '', '“Champagne Poetry” and “Way 2 Sexy” are both on it.', ['#A24DB8', '#FFFFFF']],
      ['honestly-nevermind', 'Honestly, Nevermind', '2022-06-17', 'Album', '', 'The one that went to the dance floor: house beats and very little rapping.', ['#8FC3D6', '#14161A']],
      ['her-loss', 'Her Loss', '2022-11-04', 'Album', '21 Savage', 'Made with 21 Savage. “Rich Flex” is on it.', ['#B79DB3', '#1B1220']],
      ['for-all-the-dogs', 'For All the Dogs', '2023-10-06', 'Album', '', 'Drake’s son drew the cover. “First Person Shooter” with J. Cole is on it.', ['#E2E2DE', '#B3261E']],
      ['some-sexy-songs-4-u', '$ome $exy $ongs 4 U', '2025-02-14', 'Album', 'PartyNextDoor', 'Made with PartyNextDoor, and out on Valentine’s Day. “Nokia” is on it.', ['#E8432E', '#FFFFFF']],
      ['iceman', 'Iceman', '2026-05-15', 'Album', '', 'A giant ice sculpture in Toronto helped announce it. On the cover, the bracelet spells out the name.', ['#F2FAFD', '#143848'], 'ice'],
      ['maid-of-honour', 'Maid of Honour', '2026-05-15', 'Album', '', 'The club one, full of house and dance. It came out on the same day as Iceman and Habibti.', ['#D3BDB8', '#2B2224']],
      ['habibti', 'Habibti (FOMO)', '2026-10', 'Deluxe album', '', 'Habibti is Arabic for “my love”. The R&B album came out in May, and the FOMO version added four new songs. Don Toliver is on two of them.', ['#E9D6AF', '#2A2320']]
    ]
  }, {
    id: 'burna-boy', code: 'BRN', name: 'Burna Boy', note: '7 records, 2015 to 2025',
    albums: [
      ['on-a-spaceship', 'On a Spaceship', '2015-11-25', 'Album', '', 'Burna Boy’s second studio album. “Soke” is on it.', ['#4A4C50', '#FFFFFF']],
      ['outside', 'Outside', '2018-01-26', 'Album', '', '“Ye” and “Heaven’s Gate” with Lily Allen are both on it.', ['#0E0E10', '#F7C531']],
      ['african-giant', 'African Giant', '2019-07-26', 'Album', '', 'The cover is based on Nigeria’s first 10 naira note. “On the Low” and “Killin Dem” are both on it.', ['#D8CFB8', '#7A2F1E']],
      ['twice-as-tall', 'Twice as Tall', '2020-08-14', 'Album', '', 'It won the Grammy for Best Global Music Album. “Wonderful” and “Real Life” are both on it.', ['#D98A2B', '#1A1206']],
      ['love-damini', 'Love, Damini', '2022-07-08', 'Album', '', 'Damini is Burna Boy’s own first name. “Last Last” and “For My Hand” are both on it.', ['#9E1B1E', '#FFFFFF']],
      ['i-told-them', 'I Told Them…', '2023-08-25', 'Album', '', '“Sittin’ on Top of the World” and “Cheat on Me” with Dave are both on it.', ['#1F6FAE', '#FFFFFF']],
      ['no-sign-of-weakness', 'No Sign of Weakness', '2025-07-11', 'Album', '', '“TaTaTa” with Travis Scott and “Sweet Love” are both on it.', ['#123A2A', '#FFFFFF']]
    ]
  }, {
    id: 'juice-wrld', code: 'JCE', name: 'Juice WRLD', note: '4 records, 2018 to 2021',
    albums: [
      ['goodbye-and-good-riddance', 'Goodbye & Good Riddance', '2018-05-23', 'Album', '', 'Juice WRLD’s first studio album. “Lucid Dreams” and “All Girls Are the Same” are both on it.', ['#2A8FC4', '#0C1418']],
      ['death-race-for-love', 'Death Race for Love', '2019-03-08', 'Album', '', 'The title and the cover come from the PlayStation game Twisted Metal. “Robbery” is on it.', ['#A92E1A', '#FFFFFF']],
      ['legends-never-die', 'Legends Never Die', '2020-07-10', 'Album', '', 'The first album to come out after Juice WRLD passed away. “Come & Go” and “Life’s a Mess” are both on it.', ['#E0709A', '#1B0A12']],
      ['fighting-demons', 'Fighting Demons', '2021-12-10', 'Album', '', 'Released alongside the HBO documentary Into the Abyss. “Already Dead” and “Wandered to LA” are both on it.', ['#8B949B', '#101316']]
    ]
  }, {
    id: 'kanye-west', code: 'KNY', name: 'Kanye West', note: '10 records, 2004 to 2021',
    albums: [
      ['the-college-dropout', 'The College Dropout', '2004-02-10', 'Album', '', 'The first album, and it won the Grammy for Best Rap Album. “All Falls Down” and “Jesus Walks” are both on it.', ['#6B1414', '#F2B233']],
      ['late-registration', 'Late Registration', '2005-08-30', 'Album', '', 'Another Grammy for Best Rap Album. “Gold Digger” and “Heard ’Em Say” are both on it.', ['#3A2418', '#E0BC55']],
      ['graduation', 'Graduation', '2007-09-11', 'Album', '', 'Takashi Murakami made the artwork. “Stronger” and “Flashing Lights” are both on it.', ['#7A3C9E', '#FFFFFF']],
      ['808s-and-heartbreak', '808s & Heartbreak', '2008-11-24', 'Album', '', 'Named after the Roland TR-808 drum machine, which is used all through it. “Heartless” and “Love Lockdown” are both on it.', ['#C3CECC', '#8E1B15']],
      ['my-beautiful-dark-twisted-fantasy', 'My Beautiful Dark Twisted Fantasy', '2010-11-22', 'Album', '', 'It won the Grammy for Best Rap Album, and George Condo painted the covers. “Power” and “All of the Lights” are both on it.', ['#C41D35', '#FFFFFF']],
      ['watch-the-throne', 'Watch the Throne', '2011-08-08', 'Album', 'Jay-Z', 'Made with Jay-Z. “Otis” and “No Church in the Wild” are both on it.', ['#CDAE6E', '#2A1E08']],
      ['the-life-of-pablo', 'The Life of Pablo', '2016-02-14', 'Album', '', 'The title changed three times before it came out. “Ultralight Beam” and “Famous” are both on it.', ['#F58B4F', '#17120E']],
      ['ye', 'ye', '2018-06-01', 'Album', '', '“Ghost Town” and “Yikes” are both on it.', ['#22364A', '#7CF26B']],
      ['jesus-is-king', 'Jesus Is King', '2019-10-25', 'Album', '', 'A gospel album, and it won the Grammy for Best Contemporary Christian Music Album. “Follow God” is on it.', ['#1420C8', '#F2E14B']],
      ['donda', 'Donda', '2021-08-29', 'Album', '', 'Named after Kanye’s mother, Donda West. “Hurricane” and “Jail” are both on it.', ['#111111', '#EDEDED']]
    ]
  }];
  // Other artists Duke likes, without records of their own yet. Each name opens Spotify.
  var MORE = ['Sade', 'Asake', 'Frank Ocean', 'Willow', 'Yeat', 'Bad Bunny', 'Cleo Sol', 'Jay-Z', 'Pimmie', 'Zaylevelten', 'Tyler, The Creator', 'Young Thug', 'Giveon', 'Bryson Tiller', 'Gunna', 'Snoop Dogg', 'Lil Wayne', 'Sonder', 'Jhené Aiko', 'Kehlani', 'Samara Cyn', 'Camila Cabello', 'Tems', 'Taves', 'PartyNextDoor', 'Coco Jones', 'Seyi Vibez', 'Shallipopi', 'H.E.R.', 'Justin Bieber', 'Little Simz', 'Daniel Caesar', 'Summer Walker', 'Jessie Reyez', 'SZA', 'J Hus', 'Don Toliver', 'Jorja Smith', 'Sol ChYld',
    'Baby Keem', 'Lil Durk', 'Brent Faiyaz', 'Jack Harlow', 'Kendrick Lamar', 'JID', '6lack', 'Travis Scott', 'Future', '21 Savage', 'Lojay', 'Ed Sheeran', 'Olamide', 'J. Cole', 'Metro Boomin', 'Stormzy', 'NF', 'BuzzCukes', 'Blaqbonez', 'Victony', 'Jon Bellion', 'Olivia Rodrigo', 'Fireboy DML', 'CKay', 'Dave', 'Central Cee', 'Koffee', 'Eminem', 'Coi Leray', 'Kid Cudi', 'Jerry King', 'ArrDee', 'Tion Wayne', 'Khaid', 'Billie Eilish', 'Omah Lay', 'Chris Brown', 'BoyWithUke', 'Black Sherif',
    'Lil Baby', 'The Kid LAROI', 'Lil Nas X', 'Davido', 'Aṣa', 'Beyoncé', 'Polo G', 'Trippie Redd', 'Lil Yachty', 'Megan Thee Stallion', 'Cardi B', 'Falz', 'Bella Shmurda', 'Ruger', 'Ayra Starr', 'YNW Melly', 'DaBaby', 'Roddy Ricch', 'Kodak Black', 'The Weeknd', 'Selena Gomez', 'Ariana Grande', 'Rema', 'BNXN'];

  var box = document.querySelector('[data-collection]'), opener = document.querySelector('[data-collection-open]');
  if (!box || !opener || !box.showModal) return;
  opener.hidden = false;
  var den = document.querySelector('.den'), grid = box.querySelector('.mc-wall'), space = box.querySelector('.mc-space'), sheet = box.querySelector('.mc-sheet'), others = box.querySelector('.mc-more');
  MORE.forEach(function (name) {
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = 'https://open.spotify.com/search/' + encodeURIComponent(name) + '/artists'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = name;
    li.append(a); others.append(li);
  });
  var $ = function (k) { return box.querySelector('[data-mc="' + k + '"]'); };
  var artist = ARTISTS[0], current = -1, built = null, items = [], showName;
  function records(who) {
    return who.albums.map(function (a, i) {
      return { id: a[0], title: a[1], date: a[2], type: a[3], with: a[4], text: a[5], label: a[6], look: a[7], code: who.code + '-' + ('00' + (i + 1)).slice(-3), src: a[6] && 'assets/music/' + who.id + '/' + a[0] + '.webp' };
    });
  }
  // The button says who is inside, and the names at the top of the collection switch between them
  var names = ARTISTS.map(function (a) { return a.name; }), total = ARTISTS.reduce(function (n, a) { return n + a.albums.length; }, 0);
  opener.querySelector('small').textContent = (names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' : '') + names[names.length - 1] + ', ' + total + ' records';
  ARTISTS.push({ id: 'more', name: 'More artists', note: MORE.length + ' others I like. Pick one to find them on Spotify.', albums: [] });
  ARTISTS.forEach(function (a) { var l = document.createElement('a'); l.href = '#music/' + a.id; l.textContent = a.name; $('names').append(l); });
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  // A sleeve with its record behind it. It is decoration: the name is always written beside it.
  function vinyl(it) {
    var v = make('span', 'mc-vinyl'), disc = make('span', 'mc-disc'), label = make('span', 'mc-label'), sleeve = make('span', 'mc-sleeve');
    v.setAttribute('aria-hidden', 'true');
    if (it.label) { label.style.background = it.label[0]; label.style.color = it.label[1]; }
    if (it.look) { disc.classList.add('is-' + it.look); disc.append(make('span', 'mc-look')); }
    label.append(make('b', '', artist.name), make('i', '', it.code)); disc.append(label);
    if (it.src) { var img = make('img'); img.loading = 'lazy'; img.width = img.height = 720; img.alt = ''; img.src = it.src; sleeve.append(img); }
    else sleeve.append(make('b', '', it.title));
    v.append(disc, sleeve); return v;
  }

  function build() {
    if (built === artist) return; built = artist; items = records(artist); current = -1; grid.replaceChildren();
    $('note').textContent = artist.note;
    var here;
    others.hidden = artist.id !== 'more'; space.hidden = !others.hidden;
    [].forEach.call($('names').children, function (l, i) { if (ARTISTS[i] === artist) { l.setAttribute('aria-current', 'true'); here = l; } else l.removeAttribute('aria-current'); });
    showName = function () { var n = $('names'); n.scrollLeft = here.offsetLeft - (n.clientWidth - here.offsetWidth) / 2; };
    items.forEach(function (it, i) {
      var li = make('li'), b = make('button', 'mc-tile');
      b.type = 'button';
      var pop = make('span', 'mc-pop'), tag = make('span', 'mc-tag');
      tag.append(make('span', 'mc-name', it.title), make('span', 'mc-code', it.code)); pop.append(vinyl(it), tag); b.append(pop);
      b.addEventListener('click', function () { go(it.id); });
      li.append(b); grid.append(li);
    });
  }
  // The wall is the inside of a sphere. Everything is measured in record widths, projected by hand,
  // then scaled by k so the whole wall fits the space. Hovered records come forward, flat, at twice their size.
  var TALL = .82;
  function plan(cols, W, H, GAP_X, GAP_Y) {
    var BEND = W < 700 ? .46 : .74, n = items.length, rows = Math.ceil(n / cols), counts = [], spots = [], i, j;
    for (i = 0; i < rows; i++) counts.push(Math.floor(n / rows));
    // spare records go to the middle rows first
    var order = counts.map(function (_, k) { return k; }).sort(function (a, b) { return Math.abs(a - (rows - 1) / 2) - Math.abs(b - (rows - 1) / 2); });
    for (i = 0; i < n % rows; i++) counts[order[i]]++;
    var wide = Math.max.apply(null, counts), R = Math.max((wide - 1) * GAP_X, (rows - 1) * GAP_Y) / 2 / BEND, P = R * 1.15, bx = 0, by = 0, deep = 0;
    for (i = 0; i < rows; i++) for (j = 0; j < counts[i]; j++) {
      var t = (j - (counts[i] - 1) / 2) * GAP_X / R, f = (i - (rows - 1) / 2) * GAP_Y / R;
      var o = { t: t, f: f, x: R * Math.sin(t) * Math.cos(f), y: R * Math.sin(f), z: R - R * Math.cos(t) * Math.cos(f) };
      var xs = [], ys = [];
      [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5], [TALL - .5, -.5], [TALL - .5, .5]].forEach(function (q) {
        var u = q[0], v = q[1] * TALL, z1 = v * Math.sin(f), y1 = v * Math.cos(f), x = o.x + u * Math.cos(t) - z1 * Math.sin(t), z = o.z + u * Math.sin(t) + z1 * Math.cos(t), m = P / (P - z);
        if (u !== .5) { xs.push(x * m); ys.push((o.y + y1) * m); }
        bx = Math.max(bx, Math.abs(x * m)); by = Math.max(by, Math.abs((o.y + y1) * m)); deep = Math.max(deep, z);
      });
      // how big the sleeve looks where it hangs, so that twice that size is a true 2x
      o.m = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, ys) - Math.min.apply(null, ys)) / TALL;
      spots.push(o);
    }
    return { spots: spots, cols: cols, gx: GAP_X, gy: GAP_Y, R: R, P: P, deep: deep, k: Math.min((W - 40) / 2 / bx, (H - 36) / 2 / by) };
  }
  function layout() {
    var W = space.clientWidth, H = space.clientHeight, best = null;
    if (!W || !H || !items.length) return;
    for (var c = 2; c <= items.length; c++) { var p = plan(c, W, H, 1.13, .97); if (!best || p.k > best.k) best = p; }
    // then spread out into whatever space is left without shrinking the records
    var full = best.k * .96, g, wider;
    for (g = 1.25; g > .97; g -= .03) { wider = plan(best.cols, W, H, best.gx, g); if (wider.k >= full) { best = wider; break; } }
    for (g = 1.4; g > 1.13; g -= .03) { wider = plan(best.cols, W, H, g, best.gy); if (wider.k >= full) { best = wider; break; } }
    // A wall of few records has big ones: shrink it a little so that twice the size still fits, and on very
    // short screens let them grow a bit less than twice. 48 is the height of a name tag.
    var room = Math.min.apply(null, best.spots.map(function (o) { return Math.min((W - 36) / (2 * o.m), (H - 74) / (2 * o.m * TALL)); }));
    best.k = Math.max(Math.min(best.k, room), best.k * .8);
    best.spots.forEach(function (o) { o.big = Math.min(2 * o.m, (W - 36) / best.k, (H - 74) / (best.k * TALL)); });
    var k = best.k, P = best.P, R = best.R, px = function (v) { return (v * k).toFixed(2) + 'px'; }, rad = function (v) { return v.toFixed(4) + 'rad'; };
    space.style.perspective = px(P); grid.style.setProperty('--w', px(1));
    var near = Math.min(best.deep + .3, P * .6), mt = P / (P - near);
    best.spots.forEach(function (o, i) { grid.children[i].style.setProperty('--px', (1 / o.big).toFixed(4) + 'px'); });
    var tags = best.spots.map(function (o, i) { return (grid.children[i].querySelector('.mc-tag').offsetHeight + 1) * o.big + 12; });
    best.spots.forEach(function (o, i) {
      var li = grid.children[i], m = P / (P - o.z), big = o.big;
      var hw = big * k / 2, hh = big * k * TALL / 2, tag = tags[i];
      var lim = function (v, lo, hi) { return lo > hi ? (lo + hi) / 2 : Math.max(lo, Math.min(hi, v)); };
      var sx = lim(o.x * m * k, hw - W / 2 + 16, W / 2 - hw - 16), sy = lim(o.y * m * k, hh - H / 2 + 14, H / 2 - hh - tag - 10);
      li.style.transform = 'translate3d(' + px(o.x) + ',' + px(o.y) + ',' + px(o.z) + ') rotateY(' + rad(-o.t) + ') rotateX(' + rad(o.f) + ')';
      li.style.setProperty('--pop', 'rotateX(' + rad(-o.f) + ') rotateY(' + rad(o.t) + ') translate3d(' + (sx / mt - o.x * k).toFixed(2) + 'px,' + (sy / mt - o.y * k).toFixed(2) + 'px,' + px(near - o.z) + ') scale(' + (big / mt).toFixed(4) + ')');
    });
    // Lines of the sphere behind the records, drawn with the same projection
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
  function path(id) { return '#music/' + artist.id + (id ? '/' + id : ''); }
  function go(id) { history.pushState(null, '', path(id)); sync(true); }
  function leave() { history.pushState(null, '', '#music'); sync(true); }

  function sync(focus) {
    var p = location.hash.slice(1).split('/'), who = p[0] === 'music' && ARTISTS.find(function (a) { return a.id === p[1]; }), was = current, changed = who && who !== built;
    if (!who) {
      if (box.open) { box.close(); if (focus) opener.focus(); }
      den.classList.remove('is-covered'); document.documentElement.classList.remove('mc-open'); current = -1; return;
    }
    artist = who; if (changed) was = -1;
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
    $('art').replaceChildren(vinyl(it)); spin(true);
    $('date').textContent = new Date(it.date.length < 8 ? it.date + '-15T12:00:00' : it.date + 'T12:00:00').toLocaleDateString('en-GB', { day: it.date.length < 8 ? undefined : 'numeric', month: 'long', year: 'numeric' });
    $('type').textContent = it.type; $('artist').textContent = artist.name + (it.with ? ' and ' + it.with : '');
    $('listen').href = 'https://open.spotify.com/search/' + encodeURIComponent(artist.name + ' ' + it.title.replace(/’/g, "'").replace('…', '')) + '/albums';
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
  $('art').addEventListener('click', function () { spin(this.classList.contains('is-still')); });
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
})();
