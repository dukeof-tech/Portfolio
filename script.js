// Duke · Portfolio interactions
(function () {
  var root = document.documentElement;

  // ---------- Theme toggle (follows system by default) ----------
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
  }
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  // ---------- Reveal on scroll ----------
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- Active nav link ----------
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) navIo.observe(target);
    });
  }

  // ---------- Design <-> Code switch ----------
  var sw = document.querySelector('.switch');
  var stage = document.querySelector('.dc-stage');
  if (sw && stage) {
    var panes = { design: stage.querySelector('.dc-design'), code: stage.querySelector('.dc-code') };
    sw.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.dataset.view;
        stage.dataset.view = view;
        sw.classList.toggle('is-code', view === 'code');
        sw.querySelectorAll('button').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        panes.design.setAttribute('aria-hidden', view === 'code' ? 'true' : 'false');
        panes.code.setAttribute('aria-hidden', view === 'design' ? 'true' : 'false');
      });
    });
  }

  // ---------- Draggable skill pills ----------
  document.querySelectorAll('.pill').forEach(function (pill) {
    var startX, startY, baseX = 0, baseY = 0;
    pill.addEventListener('pointerdown', function (e) {
      startX = e.clientX; startY = e.clientY;
      pill.setPointerCapture(e.pointerId);
      pill.classList.add('dragging');
    });
    pill.addEventListener('pointermove', function (e) {
      if (!pill.classList.contains('dragging')) return;
      pill.style.setProperty('--x', baseX + e.clientX - startX + 'px');
      pill.style.setProperty('--y', baseY + e.clientY - startY + 'px');
    });
    function end(e) {
      if (!pill.classList.contains('dragging')) return;
      baseX += e.clientX - startX; baseY += e.clientY - startY;
      pill.classList.remove('dragging');
    }
    pill.addEventListener('pointerup', end);
    pill.addEventListener('pointercancel', end);
  });

  // ---------- Istanbul local time ----------
  var timeEl = document.getElementById('local-time');
  function tick() {
    if (!timeEl) return;
    try {
      timeEl.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul'
      }).format(new Date());
    } catch (e) { timeEl.textContent = ''; }
  }
  tick();
  setInterval(tick, 30000);

  // ---------- Copy email ----------
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      var done = function () {
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });

  // ---------- Contact form -> opens email app ----------
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('input', function (e) { e.target.setCustomValidity(''); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Spaces alone don't count as an answer
      var blank = ['name', 'message'].map(function (n) { return form.elements[n]; })
        .find(function (el) { return !el.value.trim(); });
      if (blank) {
        blank.setCustomValidity(blank.name === 'name' ? 'Please add your name.' : 'Please write a short message.');
        blank.reportValidity();
        return;
      }
      var d = new FormData(form);
      var subject = 'New enquiry: ' + d.get('type') + ' (from ' + d.get('name') + ')';
      var body = d.get('message') + '\n\n—\n' + d.get('name') + '\n' + d.get('email');
      window.location.href = 'mailto:adeyemidennis9@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  // ---------- Footer year ----------
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  // About photos: hover (or tap) the stack to shuffle which photo is on top
  var stack = document.querySelector('.photo-stack');
  var backImg = stack && stack.querySelector('.frame-back img');
  if (backImg) {
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var frontCard = stack.querySelector('.frame-front');
    var backCard = stack.querySelector('.frame-back');
    var busy = false;
    var enableShuffle = function () {
      if (!stack.contains(backCard) || stack.classList.contains('can-shuffle')) return;
      stack.classList.add('can-shuffle');
      stack.setAttribute('role', 'button');
      stack.setAttribute('tabindex', '0');
      stack.setAttribute('aria-label', 'Shuffle photos');
      stack.setAttribute('aria-pressed', 'false');
      var hint = document.createElement('p');
      hint.className = 'photo-hint';
      hint.textContent = (canHover ? 'Hover' : 'Tap') + ' to shuffle ↺';
      stack.appendChild(hint);
    };
    var shuffle = function () {
      if (busy || !stack.classList.contains('can-shuffle')) return;
      busy = true;
      var swapped = stack.classList.toggle('is-swapped');
      var goingBack = swapped ? frontCard : backCard;
      var comingUp = swapped ? backCard : frontCard;
      goingBack.classList.add('to-back');
      comingUp.classList.add('to-front');
      stack.setAttribute('aria-pressed', swapped ? 'true' : 'false');
      setTimeout(function () {
        goingBack.classList.remove('to-back');
        comingUp.classList.remove('to-front');
        busy = false;
      }, 720);
    };
    if (backImg.complete && backImg.naturalWidth) enableShuffle();
    else backImg.addEventListener('load', enableShuffle);
    if (canHover) stack.addEventListener('mouseenter', shuffle);
    else stack.addEventListener('click', shuffle);
    stack.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shuffle(); }
    });
  }

  // Live project previews: each plays only while it's on screen
  var previews = document.querySelectorAll('[data-preview]');
  if (previews.length) {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var naira = function (n) { return '₦' + Math.round(n).toLocaleString('en-NG'); };
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var tween = function (ms, fn) {
      return new Promise(function (resolve) {
        var start = null;
        var step = function (now) {
          if (start === null) start = now;
          var t = Math.min((now - start) / ms, 1);
          fn(t);
          if (t < 1) requestAnimationFrame(step); else resolve();
        };
        requestAnimationFrame(step);
      });
    };

    var players = {
      fewsure: function (el) {
        var amount = el.querySelector('[data-amount]');
        var saved = el.querySelector('[data-saved]');
        var total = 18450000;
        return {
          final: function () { amount.textContent = naira(total); saved.textContent = naira(total); el.classList.add('is-built'); },
          cycle: function () {
            el.classList.remove('is-built');
            amount.textContent = naira(0); saved.textContent = naira(0);
            return wait(500)
              .then(function () { return tween(1400, function (t) { amount.textContent = naira(total * ease(t)); }); })
              .then(function () { el.classList.add('is-built'); return tween(2300, function (t) { saved.textContent = naira(total * t); }); })
              .then(function () { return wait(2600); });
          }
        };
      },
      village: function (el) {
        var timer = el.querySelector('[data-timer]');
        var state = el.querySelector('[data-state]');
        var bar = el.querySelector('.pv-vh-bar');
        var C = 326.7, secs = 45;
        var show = function (t) {
          var left = Math.ceil(secs * (1 - t));
          timer.textContent = '00:' + (left < 10 ? '0' : '') + left;
          bar.style.strokeDashoffset = String(C * (1 - t));
        };
        return {
          final: function () { show(1); state.textContent = 'Done'; el.classList.add('is-done'); },
          cycle: function () {
            el.classList.remove('is-done'); state.textContent = 'Washing'; show(0);
            return wait(500)
              .then(function () { return tween(3200, show); })
              .then(function () { state.textContent = 'Done'; el.classList.add('is-done'); return wait(2800); });
          }
        };
      },
      bible: function (el) {
        var heard = el.querySelector('[data-heard]');
        var verse = el.querySelector('[data-verse]');
        var ref = el.querySelector('[data-ref]');
        var lines = [
          { said: '“…turn with me to John 3:16”', text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', ref: 'John 3:16 · KJV' },
          { said: '“The Lord is my shepherd…”', text: 'The LORD is my shepherd; I shall not want.', ref: 'Psalm 23:1 · KJV' },
          { said: '“…Philippians 4:13 says”', text: 'I can do all things through Christ which strengtheneth me.', ref: 'Philippians 4:13 · KJV' }
        ];
        var n = 0;
        var put = function (l) { verse.textContent = l.text; ref.textContent = l.ref; };
        return {
          final: function () { heard.textContent = lines[0].said; put(lines[0]); el.classList.add('is-shown'); },
          cycle: function () {
            var l = lines[n++ % lines.length];
            el.classList.remove('is-shown');
            el.classList.add('is-listening');
            heard.textContent = '';
            return wait(500)
              .then(function () { return tween(1300, function (t) { heard.textContent = l.said.slice(0, Math.round(l.said.length * t)); }); })
              .then(function () { return wait(350); })
              .then(function () { put(l); el.classList.add('is-shown'); return wait(3400); })
              .then(function () { el.classList.remove('is-shown'); return wait(450); });
          }
        };
      }
    };

    previews.forEach(function (el) {
      var kind = el.getAttribute('data-preview');
      var make = players[kind];
      if (!make) return;
      var p = make(el);
      if (reduced || !('IntersectionObserver' in window)) { p.final(); return; }
      var visible = false, running = false;
      var loop = function () {
        if (!visible) { running = false; return; }
        running = true;
        p.cycle().then(loop);
      };
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          visible = en.isIntersecting;
          if (visible && !running) loop();
        });
      }, { threshold: 0.35 }).observe(el);
    });
  }

  // Hero: photos take turns inside the name
  var cycler = document.querySelector('[data-cycle]');
  if (cycler && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var shots = function () { return cycler.querySelectorAll('img'); };
    var idx = 0, timer = null, onScreen = true;
    var next = function () {
      var imgs = shots();
      if (imgs.length < 2) return;
      imgs[idx % imgs.length].classList.remove('is-on');
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add('is-on');
      cycler.classList.add('bump');
      setTimeout(function () { cycler.classList.remove('bump'); }, 280);
    };
    var start = function () { if (!timer && onScreen && !document.hidden) timer = setInterval(next, 2200); };
    var stop = function () { clearInterval(timer); timer = null; };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        if (onScreen) start(); else stop();
      }).observe(cycler);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    start();
  }

  // Experience: pick a company to change the photo and details
  var xp = document.querySelector('[data-xp]');
  if (xp) {
    var names = xp.querySelectorAll('.xp-name');
    var layers = xp.querySelectorAll('.xp-layer');
    var panels = xp.querySelectorAll('.xp-panel');
    var current = 0;
    var select = function (i) {
      if (i === current) return;
      current = i;
      names.forEach(function (b, k) {
        b.classList.toggle('is-active', k === i);
        b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      });
      layers.forEach(function (l, k) { l.classList.toggle('is-on', k === i); });
      panels.forEach(function (p, k) {
        var on = k === i;
        p.classList.toggle('is-on', on);
        p.inert = !on;
        if (on) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true');
      });
    };
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    names.forEach(function (b) {
      var i = Number(b.getAttribute('data-index'));
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('focus', function () { select(i); });
      if (fine) b.addEventListener('mouseenter', function () { select(i); });
    });
  }
})();
