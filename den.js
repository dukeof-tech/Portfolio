// The Den: a 3D space station where every part opens a story.
// The station, Earth and stars are all built here, so there are no models or libraries to load.
(function () {
  var den = document.querySelector('.den');
  if (!den) return;
  // Let the words show first, then build the station
  var started = false;
  requestAnimationFrame(function () { setTimeout(start); }); setTimeout(start, 250);
  function start() {
  if (started) return; started = true;
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
  var isDark = function () { return (root.dataset.theme || (darkMq.matches ? 'dark' : 'light')) === 'dark'; };
  var RAD = Math.PI / 180;
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  // ---------- Coastlines, simplified by hand: lon,lat pairs ----------
  var LAND = [
    // Africa, Madagascar
    '-6,36 10,37 11,34 20,31 20,32.5 25,31.5 32,31 34,28 35.5,24 37,21 38.5,18 43,12 51,12 48,5 42,-2 39,-6 40.5,-11 40,-16 35,-20 35.5,-24 32.8,-27 30,-31 25,-34 18.5,-34.3 17,-29 14.5,-22.5 12,-17 13.5,-10 12,-5 9,-1 9.5,4 6,4.3 4,6.3 -2,5 -7.5,4.4 -13,8.5 -17,14.5 -17,21 -13,27.5 -10,31',
    '49.3,-12 50.4,-16 47,-25 44,-25 43.3,-21.5 44.5,-16.5',
    // Europe and Asia
    '-9.3,38.7 -9,43 -1.8,43.4 -1.2,46 -4.5,48.3 1.5,50 4,52 8.5,53.7 8.3,57 10.6,57.7 11,54 14,54 19,54.5 21,57 24,57.3 24,59.3 30,60 25,60.3 22,60.5 21.5,63 25.3,65 22,65.8 17.5,62 18.5,60 16.5,57 14.3,55.5 12.7,55.7 11,59 8,58 5.3,59.5 5,62 12,66 17,69 25.5,71 31,70 41,67.5 40,66.2 33,66.6 35,64.3 38,64.2 44,66 44,68.3 54,68.5 67,69 67,72.5 73,72.5 73,68 80,73 87,75 104,77.5 113,74 127,73 140,72.5 160,70 170,70 180,69 180,65 178,62.5 170,60 163,58 162,55 157,51 156,57 163,61.5 155,59.3 143,59.3 135,54.7 141,53 140,48 135,43.5 130.5,42.5 128,39.5 129.4,37 129,35.2 126.5,34.5 126.5,37.5 125,39.7 121.5,39 121.5,40.8 118,39 119,37.3 122.3,37 119.5,35 121.8,31.5 121.8,29 119,25.5 114,22.3 110,20.8 108,21.6 106,19 109,15 109,11.5 105,8.7 105,10.5 100.8,13.3 99.3,10 103.3,4.5 104,1.3 101,3 98.5,8 98,14 97,17 94.3,16 92,21.5 88,21.7 86.5,20 82,16.5 80.2,13.5 79.8,10.5 77.5,8 75,12.5 73,18.5 72.7,21.5 69,22 66.7,25 61.5,25.1 57,26.8 54,26.6 51,28 48.5,30 50,26.7 51.5,25 54,24.2 56.3,26 56.8,24.2 59.8,22.5 57.7,19 52,15.6 45,12.8 43.2,13 42.5,16.5 39,21.3 35,28 34.3,31.3 36,35 36,36.8 32.5,36.1 30.5,36.8 27.5,36.7 26.2,39.3 29,41 31.5,41.2 35,42 38,41 41.5,41.5 39,44 37,45.2 39,47.2 35,46.3 36.5,45.2 33.5,44.5 33,46 30.8,46.5 28.6,44 28,42 28.9,41.2 26,40.8 23,40.4 24,38 22.8,36.5 21.3,37.7 19.4,41 19,42 15,44.5 13.6,45.6 12.3,45 13.6,43.5 16,41.8 18.4,40 16.8,40.4 16.5,38.2 15.8,38 15.6,40 12.3,41.8 10.3,43.8 8.5,44.3 6.5,43.1 3.2,43 3,41.7 0,40 -0.3,38.6 -2,36.8 -5.5,36 -8.9,37',
    // Islands
    '-5.5,50 1.3,51.2 1.7,52.7 -1.5,55 -2,57.5 -4,58.6 -6,57.5 -5,55 -3,54 -4.6,53 -5.2,51.8 -3,51.4',
    '-10,51.6 -6.2,52.2 -5.6,54.6 -8,55.3 -10,54', '-24,65.5 -22,64 -18.7,63.4 -13.6,65 -16,66.5 -22.5,66.4',
    '12.4,38 15.6,38.2 15,36.7', '8.3,39 9.7,39.2 9.5,43 8.6,42', '32.3,35 34.5,35.6 33.8,34.8', '79.8,9.5 81.8,7.5 80.5,6',
    '130,31.3 131.5,34 136,35.6 140,40 141.4,41.3 142,39.5 140.8,35.7 136.8,34 132,33', '140,42 141.8,45.4 145.3,43.3 141.5,42.3',
    '95.3,5.6 104,-2 106,-5.8 102,-4 98.5,1.5', '105.3,-6.8 110.8,-6.5 114.4,-8 108,-7.8',
    '109,1.5 113,3 117,7 119,5 117.5,1 116,-4 110.3,-3', '119.5,-5.5 119.5,0 125,1.4 121,-0.7 122.5,-5',
    '131,-1 138,-1.6 147,-6.5 150.7,-10.5 143,-9 138,-8.3 133,-4', '120.5,18.5 122.2,18.4 124,12.5 126.4,7 122,7 122.5,11 120,14.5',
    '114,-22 114,-26 115.5,-34 118,-35 124,-33 131,-31.5 135.5,-34.8 138,-35 141,-38.3 146.5,-39 150,-37.3 153.5,-28.5 150.5,-23 146,-19 145,-15 142.5,-10.8 141,-17 139,-17.5 135.5,-15 136.8,-12.2 131,-11.6 129,-15 126,-14 122,-18',
    '144.7,-40.8 148.3,-41 147,-43.5', '173,-34.5 178.4,-37.7 175.3,-41.6 174,-39', '172.7,-40.6 174.2,-41.8 169,-46.6 166.5,-46',
    // The Americas
    '-168,65.7 -162,70 -156.5,71.3 -141,69.7 -128,70 -115,68.3 -95,68 -94,72 -85,69.5 -82,67.5 -87,64.5 -94,61 -94.5,58.5 -88,56.7 -82.3,55 -82,52.8 -79.5,51.3 -79,54.5 -77,57 -78,62.3 -70,61 -65,59 -61.5,56.5 -56,52.5 -60,50 -66.5,50 -65,48 -61,45.5 -66,43.7 -70.5,43 -70,41.7 -74,40.5 -76,36.9 -81,31.5 -80.2,25.5 -82,27 -84,30 -89.5,29.3 -97,28 -97.7,22.5 -95,18.5 -90.5,19.5 -87,21.5 -88.5,16 -83.5,15 -83.7,11 -79.5,9.5 -77.5,8 -80,7.5 -83.5,8.5 -87.5,13 -94,16 -105,20 -112.5,29.5 -114.7,31.5 -109.5,23 -112,25 -115.5,30 -118,34 -122.5,37 -124.3,42 -123,49 -130,55 -139,59.7 -149,60 -158,56.5 -162,58.7 -166,61.5 -161,64.3',
    '-73,78 -60,82 -32,83.4 -18,80 -20,74 -24,70 -40,65 -43.5,60 -51,63 -54,69 -58,75', '-65,62.5 -62,66.5 -70,70.5 -80,73.7 -88,73 -78,69.5 -73,65',
    '-78,76 -62,82.5 -90,81.5 -90,76.5', '-117,69.5 -117,73 -105,73 -102,69', '-84.5,22 -80,23.1 -74.3,20.2 -77.5,19.9', '-74,19.8 -68.5,18.6 -72,17.8',
    '-77.5,8 -72,12 -62,10.7 -51,4 -50,0 -44,-2.5 -35,-5.5 -35,-9 -39,-14 -39.5,-19 -42,-23 -48.5,-26 -53,-33.5 -57,-36 -62,-39 -65,-43 -66,-47 -69,-51 -66,-55 -71,-54 -75,-49 -73.5,-40 -71.5,-30 -70.3,-18.5 -76,-14 -81,-5.5 -80,-1 -77.5,4',
    // Antarctica
    '-180,-90 180,-90 180,-72 165,-71 145,-67 90,-66.5 50,-67 10,-70 -10,-71.5 -35,-78 -60,-74 -62,-66 -70,-72 -100,-73 -150,-77 -180,-78'
  ].map(parse);
  var CASPIAN = parse('47,45 51.5,47 53,45 51,44 53,41 54,37 49.5,37.5 49.5,40.3 47.7,43');

  // Big cities, lit on the night side (lat,lon)
  var CITIES = '6.5,3.4 9.1,7.4 12,8.5 7.4,3.9 5.6,-.2 5.3,-4 14.7,-17.4 33.6,-7.6 36.8,3 36.8,10.2 30,31.2 31.2,29.9 15.5,32.5 9,38.7 -1.3,36.8 -6.8,39.3 -4.3,15.3 -8.8,13.2 -26.2,28 -33.9,18.4 -29.9,31 41,29 39.9,32.9 38.4,27.1 38,23.7 41.9,12.5 45.5,9.2 41.4,2.2 40.4,-3.7 38.7,-9.1 48.9,2.3 51.5,-.1 53.5,-2.2 52.4,4.9 50.8,4.4 52.5,13.4 48.1,11.6 48.2,16.4 50.1,14.4 47.5,19 52.2,21 44.4,26.1 50.5,30.5 55.8,37.6 59.9,30.3 59.3,18 55.7,12.6 59.9,10.8 32,34.9 33.3,44.4 35.7,51.4 24.7,46.7 21.5,39.2 25.2,55.3 24.9,67 31.5,74.3 28.6,77.2 19,72.8 22.6,88.4 13,80.3 13,77.6 23.8,90.4 13.8,100.5 21,105.8 10.8,106.7 1.3,103.8 -6.2,106.8 14.6,121 22.3,114.2 31.2,121.5 39.9,116.4 30.6,104 37.6,127 35.7,139.7 34.7,135.5 -33.9,151.2 -37.8,145 40.7,-74 42.4,-71 38.9,-77 41.9,-87.6 43.7,-79.4 33.7,-84.4 25.8,-80.2 29.8,-95.4 34,-118.2 37.8,-122.4 19.4,-99.1 4.7,-74.1 10.5,-66.9 -12,-77 -33.4,-70.7 -34.6,-58.4 -23.5,-46.6 -22.9,-43.2 -12.9,-38.5'
    .split(' ').map(function (p) { p = p.split(','); return vec(+p[0], +p[1]); });

  function parse(s) { return s.split(' ').map(function (p) { p = p.split(','); return [+p[0], +p[1]]; }); }
  function inside(poly, x, y) {
    var hit = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit;
    }
    return hit;
  }
  // A point on the globe as x (east), y (up), z (towards lon 0)
  function vec(lat, lon) {
    var c = Math.cos(lat * RAD);
    return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)];
  }

  var BOX = LAND.map(function (p) {
    var x = p.map(function (q) { return q[0]; }), y = p.map(function (q) { return q[1]; });
    return [Math.min.apply(0, x), Math.max.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, y)];
  });
  // Even dots over the land
  var dots = [], STEP = 1.55;
  for (var lat = -88; lat < 88; lat += STEP) {
    var n = Math.max(1, Math.round(360 * Math.cos(lat * RAD) / STEP));
    for (var k = 0; k < n; k++) {
      var lon = -180 + (k + .5) * 360 / n;
      if (LAND.some(function (p, i) { var b = BOX[i]; return lon > b[0] && lon < b[1] && lat > b[2] && lat < b[3] && inside(p, lon, lat); }) && !inside(CASPIAN, lon, lat)) dots.push(vec(lat, lon));
    }
  }

  // Where the sun is overhead right now (good to about a degree)
  function sunNow() {
    var now = new Date();
    var day = (now - Date.UTC(now.getUTCFullYear(), 0, 1)) / 864e5;
    var b = 2 * Math.PI * (day - 81) / 365;
    var eqTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
    var decl = -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365);
    var hours = now.getUTCHours() + now.getUTCMinutes() / 60 + eqTime / 60;
    return vec(decl, (12 - hours) * 15);
  }

  // ---------- Earth and stars (redrawn every ten minutes, not every frame) ----------
  var earth = den.querySelector('.den-earth'), sky = den.querySelector('.den-sky');
  var ISTANBUL = vec(41.01, 28.98);
  function drawEarth() {
    var dark = isDark(), S = earth.clientWidth, k = Math.min(window.devicePixelRatio || 1, 1.5);
    if (!S) return;
    earth.width = earth.height = S * k;
    var c = earth.getContext('2d'); c.scale(k, k);
    var R = S * .42, cx = S / 2, cy = S / 2, a = 14 * RAD, b = 22 * RAD, sun = sunNow();
    var r = [Math.cos(a), 0, -Math.sin(a)], f = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)];
    var u = [-Math.sin(a) * Math.sin(b), Math.cos(b), -Math.cos(a) * Math.sin(b)];
    var at = function (v) { return [cx + R * dot(v, r), cy - R * dot(v, u), dot(v, f)]; };
    var lit = function (v) { return Math.max(0, Math.min(1, dot(v, sun) * 3 + .35)); };

    var g = c.createRadialGradient(cx, cy, R * .97, cx, cy, R * 1.18);
    g.addColorStop(0, dark ? 'rgba(90,130,255,.5)' : 'rgba(47,75,255,.16)'); g.addColorStop(1, 'rgba(70,100,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 1.18, 0, 7); c.fill();

    // Ocean, shaded by where the sun really is
    var N = 160, t = document.createElement('canvas'); t.width = t.height = N;
    var tc = t.getContext('2d'), im = tc.createImageData(N, N), o = 0;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++, o += 4) {
      var nx = (x + .5) / N * 2 - 1, ny = 1 - (y + .5) / N * 2, rr = nx * nx + ny * ny, nz = rr < 1 ? Math.sqrt(1 - rr) : 0;
      var l = lit([0, 1, 2].map(function (i) { return nx * r[i] + ny * u[i] + nz * f[i]; })), rim = Math.pow(1 - nz, 3) * .5;
      im.data[o] = dark ? 8 + l * 24 + rim * 60 : 150 + l * 58 + rim * 20;
      im.data[o + 1] = dark ? 13 + l * 62 + rim * 80 : 163 + l * 54 + rim * 20;
      im.data[o + 2] = dark ? 36 + l * 160 + rim * 110 : 205 + l * 38 + rim * 12;
      im.data[o + 3] = 255;
    }
    tc.putImageData(im, 0, 0);
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip(); c.imageSmoothingQuality = 'high'; c.drawImage(t, cx - R, cy - R, R * 2, R * 2); c.restore();

    var size = R * STEP * RAD * .62;
    // Dots of the same shade are painted together: a few dozen fills instead of thousands
    var groups = {};
    dots.forEach(function (d) {
      var z = dot(d, f); if (z < .04) return;
      var p = at(d), w = size * (.45 + .55 * z), key = Math.round(lit(d) * 12) * 10 + Math.min(9, Math.floor(z * 10));
      (groups[key] = groups[key] || new Path2D()).rect(p[0] - w / 2, p[1] - w / 2, w, w);
    });
    Object.keys(groups).forEach(function (key) {
      var l = Math.floor(key / 10) / 12;
      c.globalAlpha = .3 + .7 * (key % 10 + .5) / 10;
      c.fillStyle = dark ? 'rgb(' + [74 + l * 143, 99 + l * 129, 184 + l * 71].map(Math.round) + ')' : 'rgb(' + [36 + l * 40, 52 + l * 56, 150 + l * 105].map(Math.round) + ')';
      c.fill(groups[key]);
    });
    CITIES.forEach(function (d) {
      var p = at(d), n = 1 - lit(d); if (p[2] < .06 || n < .05) return;
      var q = Math.max(1, R / 230);
      c.fillStyle = dark ? '#FFD58A' : '#FFF1D0';
      c.globalAlpha = n * .22 * p[2]; c.beginPath(); c.arc(p[0], p[1], q * 3.4, 0, 7); c.fill();
      c.globalAlpha = n * (.4 + .6 * p[2]); c.beginPath(); c.arc(p[0], p[1], q, 0, 7); c.fill();
    });
    c.globalAlpha = 1;
    // Home
    var B = at(ISTANBUL);
    c.font = '600 ' + Math.max(12, S / 48) + 'px Geist, sans-serif'; c.textBaseline = 'middle';
    [[B, 'Istanbul', 1]].forEach(function (p) {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0][0], p[0][1], 5, 0, 7); c.fill();
      c.fillStyle = '#2F4BFF'; c.beginPath(); c.arc(p[0][0], p[0][1], 3, 0, 7); c.fill();
      var tw = c.measureText(p[1]).width, bx = p[2] < 0 ? p[0][0] - tw - 26 : p[0][0] + 12, h = S / 48 + 14;
      c.fillStyle = 'rgba(6,10,24,.85)'; c.beginPath(); c.roundRect(bx, p[0][1] - h / 2, tw + 16, h, 8); c.fill();
      c.fillStyle = '#fff'; c.fillText(p[1], bx + 8, p[0][1] + 1);
    });
  }
  function drawSky() {
    var W = sky.clientWidth, H = sky.clientHeight, k = Math.min(window.devicePixelRatio || 1, 1.5);
    sky.width = W * k; sky.height = H * k;
    if (!isDark()) return;
    var c = sky.getContext('2d'), seed = 7; c.scale(k, k);
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    // A faint blue river of dust
    c.filter = 'blur(38px)'; c.strokeStyle = 'rgba(34,54,170,.34)'; c.lineCap = 'round';
    [[.42, -.1, .62, .35, .9, .5, 1.1, 1.1, 70], [-.1, .55, .2, .62, .45, 1.0, .6, 1.2, 110]].forEach(function (q) {
      c.lineWidth = q[8]; c.beginPath(); c.moveTo(W * q[0], H * q[1]); c.bezierCurveTo(W * q[2], H * q[3], W * q[4], H * q[5], W * q[6], H * q[7]); c.stroke();
    });
    c.filter = 'none';
    for (var i = 0; i < W * H / 3000; i++) {
      c.globalAlpha = .25 + rnd() * .7; c.fillStyle = rnd() < .1 ? '#8FB4FF' : rnd() < .06 ? '#FFC7A0' : '#fff';
      var sx = rnd() * W, sy = rnd() * H; if (W > 860 && sx < W / 2 - 130) c.globalAlpha *= .3; // keep the text clear
      c.beginPath(); c.arc(sx, sy, rnd() < .07 ? 1.4 : .65, 0, 7); c.fill();
    }
  }

  // ---------- Station geometry ----------
  // Materials: 0 painted hull, 1 dark coating, 2 lit joint, 3 blue paint, 4 brushed metal, 5 windows, 6 lettering, 7 solar cells, 8 gold foil
  var parts = {}, TILE = 2.2; // how much hull one panel texture covers
  var panelled = function (mat) { return mat < 2 || mat === 3 || mat === 8; };
  function Mesh() { this.d = []; this.m = null; this.o = 0; }
  Mesh.prototype.v = function (p, n, u, v, mat, glow) {
    var m = this.m;
    if (m) {
      p = [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
      n = [m[0] * n[0] + m[4] * n[1] + m[8] * n[2], m[1] * n[0] + m[5] * n[1] + m[9] * n[2], m[2] * n[0] + m[6] * n[1] + m[10] * n[2]];
    }
    this.d.push(p[0], p[1], p[2], n[0], n[1], n[2], u, v, mat, glow || 0);
  };
  // Turn a profile of [radius, height, material, glow] around the axis, optionally only part of the way.
  // Hard corners get a small rounded edge, because that is where real metal catches the light.
  Mesh.prototype.lathe = function (prof, a0, a1, seg, flip) {
    a0 = a0 === undefined ? 0 : a0; a1 = a1 === undefined ? Math.PI * 2 : a1; seg = seg || 56;
    var self = this, s = 0, rAvg = Math.max.apply(null, prof.map(function (p) { return p[0]; })), rows = [], i;
    var round = Math.PI * 2 * rAvg, whole = a1 - a0 > 6.28 && round > 1.1 ? Math.round(round / TILE) * TILE / round || 1 : 1;
    this.o += .73;
    for (i = 0; i < prof.length - 1; i++) {
      var p = prof[i], q = prof[i + 1], dr = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dr, dy) || 1e-4, f = flip ? -1 : 1;
      rows.push({ p: p.slice(), q: q.slice(), d: [dr / len, dy / len], l: len, n: [dy / len * f, -dr / len * f], mat: p[2] || 0 });
    }
    var lit = function (r) { return r.mat === 2 || r.mat === 5 || r.mat === 6; };
    for (i = rows.length - 1; i > 0; i--) {
      var A = rows[i - 1], B = rows[i];
      if (lit(A) || lit(B) || A.d[0] * B.d[0] + A.d[1] * B.d[1] > .95 || A.l < .012 || B.l < .012) continue;
      var w = Math.min(.013, A.l * .3, B.l * .3), g = B.p[3];
      A.q = [A.q[0] - A.d[0] * w, A.q[1] - A.d[1] * w, 0, g]; B.p = [B.p[0] + B.d[0] * w, B.p[1] + B.d[1] * w, 0, g];
      rows.splice(i, 0, { p: A.q, q: B.p, n: A.n, n2: B.n, l: w * 1.4, d: A.d, mat: A.mat });
    }
    rows.forEach(function (row) {
      var mat = row.mat, off = panelled(mat) ? self.o : 0, n2 = row.n2 || row.n;
      for (var k = 0; k < seg; k++) {
        var A = a0 + (a1 - a0) * k / seg, B = a0 + (a1 - a0) * (k + 1) / seg;
        var put = function (pt, ang, nn, vv) {
          var c = Math.cos(ang), n = Math.sin(ang);
          var U = mat === 6 ? (ang - a0) / (a1 - a0) : ang * rAvg * (mat === 5 ? 1 : whole) + off, V = mat === 6 ? (pt === row.p ? 0 : 1) : vv + off;
          self.v([pt[0] * n, pt[1], pt[0] * c], [nn[0] * n, nn[1], nn[0] * c], U, V, mat, pt[3]);
        };
        put(row.p, A, row.n, s); put(row.p, B, row.n, s); put(row.q, B, n2, s + row.l); put(row.p, A, row.n, s); put(row.q, B, n2, s + row.l); put(row.q, A, n2, s + row.l);
      }
      s += row.l;
    });
    return this;
  };
  Mesh.prototype.quad = function (a, b, c, d, mat) {
    var e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    var n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(n[0], n[1], n[2]) || 1;
    n = n.map(function (x) { return x / l; });
    var o = panelled(mat) ? this.o += .37 : 0, U = o + Math.hypot(e[0], e[1], e[2]), V = o + Math.hypot(f[0], f[1], f[2]);
    this.v(a, n, o, o, mat); this.v(b, n, U, o, mat); this.v(c, n, U, V, mat); this.v(a, n, o, o, mat); this.v(c, n, U, V, mat); this.v(d, n, o, V, mat);
  };
  // A box with its edges and corners taken off
  Mesh.prototype.box = function (x, y, z, w, h, d, mat) {
    var self = this, at = [x, y, z], half = [w / 2, h / 2, d / 2], b = Math.min(.012, Math.min(w, h, d) * .22), o = panelled(mat) ? this.o += .37 : 0;
    // The corner with these signs, as it sits on the face pointing along axis k
    var put = function (sg, k) {
      var p = at.map(function (c, i) { return c + sg[i] * (half[i] - (i === k ? 0 : b)); }), n = [0, 0, 0]; n[k] = sg[k];
      self.v(p, n, o + (k === 0 ? p[2] : p[0]), o + (k === 1 ? p[2] : p[1]), mat);
    };
    var mk = function (i, a, j, c, l, e) { var r = []; r[i] = a; r[j] = c; r[l] = e; return r; };
    for (var k = 0; k < 3; k++) [-1, 1].forEach(function (s) {
      var i = (k + 1) % 3, j = (k + 2) % 3;
      [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (q) { put(mk(k, s, i, q[0], j, q[1]), k); });
      [-1, 1].forEach(function (t) { [[k, -1], [i, -1], [i, 1], [k, -1], [i, 1], [k, 1]].forEach(function (q) { put(mk(k, s, i, t, j, q[1]), q[0]); }); });
      if (k === 0) [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { [0, 1, 2].forEach(function (f) { put([s, q[0], q[1]], f); }); });
    });
    return this;
  };
  // Equipment bolted around a section: boxes of different sizes, always the same for the same seed
  Mesh.prototype.kit = function (r, y0, y1, n, seed, x, y) {
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; seed = seed * 7919 + 13; rnd();
    for (var i = 0; i < n; i++) {
      var a = (i + rnd() * .6) / n * Math.PI * 2, h = (y1 - y0) * (.3 + .6 * rnd()), w = Math.min(.17, 2 * Math.PI * r / n * .72) * (.4 + .6 * rnd()), d = .02 + .04 * rnd(), yy = y0 + h / 2 + (y1 - y0 - h) * rnd(), mat = [0, 1, 4, 1, 0, 0][Math.floor(rnd() * 6)];
      this.m = [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, x || 0, y || 0, 0, 1];
      this.box(0, yy, r + d / 2 - .008, w, h, d, mat);
      if (rnd() < .4) this.box(w * .1, yy + h * .1, r + d, w * .45, h * .4, .02, mat === 4 ? 1 : 4);
    }
    this.m = null; return this;
  };
  // Pipes and handrails running up a section
  Mesh.prototype.pipes = function (r, y0, y1, list, mat, r1) {
    var self = this; r1 = r1 || r;
    list.forEach(function (a) { var c = Math.sin(a), s = Math.cos(a); self.strut([c * r, y0, s * r], [c * r1, y1, s * r1], .011, mat); });
    return this;
  };
  // A curved fin: an outer skin, inner skin and edges
  Mesh.prototype.fin = function (prof, a, width, thick) {
    var inner = prof.map(function (p) { return [p[0] - thick, p[1], 1, (p[3] || 0) + .5]; }), a0 = a - width / 2, a1 = a + width / 2, self = this;
    this.lathe(prof, a0, a1, 6); this.lathe(inner, a0, a1, 6, true);
    var pt = function (p, g) { return [p[0] * Math.sin(g), p[1], p[0] * Math.cos(g)]; };
    for (var i = 0; i < prof.length - 1; i++) [a0, a1].forEach(function (g) { self.quad(pt(inner[i], g), pt(prof[i], g), pt(prof[i + 1], g), pt(inner[i + 1], g), 4); });
    [0, prof.length - 1].forEach(function (i) { self.quad(pt(inner[i], a0), pt(prof[i], a0), pt(prof[i], a1), pt(inner[i], a1), 4); });
  };
  Mesh.prototype.rod = function (y0, y1, r0, r1, mat) { return this.lathe([[r0, y0, mat], [r1, y1, mat], [0, y1, mat]], 0, Math.PI * 2, 10); };
  // Put a rod between two points
  Mesh.prototype.strut = function (a, b, r, mat, r2) {
    var d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), y = d.map(function (x) { return x / l; });
    this.m = frame(a, y); this.rod(0, l, r, r2 === undefined ? r : r2, mat); this.m = null; return this;
  };
  function frame(o, y) {
    var t = Math.abs(y[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
    var x = [t[1] * y[2] - t[2] * y[1], t[2] * y[0] - t[0] * y[2], t[0] * y[1] - t[1] * y[0]], l = Math.hypot(x[0], x[1], x[2]);
    x = x.map(function (q) { return q / l; });
    var z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
    return [x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, o[0], o[1], o[2], 1];
  }
  function part(id, slot, centre, picks, build, face) {
    var make = function () { var m = new Mesh(); build(m); return new Float32Array(m.d); };
    parts[id] = { id: id, slot: slot, c: centre, picks: picks, make: make, hot: 0, off: [0, 0, 0], face: face };
  }
  var TAU = Math.PI * 2, i;

  // The lit core that shows through every joint
  part('core', null, [0, 0, 0], [], function (m) { m.lathe([[.30, 3.6, 5], [.30, -2.3, 5]].reverse(), 0, TAU, 40); });

  part('crew', 5, [0, 3.75, 0], [[0, 3.6, 0, .7], [0, 4.2, 0, .62]], function (m) {
    m.lathe([[.30, 3.18, 2, 1], [.55, 3.2, 1, 1], [.55, 3.32, 0, .7], [.5, 4.12, 1], [.36, 4.24, 0], [.2, 4.46, 4], [0, 4.5, 4]]);
    for (i = 0; i < 7; i++) m.fin([[.64, 3.1, 0, .8], [.76, 3.42, 0, .2], [.70, 3.95, 3], [.68, 4.02, 0], [.58, 4.62, 0]], i / 7 * TAU, .52, .05);
    m.strut([0, 4.4, 0], [0, 5.25, 0], .025, 4, .006); m.strut([.1, 4.4, .05], [.12, 4.95, .06], .016, 4, .006); m.strut([-.09, 4.4, -.05], [-.1, 4.85, -.06], .016, 4, .006);
    m.kit(.535, 3.42, 3.95, 12, 3);
  });

  part('music', 4, [0, 2.72, 0], [[0, 2.72, 0, .55], [.78, 2.8, .3, .5]], function (m) {
    m.lathe([[.30, 2.48, 2, 1], [.5, 2.49, 1, 1], [.54, 2.55, 0, .5], [.54, 2.88, 1], [.48, 2.94, 0, .6], [.46, 3.0, 2, 1], [.3, 3.01, 2, 1]]);
    m.kit(.54, 2.58, 2.85, 13, 5);
    [[.35, .52, .2], [2.5, .34, .06], [4.4, .3, -.02]].forEach(function (q) {
      var dir = [Math.sin(q[0]), .22, Math.cos(q[0])], l = Math.hypot(dir[0], dir[1], dir[2]); dir = dir.map(function (x) { return x / l; });
      var foot = [dir[0] * .5, 2.7, dir[2] * .5], hub = [foot[0] + dir[0] * .28, 2.7 + q[2], foot[2] + dir[2] * .28];
      m.strut(foot, hub, .045, 1);
      m.m = frame(hub, dir); var R = q[1];
      m.lathe([[.03, 0, 4], [R * .55, R * .10, 4], [R * .88, R * .32, 4], [R, R * .5, 3], [R * .97, R * .52, 4], [R * .84, R * .35, 4], [R * .5, R * .14, 4], [0, R * .06, 4]], 0, TAU, 32);
      m.rod(0, R * .75, .014, .014, 1); m.lathe([[0, R * .72, 2], [.045, R * .76, 2], [0, R * .84, 2]], 0, TAU, 10); m.m = null;
    });
  }, -.35);

  part('school', 3, [0, 1.7, 0], [[0, 1.2, 0, .55], [0, 1.7, 0, .52], [0, 2.15, 0, .5]], function (m) {
    m.lathe([[.30, .98, 2, 1], [.56, .99, 1, 1], [.58, 1.06, 0, .6], [.56, 1.46, 1], [.51, 1.49, 0], [.49, 1.98, 3], [.485, 2.08, 0], [.475, 2.24, 1], [.45, 2.29, 0, .6], [.44, 2.35, 2, 1], [.3, 2.36, 2, 1]]);
    m.kit(.478, 2.09, 2.23, 10, 7); m.pipes(.52, 1.49, 2.1, [.1, .16, 1.9, 3.1, 3.16, 3.22, 4.7], 4, .5);
    for (i = 0; i < 10; i++) { var a = i / 10 * TAU; m.m = [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]; m.box(0, 1.27, .59, .13, .3, .07, 0); m.m = null; }
    [[.6, 1.75], [2.4, 1.62], [3.9, 1.85], [5.3, 1.7]].forEach(function (q) { var c = Math.sin(q[0]), s = Math.cos(q[0]); m.strut([c * .46, q[1], s * .46], [c * .86, q[1] + .1, s * .86], .02, 4); m.strut([c * .86, q[1] + .04, s * .86], [c * .86, q[1] + .2, s * .86], .035, 1); });
  });

  // The ring turns on its own
  part('off-duty', 2, [0, .42, 0], [[1.55, .42, 0, .34], [-1.55, .42, 0, .34], [0, .42, 1.55, .34], [0, .42, -1.55, .34], [1.1, .42, 1.1, .34], [-1.1, .42, 1.1, .34], [1.1, .42, -1.1, .34], [-1.1, .42, -1.1, .34], [0, .42, 0, .6]], function (m) {
    m.lathe([[.30, .1, 2, 1], [.54, .11, 1, 1], [.6, .17, 0, .5], [.6, .68, 1], [.54, .74, 0, .6], [.3, .75, 2, 1]]);
    m.kit(.6, .2, .66, 12, 9); m.kit(1.735, .345, .5, 34, 11);
    m.lathe([[1.42, .27, 0], [1.68, .27, 1], [1.74, .33, 0], [1.74, .51, 1], [1.68, .57, 0], [1.42, .57, 1], [1.37, .51, 5], [1.37, .33, 1], [1.42, .27, 1]], 0, TAU, 96);
    for (i = 0; i < 4; i++) { var a = i / 4 * TAU; m.strut([Math.sin(a) * .58, .42, Math.cos(a) * .58], [Math.sin(a) * 1.4, .42, Math.cos(a) * 1.4], .065, 0); }
    for (i = 0; i < 12; i++) { var b = (i + .5) / 12 * TAU; m.m = [Math.cos(b), 0, -Math.sin(b), 0, 0, 1, 0, 0, Math.sin(b), 0, Math.cos(b), 0, 0, .42, 0, 1]; m.box(0, 0, 1.56, .16, .36, .42, i % 3 ? 0 : 3); m.m = null; }
  });

  part('sundays', 1, [0, -.72, 0], [[0, -.4, 0, .95], [0, -1.0, 0, .95]], function (m) {
    m.lathe([[.30, -1.40, 2, 1], [.86, -1.36, 1, 1], [.98, -1.28, 0, .5], [.98, -.92, 1], [.95, -.9, 0], [.95, -.38, 1], [.9, -.32, 0], [.82, -.2, 1], [.7, -.13, 0, .7], [.3, -.12, 2, 1]]);
    [0, Math.PI].forEach(function (a) { m.lathe([[.957, -.80, 6], [.957, -.46, 6]], a - .62, a + .62, 24); });
    m.kit(.98, -1.27, -.94, 20, 15); m.pipes(.965, -.9, -.38, [.86, .92, 1.5, 1.95, 2.25, 4.0, 4.06, 4.7, 5.2], 4);
    for (i = 0; i < 9; i++) { var a = (i + .5) / 9 * TAU; m.m = [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]; m.box(0, -1.1, 1.0, .2, .26, .08, i % 2 ? 0 : 1); m.m = null; }
    [[1.2, -.24], [1.36, -.24], [1.52, -.24]].forEach(function (q) { m.strut([Math.sin(q[0]) * .8, q[1], Math.cos(q[0]) * .8], [Math.sin(q[0]) * 1.12, q[1] + .2, Math.cos(q[0]) * 1.12], .032, 4); });
  });

  function pod(side) {
    return function (m) {
      var x = 1.78 * side;
      m.box(side * 1.18, -.78, 0, .66, .15, .26, 0); m.box(side * 1.18, -.93, 0, .6, .07, .12, 1);
      m.m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, -.85, 0, 1];
      m.lathe([[0, -.46, 1], [.26, -.46, 2, .8], [.36, -.42, 0, .6], [.38, -.06, 3], [.38, .04, 8], [.36, .38, 1], [.26, .44, 2, .8], [0, .45, 1]], 0, TAU, 36);
      m.lathe([[.17, -.6, 5], [.17, .58, 5]], 0, TAU, 18); m.m = null; m.kit(.368, -.38, -.1, 8, side + 20, x, -.85);
      [[0, 0, 1], [.12, .07, .62], [-.11, .08, .72], [.05, -.13, .5], [-.08, -.1, .42]].forEach(function (q) {
        m.strut([x + q[0], -.42, q[1]], [x + q[0] * 1.1, -.42 + q[2] * .95, q[1] * 1.1], .042, 4, .006);
        m.strut([x + q[0], -1.3, q[1]], [x + q[0] * .9, -1.3 - q[2] * .85, q[1] * .9], .042, 4, .004);
      });
      m.strut([x + side * .34, -.85, 0], [x + side * .52, -.85, 0], .1, 1); [-.06, 0, .06].forEach(function (z) { m.strut([x + side * .5, -.85, z], [x + side * .74, -.78, z * 1.6], .02, 4); });
    };
  }
  part('watching', 'pod', [-1.78, -.85, 0], [[-1.78, -.85, 0, .55], [-1.78, -.1, 0, .25], [-1.78, -1.7, 0, .25]], pod(-1), -.5);
  part('food', 'pod', [1.78, -.85, 0], [[1.78, -.85, 0, .55], [1.78, -.1, 0, .25], [1.78, -1.7, 0, .25]], pod(1), -.5);

  part('home', 0, [0, -2.25, 0], [[0, -1.95, 0, .75], [0, -2.5, 0, .5]], function (m) {
    m.lathe([[0, -3.0, 4], [.16, -2.97, 8], [.3, -2.84, 0], [.36, -2.78, 1], [.4, -2.72, 0], [.72, -1.98, 3], [.75, -1.9, 0, .3], [.76, -1.74, 1, .6], [.7, -1.68, 2, 1], [.3, -1.62, 2, 1]]);
    for (i = 0; i < 8; i++) m.fin([[.60, -2.36, 0], [.80, -1.98, 0], [.90, -1.62, 0, .5], [.89, -1.52, 0, .9]], i / 8 * TAU + .2, .5, .05);
    m.strut([0, -2.95, 0], [0, -3.35, 0], .03, 4, .01); m.strut([.05, -2.98, 0], [.34, -3.12, .1], .03, 1); m.strut([.34, -3.12, .1], [.6, -3.1, .2], .022, 4);
  });

  part('random', 'drone', [0, 0, 0], [[0, 0, 0, .75]], function (m) {
    m.lathe([[0, -.2, 1], [.13, -.18, 0], [.17, -.05, 3], [.17, .03, 8], [.12, .17, 1], [0, .2, 2]], 0, TAU, 20);
    m.box(.5, 0, 0, .56, .26, .015, 7); m.box(-.5, 0, 0, .56, .26, .015, 7); m.strut([-.22, 0, 0], [.22, 0, 0], .018, 4); m.strut([0, .18, 0], [0, .42, 0], .012, 4);
  });

  // ---------- WebGL ----------
  var canvas = den.querySelector('.den-station');
  var gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
  var VS = '#version 300 es\nlayout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec2 mg;uniform mat4 M;uniform vec4 P;out vec3 vN;out vec3 vP;out vec2 vU;flat out int vM;out float vG;void main(){vec4 w=M*vec4(p,1.);vP=w.xyz;vN=mat3(M)*n;vU=uv;vM=int(mg.x+.5);vG=mg.y;gl_Position=vec4(w.x*P.x-w.z*P.z,w.y*P.y-w.z*P.w,-w.z*1.002-.2,-w.z);}';
  var FS = ['#version 300 es',
    'precision highp float;precision highp sampler2DShadow;',
    'in vec3 vN;in vec3 vP;in vec2 vU;flat in int vM;in float vG;',
    'uniform float hot,dim,lite;uniform sampler2D T,A,B,C;uniform sampler2DShadow S;uniform mat4 Q;out vec4 o;',
    'const vec3 AMB=vec3(1.,.58,.2);const vec3 L=vec3(-.5988,.5988,.5312);',
    'float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}',
    // What the metal reflects: in the dark, space with sunlit Earth below; in the light, a bright studio sky
    'vec3 env(vec3 d,float r){',
    'float w=.1+r*.9;',
    'vec3 n=vec3(.012,.016,.028)+vec3(.09,.19,.50)*smoothstep(.35-w,.35+w,dot(d,vec3(.42,-.82,-.39)))+vec3(.30,.31,.34)*smoothstep(.72-w,.72+w,dot(d,vec3(-.78,.18,.6)))/(1.+r);',
    'vec3 l=mix(vec3(.30,.34,.46),vec3(.86,.89,.95),smoothstep(-w,w,d.y))+vec3(.5)*smoothstep(.72-w,.72+w,dot(d,vec3(-.6,.5,.62)))/(1.+r);',
    'return mix(n,l,lite);}',
    'float sun(vec3 p){vec3 q=(Q*vec4(p,1.)).xyz;vec2 t=vec2(1.1/1536.);',
    'return (texture(S,q)*2.+texture(S,q+vec3(t.x,t.y*.4,0))+texture(S,q+vec3(-t.x*.4,t.y,0))+texture(S,q+vec3(-t.x,-t.y*.4,0))+texture(S,q+vec3(t.x*.4,-t.y,0)))/6.;}',
    'void main(){',
    'vec3 G=normalize(vN),V=normalize(-vP);if(dot(G,V)<0.)G=-G;vec3 N=G;',
    'vec2 uv=(vM==6?vU*vec2(1.187,.34):vU)/2.2;if(vM==1||vM==6)uv*=1.6;',
    'vec4 a=texture(A,uv),b=texture(B,uv),c=texture(C,vM==8?vU*2.:vU*vec2(.5,1.));',
    'vec2 n=b.xy*2.-1.;float fw=length(fwidth(vU));',
    'vec3 k=vec3(.5),e=vec3(0.);float m=0.,r=.5,ao=b.z;',
    'if(vM==0){k=mix(vec3(.56,.575,.60),vec3(.60,.58,.545),b.w)*a.r;m=a.g;r=a.b;k=mix(k,vec3(.62,.60,.57),m);',
    'e=a.a*mix(vec3(1.,.90,.74),AMB,step(.6,b.w))*mix(2.2,1.3,lite);k*=1.-a.a*.9;}',
    'else if(vM==1||vM==6){k=vec3(.085,.088,.096)*(.55+.6*a.r);m=a.g*.8;r=a.b+.04;k=mix(k,vec3(.42,.41,.40),m);',
    'if(vM==6){float t=texture(T,vec2(vU.x,1.-vU.y)).r*(1.-a.g)*(.82+.18*a.r);k=mix(k,vec3(.86,.87,.88),t);r=mix(r,.42,t);e=vec3(.10,.11,.13)*t*(1.-lite);}}',
    'else if(vM==2){float rib=.72+.28*smoothstep(.1,.3,abs(fract(vU.x/.07)-.5));k=vec3(.5);n=vec2(0);e=vec3(1.,.66,.30)*3.4*rib;}',
    'else if(vM==3){k=mix(vec3(.018,.055,.62),vec3(.03,.09,.75),b.w)*(.7+.4*a.r);m=a.g*.3;r=a.b*.62;k=mix(k,vec3(.60,.59,.57),m);}',
    'else if(vM==4){k=vec3(.74,.73,.71)*(.86+.2*c.a);m=1.;r=.24+.20*c.a;n=vec2(0.,(c.a-.5)*.10);ao=1.;}',
    'else if(vM==5){vec2 q=vU/vec2(.105,.085),g=floor(q),f=fract(q);float s=h(g),z=max(fw/.09,.02),w=smoothstep(.09,.09+z,f.x)*smoothstep(.91,.91-z,f.x)*smoothstep(.13,.13+z,f.y)*smoothstep(.87,.87-z,f.y);',
    'k=mix(vec3(.12),vec3(.012),w);n=vec2(0);ao=1.;r=mix(.45,.07,w);m=0.;e=w*(s>.46?mix(vec3(1.,.62,.26),vec3(1.,.86,.66),step(.86,s))*(.7+1.9*h(g+3.))*(.55+.6*f.y):vec3(.012,.012,.016));}',
    'else if(vM==7){vec2 q=vU/.0933,g=floor(q),f=abs(fract(q)-.5);float z=clamp(fw/.0933,.01,.5),cell=smoothstep(.485,.485-z*.6,max(f.x,f.y)),bar=smoothstep(.03+z,.03,abs(f.x-.2))*.3;',
    'k=mix(vec3(.45,.44,.42),mix(vec3(.016,.034,.20),vec3(.030,.050,.30),h(g)),cell);k=mix(k,vec3(.42),bar*cell);n=(vec2(h(g),h(g+7.))-.5)*.03;ao=1.;r=.13;m=1.-cell;}',
    'else{n=c.xy*2.-1.;k=mix(vec3(.62,.33,.08),vec3(1.,.66,.25),c.z);m=.72;r=.30;ao=.6+.4*c.z;}',
    'vec3 px=dFdx(vP),py=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 p2=cross(py,G),p1=cross(G,px),t=p2*ux.x+p1*uy.x,u=p2*ux.y+p1*uy.y;',
    'float iv=inversesqrt(max(max(dot(t,t),dot(u,u)),1e-20));N=normalize(G*sqrt(max(1.-dot(n,n),.1))+t*iv*n.x+u*iv*n.y);',
    'vec3 nx=dFdx(N),ny=dFdy(N);r=clamp(sqrt(r*r+min(.25,.4*(dot(nx,nx)+dot(ny,ny)))),.06,1.);',
    'float nl=max(dot(N,L),0.),nv=max(dot(N,V),.02);vec3 H=normalize(L+V);float nh=max(dot(N,H),0.),lh=max(dot(L,H),0.);',
    'vec3 f0=mix(vec3(.045),k,m),df=k*(1.-m);',
    'float sh=nl>0.?sun(vP+G*.022)*smoothstep(-.02,.08,dot(G,L)):0.;',
    'float al=r*r,q=nh*nh*(al*al-1.)+1.,D=al*al/(3.1416*q*q),vis=.25/max(lh*lh*(al+.5),.05);vec3 F=f0+(1.-f0)*pow(1.-lh,5.);',
    'vec3 x=(df/3.1416+min(D*vis,12.)*F)*nl*sh*mix(vec3(4.0,3.86,3.62),vec3(2.9,2.82,2.7),lite);',
    'vec4 rr=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float aa=min(rr.x*rr.x,exp2(-9.28*nv))*rr.x+rr.y;vec2 ab=vec2(-1.04,1.04)*aa+rr.zw;',
    'vec3 R=reflect(-V,N);float oc=ao*(.6+.4*max(sh,smoothstep(-.6,.6,N.y)));',
    'x+=(df*env(N,1.)*mix(1.25,.8,lite)+(f0*ab.x+ab.y)*env(R,r)*mix(1.5,1.,lite))*oc;',
    'x+=AMB*vG*vG*(df*.9+f0*.35)*1.5*ao;',
    'x+=e;float rim=pow(1.-max(dot(G,V),0.),3.);x+=hot*vec3(.05,.10,1.)*(rim*.75+.008);x*=dim*sqrt(dim)*mix(1.,.93,lite);',
    'x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);o=vec4(pow(clamp(x,0.,1.),vec3(1./2.2)),1.);}'].join('\n');
  // The hull, foil and brushed metal are painted once into textures when the page opens
  var BAKE = ['#version 300 es',
    'precision highp float;precision highp int;uniform int K;uniform vec2 Z;layout(location=0) out vec4 a;layout(location=1) out vec4 b;',
    'float H(ivec3 p){uvec3 q=uvec3(p+7919)*uvec3(1597334673u,3812015801u,2798796415u);uint n=(q.x^q.y^q.z)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return float(n)/4294967295.;}',
    'float N(vec2 u,ivec2 per,int s){u*=vec2(per);ivec2 i=ivec2(floor(u));vec2 f=fract(u);f=f*f*(3.-2.*f);ivec2 p=((i%per)+per)%per,q=(p+1)%per;',
    'return mix(mix(H(ivec3(p,s)),H(ivec3(q.x,p.y,s)),f.x),mix(H(ivec3(p.x,q.y,s)),H(ivec3(q,s)),f.x),f.y);}',
    'float F(vec2 u,ivec2 per,int s){return N(u,per,s)*.5+N(u,per*2,s+1)*.27+N(u,per*4,s+2)*.15+N(u,per*8,s+3)*.08;}',
    // Split the tile into plates of different sizes: d is the distance to the nearest seam
    'void plate(vec2 u,out float d,out ivec3 id,out vec2 c,out vec2 z){vec2 g=fract(u)*2.;ivec2 l=ivec2(g);vec2 lo=vec2(l),hi=lo+1.;int k=1,j=l.x*7+l.y*31;',
    'for(int i=0;i<5;i++){vec2 s=hi-lo;if(i>1&&H(ivec3(j,k,11))<.34)break;bool x=s.x>s.y*1.4||(s.y<s.x*1.4&&H(ivec3(j,k,12))>.5);float t=.32+.18*floor(H(ivec3(j,k,13))*2.99);',
    'if(x){float m=mix(lo.x,hi.x,t);if(g.x<m){hi.x=m;k*=2;}else{lo.x=m;k=k*2+1;}}else{float m=mix(lo.y,hi.y,t);if(g.y<m){hi.y=m;k*=2;}else{lo.y=m;k=k*2+1;}}}',
    'z=(hi-lo)*1.1;c=(g-lo)*1.1;d=min(min(c.x,z.x-c.x),min(c.y,z.y-c.y));id=ivec3(j,k,0);}',
    'float box(vec2 p,vec2 s,float r){vec2 q=abs(p)-s+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}',
    'float height(vec2 u){float d;ivec3 id;vec2 c,z;plate(u,d,id,c,z);float v=smoothstep(0.,.009,d)*(.7+.9*H(id+ivec3(0,0,21))),kind=H(id+ivec3(0,0,22));',
    'if(min(z.x,z.y)>.11){',
    'if(kind>.84){float q=box(c-z*.5,z*.5-.03,.02);v-=.8*smoothstep(.006,0.,abs(q+.004));if(q<-.012)v+=.55*sin(c.y*330.);}',
    'else if(kind>.62){float q=box(c-z*.5,z*.32,.025);v+=.7*smoothstep(.006,-.004,q);}',
    'vec2 r=vec2(abs(fract(c.x/.034)-.5)*.034,abs(fract(c.y/.034)-.5)*.034);float e=min(length(vec2(r.x,min(c.y,z.y-c.y)-.017)),length(vec2(r.y,min(c.x,z.x-c.x)-.017)));if(d>.008)v+=.55*smoothstep(.0055,.002,e);}',
    'v+=.25*F(u,ivec2(6),40)+.05*N(u,ivec2(180),44);return v;}',
    'void main(){vec2 u=gl_FragCoord.xy/Z;',
    'if(K==1){vec2 g=vec2(0);float cr=1.;for(int o=0;o<2;o++){int per=o==0?7:17;vec2 q=u*float(per)+vec2(N(u,ivec2(per),70)-.5,N(u,ivec2(per),71)-.5)*.9;ivec2 i=ivec2(floor(q));float f1=9.,f2=9.;ivec2 w=ivec2(0);',
    'for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 j=i+ivec2(x,y),m=((j%per)+per)%per;vec2 e=vec2(j)+vec2(H(ivec3(m,50+o)),H(ivec3(m,60+o)))-q;float l=dot(e,e);if(l<f1){f2=f1;f1=l;w=m;}else if(l<f2)f2=l;}',
    'g+=(vec2(H(ivec3(w,80+o)),H(ivec3(w,90+o)))-.5)*(o==0?.52:.62);cr*=mix(.45,1.,smoothstep(0.,.10,sqrt(f2)-sqrt(f1)));}',
    'a=vec4(g*.5+.5,cr,N(u,ivec2(3,190),95)*.6+N(u,ivec2(5,90),96)*.4);b=a;return;}',
    'float d;ivec3 id;vec2 c,z;plate(u,d,id,c,z);float t=1.1/Z.x,h0=height(u);vec2 g=vec2(height(u+vec2(1./Z.x,0.))-h0,height(u+vec2(0.,1./Z.y))-h0);',
    'float tone=H(id+ivec3(0,0,31)),kind=H(id+ivec3(0,0,32)),cloud=F(u,ivec2(4),100),fine=F(u,ivec2(24),110),streak=F(u,ivec2(34,3),120),low=1.-smoothstep(0.,.055,d);',
    'float al=.80+.24*tone;if(kind<.13)al*=.52;else if(kind<.20)al*=.72;',
    'al*=.88+.24*cloud;al*=1.-.42*smoothstep(.50,.78,streak)*(.4+.6*cloud);al*=1.-.22*low*fine*1.6;al*=mix(.22,1.,smoothstep(.001,.0065,d));',
    'float scr=smoothstep(.80,.84,N(u+vec2(u.y,0.)*2.,ivec2(150,2),130))*smoothstep(.62,.72,N(u,ivec2(9),131));',
    'float wear=clamp(smoothstep(.60,.68,fine+low*.16)*smoothstep(.0,.004,d)*(.25+low)+scr*.55,0.,1.)*step(.2,kind+cloud*.4);',
    'float ro=.40+.22*(cloud-.5)+.16*(tone-.5)+.24*smoothstep(.5,.8,streak);ro=mix(.85,mix(ro,.30,wear),smoothstep(.001,.006,d));',
    'float lit=0.,wk=H(id+ivec3(0,0,33));if(wk>.80&&z.x>.16&&z.y>.10){vec2 q=c-z*.5;float y=abs(q.y);vec2 w=vec2((fract(q.x/.034)-.5)*.034,z.y>.2?y-.022:y);lit=smoothstep(.0025,-.001,box(w,vec2(.0095,.0085),.003))*step(abs(q.x),floor(z.x*.5/.034-1.)*.034)*step(.25,H(ivec3(id.x,id.y,40+int(floor(q.x/.034)))));}',
    'a=vec4(clamp(al,0.,1.),wear,clamp(ro,.12,1.),lit);b=vec4(clamp(-g*vec2(.62)*(1.-lit),-1.,1.)*.5+.5,mix(.45,1.,smoothstep(0.,.012,d)),tone);}'].join('\n');
  var FULL = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  var SVS = '#version 300 es\nlayout(location=0) in vec3 p;uniform mat4 M;void main(){gl_Position=M*vec4(p,1.);}', SFS = '#version 300 es\nprecision mediump float;void main(){}';
  var GVS = '#version 300 es\nlayout(location=0) in vec3 p;uniform mat4 M;uniform vec4 P;uniform float s;void main(){vec4 w=M*vec4(p,1.);gl_Position=vec4(w.x*P.x-w.z*P.z,w.y*P.y-w.z*P.w,-w.z*1.002-.2,-w.z);gl_PointSize=s/-w.z;}';
  var GFS = '#version 300 es\nprecision mediump float;uniform float a;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(1.-d,0.),2.4)*a;o=vec4(vec3(1.,.6,.2)*g,0.);}';
  var prog, gprog, sprog, U = {}, GU = {}, SM, gbuf, tex, maps, shade, shadeBox, SHADE = 1536;
  function compile(v, f) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (q) { var s = gl.createShader(q[0]); gl.shaderSource(s, q[1]); gl.compileShader(s); gl.attachShader(p, s); });
    gl.linkProgram(p); return p;
  }
  // The graphics card prepares the materials in the background, so the page never freezes
  function prepare(done) {
    var all = [compile(VS, FS), compile(GVS, GFS), compile(SVS, SFS), compile(FULL, BAKE)], x = gl.getExtension('KHR_parallel_shader_compile');
    (function wait() {
      if (gl.isContextLost()) return done(null);
      if (x && !all.every(function (p) { return gl.getProgramParameter(p, x.COMPLETION_STATUS_KHR); })) { setTimeout(wait, 30); return; }
      done(all.every(function (p) { return gl.getProgramParameter(p, gl.LINK_STATUS); }) ? all : null);
    })();
  }
  function lettering() {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 296; var x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 296); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '700 280px Geist, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '18px'; x.fillText('DUKE', 520, 160);
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function blank(w, h) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(w)) + 1, gl.RGBA8, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    var x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameteri(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return t;
  }
  function bake(p) {
    var f = gl.createFramebuffer(), pairs = [[blank(1024, 1024), blank(1024, 1024), 1024], [blank(512, 512), blank(512, 512), 512]];
    gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    pairs.forEach(function (q, k) {
      [0, 1].forEach(function (i) { gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, q[i], 0); });
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.viewport(0, 0, q[2], q[2]);
      gl.uniform1i(gl.getUniformLocation(p, 'K'), k); gl.uniform2f(gl.getUniformLocation(p, 'Z'), q[2], q[2]); gl.drawArrays(gl.TRIANGLES, 0, 3);
      [0, 1].forEach(function (i) { gl.bindTexture(gl.TEXTURE_2D, q[i]); gl.generateMipmap(gl.TEXTURE_2D); });
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteProgram(p); gl.deleteTexture(pairs[1][1]);
    maps = [pairs[0][0], pairs[0][1], pairs[1][0]];
    // Where the sun can't reach
    shade = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shade); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADE, SHADE);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]].forEach(function (q) { gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
    shadeBox = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shadeBox); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shade, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function upload(q) {
    q.data = q.make(); q.n = q.data.length / 10;
    q.vao = gl.createVertexArray(); gl.bindVertexArray(q.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, q.data, gl.STATIC_DRAW); q.data = null;
    [[0, 3, 0], [1, 3, 12], [2, 2, 24], [3, 2, 32]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], gl.FLOAT, false, 40, a[2]); });
    gl.bindVertexArray(null);
  }
  function setup(all) {
    prog = all[0]; gprog = all[1]; sprog = all[2]; SM = gl.getUniformLocation(sprog, 'M'); gl.bindVertexArray(null); bake(all[3]);
    ['M', 'P', 'hot', 'dim', 'lite', 'T', 'A', 'B', 'C', 'S', 'Q'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
    ['M', 'P', 's', 'a'].forEach(function (k) { GU[k] = gl.getUniformLocation(gprog, k); });
    gl.bindVertexArray(null); gbuf = gl.createBuffer(); tex = gl.createTexture(); lettering();
    if (document.fonts && document.fonts.load) document.fonts.load('700 40px Geist').then(function () { lettering(); wake(); });
  }

  // ---------- Matrices ----------
  function mul(a, b) { var o = []; for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; }
  function move(x, y, z) { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]; }
  function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; }
  function rotZ(a) { var c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; }
  function apply(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }

  // ---------- State ----------
  var ORDER = [].map.call(den.querySelectorAll('[data-panel]'), function (p) { return p.dataset.panel; });
  var playing = den.classList.contains('is-playing'); // the dishes pulse while Spotify is on
  window.addEventListener('den:playing', function (e) { playing = e.detail; wake(); });
  var open = null, hover = null, W = 0, H = 0, dpr = 1, wide = true;
  var cam = { x: 0, y: .75, z: 0, d: 20 }, spin = -.75, pitch = .24, vel = 0, drag = null, moved = false, ring = 0, clock = 0, near = 0, mats = {};

  var quality = 1, drift = 1; // sharpness, and how much the station moves by itself (0 = resting)
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
    canvas.width = W * dpr; canvas.height = H * dpr; wide = window.innerWidth > 860;
  }
  function shift() { return wide ? [.36, -.03] : [0, -.07]; }
  function lens() { var f = 1 / Math.tan(14 * RAD), s = shift(); return [f * H / W, f, s[0], s[1]]; }
  function project(v) { var p = lens(), q = shift(); return [(v[0] * p[0] / -v[2] + q[0] + 1) / 2 * W, (1 - v[1] * p[1] / -v[2] - q[1]) / 2 * H, v[2]]; }

  function step(dt) {
    var e = still ? 1 : 1 - Math.exp(-dt * 4.2), sel = open && parts[open], live = dt * drift;
    clock += live; near += ((open === 'random' ? 1 : 0) - near) * e;
    if (!still) ring += live * .22;
    // The station opens at the chosen part: everything above lifts, everything below drops
    Object.keys(parts).forEach(function (k) {
      var q = parts[k], t = [0, 0, 0];
      if (sel) {
        if (typeof q.slot === 'number' && typeof sel.slot === 'number' && q !== sel) t[1] = q.slot > sel.slot ? .5 : -.5;
        if (q.slot === 'pod' && typeof sel.slot === 'number') t[1] = 1 > sel.slot ? .5 : sel.slot === 1 ? 0 : -.5;
        if (q === sel && q.slot === 'pod') t[0] = q.c[0] < 0 ? -.45 : .45;
      }
      for (var n = 0; n < 3; n++) q.off[n] += (t[n] - q.off[n]) * e;
      q.hot += ((k === hover || k === open ? 1 : k === 'music' && playing ? .45 + (still ? 0 : .35 * Math.sin(clock * 3)) : 0) - q.hot) * (still ? 1 : 1 - Math.exp(-dt * 9));
      q.dim = (q.dim === undefined ? 1 : q.dim) + ((sel && q !== sel && k !== 'core' ? .5 : 1) - (q.dim === undefined ? 1 : q.dim)) * e;
    });
    if (!drag) {
      spin += vel * dt; vel *= Math.exp(-dt * 2.2);
      if (sel && sel.face !== undefined) { var gap = ((sel.face - spin + Math.PI) % TAU + TAU) % TAU - Math.PI; spin += gap * e; }
      else if (!still) spin += live * (sel ? .10 : .16);
      pitch += ((.24) - pitch) * e * .4;
    }
    var tilt = mul(rotZ(-.3), rotX(pitch)), st = mul(tilt, rotY(spin));
    var goal = { x: 0, y: .95, z: 0, d: wide ? 19.5 : 23.5 };
    if (sel) {
      var c = sel.slot === 'drone' ? drone(tilt) : apply(st, [sel.c[0] + sel.off[0], sel.c[1] + sel.off[1], sel.c[2]]);
      goal = { x: c[0], y: c[1] - (sel.id === 'home' ? 1 : 0), z: c[2], d: sel.slot === 'drone' ? 6.5 : sel.id === 'off-duty' || sel.id === 'sundays' ? 12.5 : 10.5 };
    } else { var m = apply(tilt, [0, .95, 0]); goal.x = m[0]; goal.y = m[1]; goal.z = 0; }
    ['x', 'y', 'z', 'd'].forEach(function (k) { cam[k] += (goal[k] - cam[k]) * e; });
    var view = move(-cam.x, -cam.y, -cam.z - cam.d);
    mats.station = mul(view, st);
    Object.keys(parts).forEach(function (k) {
      var q = parts[k];
      if (q.slot === 'drone') { var d = drone(tilt); mats[k] = mul(mul(view, move(d[0], d[1], d[2])), mul(rotZ(.35), rotY(still ? .5 : .5 + Math.sin(clock * .5) * .6))); return; }
      var m = mul(mats.station, move(q.off[0], q.off[1], q.off[2]));
      mats[k] = k === 'off-duty' ? mul(m, rotY(ring)) : m;
    });
  }
  // The satellite drifts around the station. While Random is open it waits on the left, out of reach of the dishes (near = 1), so the station stays clear of the text
  function drone(tilt) { var s = still ? 0 : Math.sin(clock * .16), a = (.4 + s * .35) * (1 - near) + (-.5 + s * .08) * near; return apply(tilt, [Math.sin(a) * 2.6 + .3, 2.55 + Math.sin(clock * .7) * .08, Math.cos(a) * (1.2 + near)]); }

  function render() {
    var P = lens(), dark = isDark(), ids = Object.keys(parts);
    // First see the station from the sun, to know what is in shadow
    var c = apply(mats.station, [0, .95, 0]), r = 1 / 5.4, l = [-.5988, .5988, .5312], x = [.6636, 0, .7481], y = [.4480, .8009, -.3974];
    var axis = function (i) { return [x[i] * r, y[i] * r, -l[i] * r, 0]; };
    var see = mul([].concat(axis(0), axis(1), axis(2), [0, 0, 0, 1]), move(-c[0], -c[1], -c[2]));
    gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, shadeBox); gl.viewport(0, 0, SHADE, SHADE); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(sprog); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
    ids.forEach(function (k) { var q = parts[k]; if (!q.vao) return; gl.uniformMatrix4fv(SM, false, mul(see, mats[k])); gl.bindVertexArray(q.vao); gl.drawArrays(gl.TRIANGLES, 0, q.n); });
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    gl.useProgram(prog); gl.uniform4f(U.P, P[0], P[1], P[2], P[3]); gl.uniform1f(U.lite, dark ? 0 : 1);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U.T, 0);
    maps.concat(shade).forEach(function (t, i) { gl.activeTexture(gl.TEXTURE1 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U['ABCS'[i]], i + 1); });
    gl.activeTexture(gl.TEXTURE0); gl.uniformMatrix4fv(U.Q, false, mul([.5, 0, 0, 0, 0, .5, 0, 0, 0, 0, .5, 0, .5, .5, .5, 1], see));
    ids.forEach(function (k) {
      var q = parts[k]; gl.uniformMatrix4fv(U.M, false, mats[k]); gl.uniform1f(U.hot, q.hot); gl.uniform1f(U.dim, q.dim);
      if (q.vao) { gl.bindVertexArray(q.vao); gl.drawArrays(gl.TRIANGLES, 0, q.n); }
    });
    gl.bindVertexArray(null);
    // Soft light spilling out of the joints
    var o = function (k) { return parts[k].off[1]; };
    var pts = [[0, 3.1 + (o('crew') + o('music')) / 2, 0], [0, 2.42 + (o('music') + o('school')) / 2, 0], [0, .87 + (o('school') + o('off-duty')) / 2, 0], [0, 0 + (o('off-duty') + o('sundays')) / 2, 0], [0, -1.5 + (o('sundays') + o('home')) / 2, 0]];
    gl.useProgram(gprog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([].concat.apply([], pts)), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.uniformMatrix4fv(GU.M, false, mats.station); gl.uniform4f(GU.P, P[0], P[1], P[2], P[3]);
    gl.uniform1f(GU.s, P[1] * H * dpr * .5 * 2.6); gl.uniform1f(GU.a, dark ? .3 : .12);
    gl.drawArrays(gl.POINTS, 0, pts.length);
  }

  // Which part is under the pointer?
  function pick(x, y) {
    var best = null, near = -1e9, P = lens();
    ORDER.forEach(function (k) {
      if (parts[k]) parts[k].picks.forEach(function (s) {
        var v = apply(mats[k], s), q = project(v), r = s[3] * P[1] / -v[2] * H / 2;
        if (Math.hypot(q[0] - x, q[1] - y) < r && v[2] + s[3] > near) { near = v[2] + s[3]; best = k; }
      });
    });
    return best;
  }

  // Full speed while someone is using it, about 24 frames a second while it turns by
  // itself, and nothing at all after 25 quiet seconds. Slow computers get a less sharp
  // picture first, and if that isn't enough, a station that only moves when it's used.
  var raf = 0, last = 0, onScreen = true, tick = 0, drew = false, busyUntil = 0, restAt = 0, calm = false, slow = [];
  function measure(gap) {
    if (gap > 1000) return;
    slow.push(gap); if (slow.length < 14) return;
    var typical = slow.sort(function (a, b) { return a - b; })[7]; slow = [];
    if (typical < 34) return;
    if (quality > .5) { quality = quality > .7 ? .7 : .5; resize(); }
    else if (typical > 50) calm = true;
  }
  function loop(t) {
    raf = 0; if (!onScreen || document.hidden || den.classList.contains('is-covered')) { drew = false; return; }
    if (drew) measure(t - tick); tick = t; drew = false;
    var busy = t < busyUntil || drag || Math.abs(vel) > .05;
    if (!busy && t - last < 38) { raf = requestAnimationFrame(loop); return; }
    var dt = Math.max(.001, Math.min(.1, (t - last) / 1000)); last = t;
    var moving = !still && !calm && t < restAt;
    drift += ((moving ? 1 : 0) - drift) * Math.min(1, dt * 2.5);
    step(dt); render(); drew = true;
    if (!still && (busy || moving || drift > .02)) raf = requestAnimationFrame(loop); else drew = false;
  }
  function wake() {
    var t = performance.now(); busyUntil = t + 1600; restAt = t + 25000;
    if (gl && prog && !raf) { last = t - 16; raf = requestAnimationFrame(loop); }
  }

  // ---------- Panels ----------
  var links = den.querySelectorAll('[data-go]');
  function setHover(k) {
    if (k === hover) return; hover = k;
    links.forEach(function (a) { a.classList.toggle('is-hot', a.dataset.go === k); }); wake();
  }
  function show(k, focus, quiet) {
    if (ORDER.indexOf(k) < 0) k = null;
    var was = open; open = k; hover = null;
    links.forEach(function (a) { a.classList.remove('is-hot'); });
    den.classList.toggle('is-open', !!k); den.dataset.part = k || '';
    den.querySelectorAll('[data-panel]').forEach(function (p) { p.classList.toggle('is-on', p.dataset.panel === k); });
    if (focus) {
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
      var el = k ? den.querySelector('[data-panel="' + k + '"] h2') : den.querySelector('[data-go="' + was + '"]');
      if (el && !quiet) el.focus({ preventScroll: true });
    }
    wake();
  }
  // quiet: clicked on the station itself, so there is no keyboard focus to put back
  function go(k, quiet) { den.classList.add('can-move'); history.pushState(null, '', k ? '#' + k : location.pathname + location.search); show(k, true, quiet); }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(a.dataset.go); });
    a.addEventListener('mouseenter', function () { setHover(a.dataset.go); }); a.addEventListener('mouseleave', function () { setHover(null); });
    a.addEventListener('focus', function () { setHover(a.dataset.go); }); a.addEventListener('blur', function () { setHover(null); });
  });
  den.querySelector('[data-back]').addEventListener('click', function () { go(null); });
  den.querySelector('[data-next]').addEventListener('click', function () { go(ORDER[(ORDER.indexOf(open) + 1) % ORDER.length]); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) go(null); });
  window.addEventListener('popstate', function () { show(location.hash.slice(1).split('/')[0] || null, false); });

  // ---------- Clocks ----------
  function times() {
    den.querySelectorAll('[data-zone]').forEach(function (el) {
      try { el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.zone }).format(new Date()); } catch (e) {}
    });
  }
  times(); setInterval(times, 10000);

  // ---------- Start ----------
  // Without WebGL the panels simply stay listed on the page
  function plain() { gl = null; canvas.remove(); den.classList.remove('has-3d'); den.classList.add('no-3d'); }
  if (!gl) { plain(); return; }
  den.classList.add('has-3d');

  canvas.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; moved = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', function (e) {
    var b = canvas.getBoundingClientRect();
    if (!drag) { if (e.pointerType === 'mouse') { var k = pick(e.clientX - b.left, e.clientY - b.top); setHover(k === open ? null : k); canvas.style.cursor = !k ? 'grab' : k === open ? 'zoom-out' : 'pointer'; } return; }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t) / 1000;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true; canvas.style.cursor = 'grabbing';
    spin += dx * .008; pitch = Math.max(-.7, Math.min(1, pitch + dy * .005)); vel = Math.max(-4, Math.min(4, dx * .008 / dt));
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; wake();
  });
  // Click a part to open it, and click it again to go back to the whole station.
  // The short wait keeps a double click from opening and closing it at once.
  var openedAt = -1e9;
  canvas.addEventListener('pointerup', function (e) {
    var b = canvas.getBoundingClientRect(); drag = null; canvas.style.cursor = 'grab';
    if (!moved) { var k = pick(e.clientX - b.left, e.clientY - b.top); if (!k) return; if (k !== open) { openedAt = e.timeStamp; go(k); } else if (e.timeStamp - openedAt > 450) go(null, true); }
  });
  canvas.addEventListener('pointercancel', function () { drag = null; });
  canvas.addEventListener('pointerleave', function () { setHover(null); });

  var backdrop = function () { drawSky(); drawEarth(); wake(); };
  var rz; window.addEventListener('resize', function () { resize(); wake(); clearTimeout(rz); rz = setTimeout(backdrop, 120); });
  new MutationObserver(backdrop).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  darkMq.addEventListener('change', backdrop);
  document.addEventListener('visibilitychange', wake);
  var stir = function () { if (!raf) wake(); };
  window.addEventListener('pointermove', stir, { passive: true }); window.addEventListener('scroll', stir, { passive: true });
  new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; wake(); }).observe(canvas);
  setInterval(function () { if (!document.hidden && onScreen) drawEarth(); }, 600000);

  resize(); show(location.hash.slice(1).split('/')[0] || null, false); step(.016);
  if (open) for (i = 0; i < 90; i++) step(.05); // arrive already at the linked part
  // One job at a time, so the page keeps answering while the station comes together
  var jobs = [drawSky, drawEarth], built = false;
  function next() { var job = jobs.shift(); if (!job) { if (built) render(); return; } job(); wake(); setTimeout(next); }
  prepare(function (all) {
    if (!all) { plain(); return; }
    var idle = !jobs.length;
    jobs.push(function () { setup(all); });
    Object.keys(parts).forEach(function (k) { jobs.push(function () { upload(parts[k]); }); });
    jobs.push(function () { built = true; }); if (idle) setTimeout(next);
  });
  setTimeout(next);
  }
})();
