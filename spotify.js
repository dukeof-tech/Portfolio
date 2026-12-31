// The Music part of the Den: shows what's playing on Spotify, from /api/spotify
(function () {
  var box = document.querySelector('[data-spotify]');
  if (!box) return;
  var den = document.querySelector('.den'), tag = document.querySelector('[data-spotify-tag]');
  var $ = function (k) { return box.querySelector('[data-sp="' + k + '"]'); };
  var data = null, timer = 0, ticker = 0;

  function ago(iso) {
    var m = Math.round((Date.now() - new Date(iso)) / 60000);
    if (!(m >= 0)) return '';
    if (m < 2) return 'just now';
    var rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    return m < 60 ? rtf.format(-m, 'minute') : m < 1440 ? rtf.format(-Math.round(m / 60), 'hour') : rtf.format(-Math.round(m / 1440), 'day');
  }
  function clock(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function isOpen() { return den.dataset.part === 'music' || den.classList.contains('no-3d'); }

  function progress() {
    if (!data || data.state !== 'playing') return;
    var at = Math.max(0, Math.min(data.duration, data.progress + Date.now() - data.asOf));
    $('bar').style.transform = 'scaleX(' + at / data.duration + ')';
    $('time').textContent = clock(at) + ' / ' + clock(data.duration);
  }
  function paint() {
    var s = data ? data.state : 'off', on = s === 'playing';
    box.dataset.state = s;
    tag.textContent = on ? 'Playing now' : '';
    tag.classList.toggle('is-live', on);
    den.classList.toggle('is-playing', on);
    window.dispatchEvent(new CustomEvent('den:playing', { detail: on }));
    $('status').textContent = on ? 'Playing now' : s === 'recent' ? 'Last played ' + ago(data.playedAt) : 'Spotify is quiet right now. Try again later.';
    if (s === 'off') return;
    $('title').textContent = data.title;
    $('artist').textContent = data.artists.join(', ');
    $('link').href = data.url || 'https://open.spotify.com';
    $('art').hidden = !data.art;
    // The cover comes from Spotify, so it's only loaded once someone opens Music
    if (data.art && isOpen() && $('art').getAttribute('src') !== data.art) { $('art').alt = 'Cover of ' + data.album; $('art').src = data.art; }
    progress();
  }
  function load() {
    clearTimeout(timer);
    if (document.hidden) return;
    fetch('/api/spotify').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { data = d; }, function () { data = null; })
      .then(function () {
        paint();
        clearTimeout(timer);
        if (!isOpen()) return;
        var left = data && data.state === 'playing' ? data.duration - data.progress - (Date.now() - data.asOf) : 1e9;
        timer = setTimeout(load, Math.max(8000, Math.min(30000, left + 1500)));
      });
  }
  new MutationObserver(function () {
    clearInterval(ticker); clearTimeout(timer);
    if (isOpen()) { if (data) paint(); load(); ticker = setInterval(progress, 1000); }
  }).observe(den, { attributes: true, attributeFilter: ['data-part'] });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
  load();
  if (isOpen()) ticker = setInterval(progress, 1000);
})();
