/* Alter Ego Interactive */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  const wide = matchMedia('(min-width: 760px)');
  const sharp = matchMedia('(min-width:1180px), (min-width:760px) and (min-resolution:1.5dppx)'); /* index.html'deki panel resimleriyle aynı koşul */
  const videos = $('video');

  /* ---------- Donanım ivmesi kapalıysa sayfa hafif çalışır ---------- */
  const slow = (() => {
    try {
      const c = document.createElement('canvas'), o = { failIfMajorPerformanceCaveat: true };
      const gl = c.getContext('webgl', o);
      if (!gl) return true;
      const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
      return false;
    } catch (e) { return true; }
  })();
  let lite = slow || /[?&]lite\b/.test(location.search);
  root.classList.toggle('lite', lite);

  /* ---------- Dil: iki dil de HTML'de durur, CSS yalnızca seçileni gösterir ---------- */
  const say = (tr, en) => (root.lang === 'tr' ? tr : en);
  const langBtns = $('[data-lang]');
  const markLang = () => langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === root.lang)));
  langBtns.forEach((b) => b.addEventListener('click', () => {
    root.lang = b.dataset.lang; store('lang', root.lang); markLang(); nameStill();
    videos.forEach((v) => { if (v.dataset.w.includes('{lang}') && v.src) { v.src = pick(v); sync(); } });
  }));
  markLang();

  /* ---------- Görüntüler: yaklaşınca iner, görününce oynar, çıkınca durur ---------- */
  let motion = store('motion') !== 'off' && !(navigator.connection && navigator.connection.saveData);
  const panel = (v) => !!v.closest('.panels');
  const pick = (v) => {
    const big = (panel(v) ? sharp : wide).matches;
    return (big ? v.dataset.w : v.dataset.t).replace('{lang}', root.lang);
  };
  let turn = 0, moving = 0;
  /* Hafif modda aynı anda tek video oynar: ekranı en çok dolduran bölüm, ilk ekrandaysa sırayla bir panel */
  const single = () => {
    const best = videos.filter((v) => !panel(v)).reduce((m, v) => ((v.area || 0) > (m ? m.area : 0) ? v : m), null);
    const row = videos.filter((v) => panel(v) && v.shown);
    return row.length && (!best || row[0].area > .5) ? row[turn % row.length] : best;
  };
  const sync = () => {
    const one = lite ? single() : null;
    videos.forEach((v) => {
      if (motion && !moving && v.shown && (!lite || v === one)) {
        if (!v.src) v.src = pick(v);
        if (v.paused) { const p = v.play(); if (p) p.catch(() => {}); }
      } else if (!v.paused) v.pause();
    });
  };
  videos.forEach((v) => v.addEventListener('playing', () => v.classList.add('on')));
  const watch = () => {
    const near = new IntersectionObserver((es, io) => es.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting && motion) { if (!v.src) { v.preload = 'auto'; v.src = pick(v); } io.unobserve(v); }
    }), { rootMargin: '25% 0px' });
    const seen = new IntersectionObserver((es) => { es.forEach((e) => { e.target.area = e.intersectionRatio; e.target.shown = e.intersectionRatio >= .12; }); sync(); }, { threshold: [0, .12, .3, .5, .7, .9] });
    videos.forEach((v) => { if (!lite) near.observe(v); seen.observe(v); }); /* hafif modda video ancak oynayacağı an iner */
  };
  if (document.readyState === 'complete') watch(); else addEventListener('load', watch);
  /* Ekran kartı zayıfsa da aynısı: açılıştan sonra 2,5 saniye boyunca 40 karenin altında kalan sayfa hafifler */
  if (!lite) addEventListener('load', () => setTimeout(() => {
    let n = 0, t0 = 0;
    const count = (t) => {
      if (document.hidden || !document.hasFocus() || !motion) return; /* arkadaki pencere zaten yavaşlatılır, yanıltır */
      if (!t0) t0 = t; else n += 1;
      if (t - t0 < 2500) requestAnimationFrame(count);
      else if (n / ((t - t0) / 1000) < 40) { lite = true; root.classList.add('lite'); sync(); }
    };
    requestAnimationFrame(count);
  }, 1500));
  /* Hafif modda sayfa kayarken video bekler, kaydırma bitince sürer */
  addEventListener('scroll', () => {
    if (!lite) return;
    const first = !moving; clearTimeout(moving);
    moving = setTimeout(() => { moving = 0; sync(); }, 160);
    if (first) sync();
  }, { passive: true });
  setInterval(() => { if (lite && motion && !document.hidden) { turn += 1; sync(); } }, 5000);

  /* ---------- Bütün hareketi durduran tek düğme ---------- */
  const still = document.querySelector('.still');
  const nameStill = () => still.setAttribute('aria-label', motion ? say('Hareketi durdur', 'Pause motion') : say('Hareketi başlat', 'Play motion'));
  const setMotion = (on) => { motion = on; root.classList.toggle('motion-off', !on); nameStill(); sync(); };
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
