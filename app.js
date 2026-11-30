(() => {
  'use strict';

  const I18N = {
    en: {
      pageTitle: 'Alter Ego Interactive',
      navGames: 'Games',
      navLinks: 'Links',
      heroHeadline: 'We make the games we want to play.',

      secFeatured: 'Latest Release',
      furnaceEyebrow: 'Action FPS · Wave Defense',
      furnaceDesc: 'Killing enemies does not pay. Feeding their bodies into the giant dungeon furnace does. Fight through 10 nights with 8 weapons, automate kill corridors with traps, and take down the Orc Warlord.',
      specPlatLabel: 'Platforms',
      specPlatVal: 'Browser (WebGL) & Windows',
      specPriceLabel: 'Price',
      specPriceVal: 'Free on itch.io',
      specArsenalLabel: 'Arsenal',
      specArsenalVal: '8 Weapons & Melee',
      specModeLabel: 'Modes',
      specModeVal: '10 Nights, Boss & Endless',
      furnaceCta: 'Play on itch.io',

      secArchive: 'More Games',
      secArchiveSub: 'Hover or tap preview for gameplay',
      previewBtn: 'Gameplay',
      coverBtn: 'Cover',
      playCta: 'Play on itch.io',

      keskeMeta: 'Atmospheric Adventure · Time Loop',
      keskeDesc: 'Relive the same earthquake night again and again. Every loss leaves you with an "I wish...".',
      keskePlat: 'Browser & Windows',

      xenoMeta: 'Strategic Card Battle · Sci-Fi',
      xenoDesc: 'Beat the alien commander at cards before the laser countdown hits zero. 10 minutes to save Earth.',
      xenoPlat: 'Browser & Windows',

      secStudio: 'Studio & Links',
      bumboQuote: '"Not saying this just because they drew me, but the games are genuinely good."',
      itchTitle: 'All Our Games on itch.io',
      itchDesc: 'Play directly in your browser or download the PC builds for free.'
    },
    tr: {
      pageTitle: 'Alter Ego Interactive',
      navGames: 'Oyunlar',
      navLinks: 'Bağlantılar',
      heroHeadline: 'Sadece oynamak istediğimiz oyunları\u00A0yapıyoruz.',

      secFeatured: 'Yeni Çıkan Oyun',
      furnaceEyebrow: 'Aksiyon FPS · Dalga Savunma',
      furnaceDesc: 'Altın düşmanları öldürünce değil, cesetlerini dev zindan ocağına fırlatınca gelir. 8 silahlı cephanelikle 10 geceye dayan, tuzak koridoru kur ve Ork Savaş Lordu’nu devir.',
      specPlatLabel: 'Platform',
      specPlatVal: 'Tarayıcı (WebGL) & Windows',
      specPriceLabel: 'Fiyat',
      specPriceVal: "itch.io'da Ücretsiz",
      specArsenalLabel: 'Cephanelik',
      specArsenalVal: '8 Silah & Yakın Dövüş',
      specModeLabel: 'Modlar',
      specModeVal: '10 Gece, Boss & Sonsuz Mod',
      furnaceCta: "itch.io'da Oyna",

      secArchive: 'Diğer Oyunlar',
      secArchiveSub: 'Oynanış için görsele gel veya dokun',
      previewBtn: 'Oynanış',
      coverBtn: 'Kapak',
      playCta: "itch.io'da Oyna",

      keskeMeta: 'Hikaye Odaklı Macera · Zaman Döngüsü',
      keskeDesc: 'Aynı deprem gecesini tekrar tekrar yaşıyorsun. Her kayıpta bir "keşke" kalıyor.',
      keskePlat: 'Tarayıcı & Windows',

      xenoMeta: 'Stratejik Kart Oyunu · Bilim Kurgu',
      xenoDesc: 'Uzaylı komutanı kartta yenemezsen Dünya yok oluyor. On dakikan var.',
      xenoPlat: 'Tarayıcı & Windows',

      secStudio: 'Stüdyo & Bağlantılar',
      bumboQuote: '"Beni çizdiler diye demiyorum, oyunlar harbiden iyi."',
      itchTitle: "Tüm Oyunlarımız itch.io'da",
      itchDesc: 'İndirmeden doğrudan tarayıcıda oyna veya PC sürümlerini ücretsiz indir.'
    }
  };

  let currentLang = 'en';
  let currentSlide = 0;

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('.game-card').forEach((card) => {
      const btn = card.querySelector('.shot-toggle');
      if (btn) {
        btn.textContent = card.classList.contains('show-shot') ? t.coverBtn : t.previewBtn;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('ae_lang', currentLang);
    } catch (_) {}
  }

  /* Gallery switcher */
  const stageImgs = Array.from(document.querySelectorAll('#furnace-stage img'));
  const thumbBtns = Array.from(document.querySelectorAll('#furnace-thumbs .thumb-btn'));

  function selectSlide(idx) {
    currentSlide = ((idx % stageImgs.length) + stageImgs.length) % stageImgs.length;
    stageImgs.forEach((img, i) => img.classList.toggle('active', i === currentSlide));
    thumbBtns.forEach((btn, i) => {
      const active = i === currentSlide;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  thumbBtns.forEach((btn, i) => btn.addEventListener('click', () => selectSlide(i)));

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const furnaceStage = document.getElementById('furnace-stage');

  function openLightbox() {
    const active = stageImgs[currentSlide];
    if (!active) return;
    lightboxImg.src = active.src;
    lightboxImg.alt = active.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (furnaceStage) {
    furnaceStage.addEventListener('click', openLightbox);
    furnaceStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox();
      }
    });
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });

  /* Archive gameplay preview toggle */
  document.querySelectorAll('.shot-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest('.game-card');
      if (!card) return;
      const showing = card.classList.toggle('show-shot');
      btn.textContent = showing ? I18N[currentLang].coverBtn : I18N[currentLang].previewBtn;
    });
  });

  /* Language buttons & init */
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  let initialLang = 'en';
  try {
    const saved = localStorage.getItem('ae_lang');
    if (saved === 'tr' || saved === 'en') initialLang = saved;
    else if (navigator.language && navigator.language.toLowerCase().startsWith('tr')) initialLang = 'tr';
  } catch (_) {}

  applyLang(initialLang);
  selectSlide(0);
})();
