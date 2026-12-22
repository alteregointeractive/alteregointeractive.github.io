/* Alter Ego Interactive */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 760px)');

  /* ---------- Dil: iki dil de HTML'de durur, CSS yalnızca seçileni gösterir ---------- */
  const say = (tr, en) => (root.lang === 'tr' ? tr : en);
  const langBtns = $('[data-lang]');
  const markLang = () => langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === root.lang)));
  langBtns.forEach((b) => b.addEventListener('click', () => {
    root.lang = b.dataset.lang; store('lang', root.lang); markLang();
    videos.forEach((v) => { if (v.dataset.w && v.dataset.w.includes('{lang}') && v.src) { v.src = pick(v); if (v.seen && motion) play(v); } });
  }));
  markLang();

  /* ---------- Görüntüler: ekrana girince iner ve oynar, çıkınca durur ---------- */
  const videos = $('video');
  let motion = store('motion') !== 'off' && !(navigator.connection && navigator.connection.saveData);
  const pick = (v) => (v.dataset.src || (wide.matches ? v.dataset.w : v.dataset.t)).replace('{lang}', root.lang);
  const play = (v) => {
    if (!v.src) v.src = pick(v);
    const p = v.play();
    if (p) p.catch(() => {});
  };
  videos.forEach((v) => v.addEventListener('playing', () => v.classList.add('on')));
  const watch = () => {
    const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
      v.seen = isIntersecting;
      if (isIntersecting && motion) play(v); else if (!v.paused) v.pause();
    }), { rootMargin: '10% 0px' });
    videos.forEach((v) => io.observe(v));
  };
  if (document.readyState === 'complete') watch(); else addEventListener('load', watch);

  /* ---------- İlk ekran: parçacıklar, süzülen uzaylı, fareyle derinlik ---------- */
  const panels = document.querySelector('.panels');
  const fx = panels.querySelector('.fx');
  const g = fx.getContext('2d');
  const alien = panels.querySelector('.alien');
  const ag = alien.getContext('2d');
  const art = new Image();
  const setAlien = () => { const s = innerWidth < 760 ? '-s' : ''; art.src = `${alien.dataset.src}${s}.webp`; };
  art.onload = () => { alien.width = art.width; alien.height = art.height; drawAlien(0); };
  setAlien();

  const drawAlien = (t) => {
    const { width: w, height: h } = art; if (!w) return;
    const step = h > 600 ? 4 : 3, m = w * .06;
    ag.clearRect(0, 0, w, h);
    for (let y = 0; y < h; y += step) {
      const k = y / h; /* baş sakin, dokunaçlar aşağı indikçe daha çok dalgalanır */
      const dx = Math.sin(t * 1.5 - k * 7) * m * (.12 + k * k * .55) + Math.sin(t * .8) * m * .25;
      ag.drawImage(art, 0, y, w, step + 1, dx, y + Math.sin(t * 1.1) * h * .008, w, step + 1);
    }
  };

  const dot = (stops) => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    stops.forEach(([o, col]) => r.addColorStop(o, col)); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return c;
  };
  const R = Math.random;
  /* Her panelin havası: oyunun kendi parçacığı. u, v sahne içindeki yer (0-1). */
  const air = {
    'p-shadeleash': { n: 26, add: true, img: dot([[0, '#f3dcff'], [.25, 'rgba(190,120,255,.8)'], [1, 'rgba(120,50,255,0)']]), make: () => ({ u: R(), v: 1.05, s: .006 + R() * .012, du: (R() - .5) * .02, dv: -.03 - R() * .05, l: 9 }) },
    'p-furnace': { n: 60, add: true, img: dot([[0, '#fff3c4'], [.22, 'rgba(255,170,50,.95)'], [1, 'rgba(255,60,0,0)']]), make: () => ({ u: .2 + R() * .65, v: .75 + R() * .3, s: .005 + R() * .014, du: (R() - .5) * .07, dv: -.12 - R() * .2, l: 3.4 }) },
    'p-xeno': { n: 26, add: true, img: dot([[0, '#eafffb'], [.2, 'rgba(90,250,230,.75)'], [1, 'rgba(0,160,200,0)']]), make: () => ({ u: R(), v: R(), s: .004 + R() * .012, du: (R() - .5) * .03, dv: -.01 - R() * .03, l: 7 }) },
    'p-keske': { n: 24, img: null, make: () => ({ u: R() * 1.2, v: -.03, s: .003 + R() * .006, du: -.08, dv: .12 + R() * .22, l: 7, c: R() > .5 ? '#c9bda6' : '#8d8496' }) },
    'p-ptyps': { n: 12, img: dot([[0, 'rgba(74,48,56,.6)'], [.5, 'rgba(84,54,62,.28)'], [1, 'rgba(84,54,62,0)']]), make: () => ({ u: .43 + R() * .1, v: .3, s: .05, gs: .035, du: .045 + R() * .02, dv: -.03 - R() * .012, l: 6 }) },
  };
  const scenes = $('.panel', panels).map((el) => {
    const key = [...el.classList].find((c) => air[c]), a = air[key];
    const ps = Array.from({ length: Math.round(a.n * (innerWidth < 760 ? .5 : 1)) }, () => { const p = a.make(); p.t = R() * p.l; return p; });
    return { el, stage: el.querySelector('.stage'), a, ps };
  });

  let dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); fx.width = panels.clientWidth * dpr; fx.height = panels.clientHeight * dpr; };
  size(); addEventListener('resize', size);

  const drawAir = (dt) => {
    const box = panels.getBoundingClientRect(), H = box.height;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, box.width, H);
    const slant = parseFloat(getComputedStyle(panels).getPropertyValue('--k')) * H;
    scenes.forEach(({ el, stage, a, ps }) => {
      const p = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
      const x0 = p.left - box.left, x1 = p.right - box.left, sx = s.left - box.left, sy = s.top - box.top;
      const last = el === scenes[scenes.length - 1].el && innerWidth >= 1180;
      g.save(); g.beginPath(); g.moveTo(x0 + slant, 0); g.lineTo(x1, 0); g.lineTo(last ? x1 : x1 - slant, H); g.lineTo(x0, H); g.closePath(); g.clip();
      g.globalCompositeOperation = a.add ? 'lighter' : 'source-over';
      ps.forEach((q) => {
        q.t += dt; if (q.t > q.l) { Object.assign(q, a.make()); q.t = 0; }
        const k = q.t / q.l, r = (q.s + (q.gs || 0) * q.t) * s.width;
        const x = sx + (q.u + q.du * q.t + Math.sin(q.t * 2 + q.s * 900) * .008) * s.width, y = sy + (q.v + q.dv * q.t) * s.height;
        g.globalAlpha = Math.min(1, k * 6, (1 - k) * 2.2);
        if (a.img) g.drawImage(a.img, x - r * 2, y - r * 2, r * 4, r * 4); else { g.fillStyle = q.c; const z = Math.max(2, Math.round(r)); g.fillRect(Math.round(x / 2) * 2, Math.round(y / 2) * 2, z, z); }
      });
      g.restore();
    });
  };

  let mx = 0, my = 0, px = 0, py = 0, last = 0, seen = true, raf = 0;
  if (!calm) panels.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = panels.getBoundingClientRect(); mx = ((e.clientX - b.left) / b.width - .5) * -2; my = ((e.clientY - b.top) / b.height - .5) * -2;
  });
  const frame = (now) => {
    raf = 0; if (!motion || !seen || document.hidden) { last = 0; return; }
    if (last && now - last < 15) { go(); return; } /* hızlı ekranlarda da en çok 60 kare */
    const dt = last ? Math.min(.05, (now - last) / 1000) : .016, t = now / 1000; last = now;
    if (!calm) {
      px += (mx - px) * .06; py += (my - py) * .06;
      panels.style.setProperty('--px', (px + Math.sin(t * .35) * .35).toFixed(3)); panels.style.setProperty('--py', py.toFixed(3));
    }
    drawAlien(t); drawAir(dt); raf = requestAnimationFrame(frame);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(panels);
  document.addEventListener('visibilitychange', go);

  /* ---------- Bütün hareketi durduran tek düğme ---------- */
  const still = document.querySelector('.still');
  const setMotion = (on) => {
    motion = on; root.classList.toggle('motion-off', !on);
    still.setAttribute('aria-label', on ? say('Hareketi durdur', 'Pause motion') : say('Hareketi başlat', 'Play motion'));
    videos.forEach((v) => { if (!on) v.pause(); else if (v.seen) play(v); });
    if (on) go();
  };
  still.removeAttribute('aria-pressed');
  still.addEventListener('click', () => { setMotion(!motion); store('motion', motion ? 'on' : 'off'); });
  setMotion(motion);

  /* ---------- Telefonda linkler ekrandan çıkınca üst şeritte Discord ve itch.io kalır ---------- */
  new IntersectionObserver(([e]) => {
    root.classList.toggle('past-links', !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(document.querySelector('.links'));

  /* ---------- Telefondan gelen, oyun linkini kendine göndersin ---------- */
  const send = document.querySelector('.send');
  if (send && matchMedia('(hover: none) and (pointer: coarse)').matches) {
    const url = 'https://alteregointeractive.itch.io/';
    const said = send.querySelector('.said');
    send.hidden = false;
    document.getElementById('send').addEventListener('click', async () => {
      if (navigator.share) {
        try { await navigator.share({ title: 'Alter Ego Interactive', url }); return; }
        catch (e) { if (e.name === 'AbortError') return; }
      }
      try {
        await navigator.clipboard.writeText(url);
        said.textContent = say('Link kopyalandı.', 'Link copied.');
      } catch (e) {
        said.textContent = url;
      }
    });
  }
})();
