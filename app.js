/* ==========================================================================
   Alter Ego Interactive — Interactive Studio Experience
   ========================================================================== */

(() => {
  'use strict';

  /* --- 1. Bilingual Content Dictionary (EN / TR) --- */
  const I18N = {
    en: {
      pageTitle: 'Alter Ego Interactive — Indie Game Studio',
      statusPill: '3 GAMES LIVE',
      navGames: 'Games',
      navStudio: 'Studio',
      navFollow: 'Channels',
      heroEyebrow: 'INDEPENDENT GAME STUDIO',
      heroHeadline: 'We make the <span class="accent">games we want to play.</span>',
      heroSub: 'Punchy, experimental worlds built from scratch — every single release is playable free right in your browser or on PC.',
      heroCtaPrimary: 'Play Get in the F*cking Furnace',
      heroCtaSecondary: 'Explore All Games',
      metric1Val: '03',
      metric1Label: 'Games Live',
      metric2Val: 'WEB + PC',
      metric2Label: 'Free on itch.io',
      metric3Val: '100%',
      metric3Label: 'Independent',

      sec1Kicker: '01 // FLAGSHIP RELEASE',
      sec1Title: 'Newest from the Forge',
      sec1Note: 'PLAYABLE IN BROWSER & WINDOWS',

      furnaceBadge: 'NEW RELEASE · 2026',
      furnaceZoom: 'Expand',
      furnaceMeta: 'ACTION FPS · CORPSE AUTOMATION · BROWSER & WINDOWS',
      furnaceDesc: 'Killing enemies doesn’t pay — dunking their bodies into the giant dungeon furnace does. Chop, shoot across an 8-weapon arsenal, wire up lethal trap corridors, and slay the Orc Warlord.',
      furnaceChip1: '8-Weapon Arsenal',
      furnaceChip2: 'Corpse Trick-Shots',
      furnaceChip3: 'Trap Automation',
      furnaceChip4: 'Boss + Endless Mode',
      furnaceCta: 'Play Free on itch.io',
      furnacePlatformNote: 'Instant Browser WebGL + Windows x64 Download',
      furnaceCaptions: [
        'GET IN THE F*CKING FURNACE — Chop · Haul · Burn · Expand',
        'Keep the furnace roaring — dunk corpses to build Heat Multiplier up to ×2',
        '8-weapon arsenal including Red Dot AK-47, Dual Uzi, Shotgun & Minigun',
        'Survive 10 escalating nights and face the 3-phase Orc Warlord'
      ],

      sec2Kicker: '02 // GAME ARCHIVE',
      sec2Title: 'More Playable Worlds',
      sec2Note: 'HOVER OR TAP PREVIEW FOR GAMEPLAY',
      previewBtn: 'Gameplay',
      coverBtn: 'Cover',
      freeTag: 'FREE TO PLAY',
      playCta: 'Play on itch.io',

      keskePill: 'BROWSER & WIN',
      keskeMeta: 'ATMOSPHERIC NARRATIVE · TIME LOOP',
      keskeDesc: 'Relive the same earthquake night again and again. Race the aftershock, protect your family, and rewrite every "I wish..." before time runs out.',
      keskeTags: ['2D Pixel Art', 'Time Loop', 'Story-Driven'],

      xenoPill: 'BROWSER & WIN',
      xenoMeta: 'TACTICAL CARD BATTLE · SCI-FI',
      xenoDesc: 'Outsmart an alien commander in a high-stakes lane card duel before the orbital laser countdown hits zero. Ten minutes to save Earth.',
      xenoTags: ['Turn-Based', '10-Min Timer', '3D Sci-Fi'],

      sec3Kicker: '03 // STUDIO & HUB',
      sec3Title: 'Straight from the Studio',
      sec3Note: 'TAP KRAL BUMBO FOR WISDOM',

      bumboLabel: 'STUDIO MASCOT · OFFICIAL ENDORSEMENT',
      bumboHint: 'Tap for next line',
      bumboQuotes: [
        '"Not saying this just because they drew me, but the games are genuinely good."',
        '"Dunk an Armored Orc into the furnace for me. Thank me later."',
        '"If you lose Earth in a card game, don’t blame the deck."',
        '"All three run free in your browser — zero excuses, zero regrets."'
      ],

      itchTitle: 'All Games on itch.io',
      itchDesc: 'Play instant WebGL builds, download PC versions, and follow our latest jam releases & devlogs.',

      sec4Kicker: '04 // CHANNELS',
      sec4Title: 'Follow the Chaos',
      sec4Note: 'DEVLOGS, CLIPS & BEHIND THE SCENES',
      backTop: 'Back to top'
    },
    tr: {
      pageTitle: 'Alter Ego Interactive — Bağımsız Oyun Stüdyosu',
      statusPill: '3 OYUN YAYINDA',
      navGames: 'Oyunlar',
      navStudio: 'Stüdyo',
      navFollow: 'Kanallar',
      heroEyebrow: 'BAĞIMSIZ OYUN STÜDYOSU',
      heroHeadline: 'Sadece <span class="accent">oynamak istediğimiz</span> oyunları&nbsp;yapıyoruz.',
      heroSub: 'Sıfırdan tasarlanan cesur ve akılda kalıcı dünyalar — tüm oyunlarımız tarayıcıda ve PC’de ücretsiz oynanabilir.',
      heroCtaPrimary: "Get in the F*cking Furnace'ı Oyna",
      heroCtaSecondary: 'Tüm Oyunlara Göz At',
      metric1Val: '03',
      metric1Label: 'Yayınlanan Oyun',
      metric2Val: 'WEB + PC',
      metric2Label: "itch.io'da Ücretsiz",
      metric3Val: '%100',
      metric3Label: 'Bağımsız Stüdyo',

      sec1Kicker: '01 // YENİ ÇIKAN OYUN',
      sec1Title: 'Ocaktan Yeni Çıktı',
      sec1Note: 'TARAYICIDA VE WINDOWS’TA OYNA',

      furnaceBadge: 'YENİ ÇIKTI · 2026',
      furnaceZoom: 'Büyüt',
      furnaceMeta: 'AKSİYON FPS · CESET OTOMASYONU · TARAYICI & WINDOWS',
      furnaceDesc: 'Altın düşmanları öldürünce değil, cesetlerini dev zindan ocağına fırlatınca gelir. 8 silahlı cephanelikle biç, tuzak koridoru kur ve Ork Savaş Lordu’nu devir.',
      furnaceChip1: '8 Silahlı Cephanelik',
      furnaceChip2: 'Ceset Basketbolu',
      furnaceChip3: 'Tuzak Otomasyonu',
      furnaceChip4: 'Boss + Sonsuz Mod',
      furnaceCta: "itch.io'da Ücretsiz Oyna",
      furnacePlatformNote: 'İndirmeden Tarayıcıda (WebGL) + Windows x64 İndirme',
      furnaceCaptions: [
        'GET IN THE F*CKING FURNACE — Biç · Sürükle · Yak · Büyüt',
        'Ocağı canlı tut — cesetleri içeri fırlatarak Isı Çarpanını ×2’ye çıkar',
        'Red Dot AK-47, Çift Uzi, Pompalı ve Minigun dahil 8 silahlı cephanelik',
        '10 giderek zorlaşan geceye dayan ve 3 fazlı Ork Savaş Lordu’yla yüzleş'
      ],

      sec2Kicker: '02 // OYUN ARŞİVİ',
      sec2Title: 'Diğer Oyunlarımız',
      sec2Note: 'OYNANIŞ İÇİN ÜZERİNE GEL VEYA DOKUN',
      previewBtn: 'Oynanış',
      coverBtn: 'Kapak',
      freeTag: 'ÜCRETSİZ OYNA',
      playCta: "itch.io'da Oyna",

      keskePill: 'TARAYICI & WIN',
      keskeMeta: 'HİKAYE ODAKLI MACERA · ZAMAN DÖNGÜSÜ',
      keskeDesc: 'Aynı deprem gecesini tekrar tekrar yaşıyorsun. Artçı gelmeden aileni kurtar, her kayıpta geriye kalan "keşke"yi değiştir.',
      keskeTags: ['2D Piksel Sanat', 'Zaman Döngüsü', 'Hikaye Odaklı'],

      xenoPill: 'TARAYICI & WIN',
      xenoMeta: 'STRATEJİK KART OYUNU · BİLİM KURGU',
      xenoDesc: 'Yörünge lazeri ateşlenmeden uzaylı komutanı kart savaşında alt et. Dünya’yı kurtarmak için sadece on dakikan var.',
      xenoTags: ['Sıra Tabanlı', '10 Dakika Süre', '3D Bilim Kurgu'],

      sec3Kicker: '03 // STÜDYO & PORTAL',
      sec3Title: 'Stüdyodan Direkt',
      sec3Note: 'YENİ SÖZ İÇİN KRAL BUMBO’YA DOKUN',

      bumboLabel: 'STÜDYO MASKOTU · RESMİ ONAYLI',
      bumboHint: 'Sonraki söz',
      bumboQuotes: [
        '"Beni çizdiler diye demiyorum, oyunlar harbiden iyi."',
        '"Ocağa bir Zırhlı Ork da benim için fırlat, sonra teşekkür edersin."',
        '"Uzaylı komutanı kartta yenemeyen desteye bahane bulmasın."',
        '"Üçü de tarayıcıda bedava çalışıyor — bahane yok, keşke yok."'
      ],

      itchTitle: "Tüm Oyunlarımız itch.io'da",
      itchDesc: 'Tarayıcıda anında WebGL sürümlerini oyna, PC sürümlerini indir ve yeni oyun duyurularını kaçırma.',

      sec4Kicker: '04 // KANALLAR',
      sec4Title: 'Kaosa Katıl',
      sec4Note: 'GELİŞTİRME GÜNLÜKLERİ, KLİPLER & SAHNE ARKASI',
      backTop: 'Yukarı çık'
    }
  };

  let currentLang = 'en';
  let currentSlide = 0;
  let bumboIdx = 0;
  let slideTimer = null;

  /* --- 2. Language Application --- */
  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    // Update tag lists
    const updateTags = (selector, list) => {
      const nodes = document.querySelectorAll(selector);
      nodes.forEach((n, i) => {
        if (list[i]) n.textContent = list[i];
      });
    };
    updateTags('#keske-tags .game-tag', t.keskeTags);
    updateTags('#xeno-tags .game-tag', t.xenoTags);

    // Update shot toggle buttons based on active state
    document.querySelectorAll('.game-card').forEach((card) => {
      const btn = card.querySelector('.shot-toggle');
      if (btn) {
        btn.textContent = card.classList.contains('show-shot') ? t.coverBtn : t.previewBtn;
      }
    });

    // Update theater caption & Kral Bumbo quote
    updateSlideCaption();
    const quoteEl = document.getElementById('bumbo-quote');
    if (quoteEl) quoteEl.textContent = t.bumboQuotes[bumboIdx % t.bumboQuotes.length];

    // Toggle button states
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('ae_lang', currentLang);
    } catch (_) {}
  }

  /* --- 3. Featured Game Interactive Media Theater --- */
  const stageImgs = Array.from(document.querySelectorAll('#furnace-stage img'));
  const thumbBtns = Array.from(document.querySelectorAll('#furnace-thumbs .thumb-btn'));
  const captionEl = document.getElementById('furnace-caption');

  function updateSlideCaption() {
    if (!captionEl) return;
    const caps = I18N[currentLang].furnaceCaptions;
    captionEl.textContent = caps[currentSlide] || '';
  }

  function selectSlide(idx, userTriggered = false) {
    currentSlide = ((idx % stageImgs.length) + stageImgs.length) % stageImgs.length;
    stageImgs.forEach((img, i) => img.classList.toggle('active', i === currentSlide));
    thumbBtns.forEach((btn, i) => {
      const active = i === currentSlide;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    updateSlideCaption();
    if (userTriggered) restartSlideAutoplay();
  }

  function restartSlideAutoplay() {
    if (slideTimer) clearInterval(slideTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    slideTimer = setInterval(() => {
      if (!document.hidden && !lightbox.classList.contains('open')) {
        selectSlide(currentSlide + 1, false);
      }
    }, 5200);
  }

  thumbBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => selectSlide(i, true));
  });

  /* --- 4. Fullscreen Lightbox --- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');
  const lightboxClose = document.getElementById('lightbox-close');
  const furnaceStage = document.getElementById('furnace-stage');

  function openLightbox() {
    const activeImg = stageImgs[currentSlide];
    if (!activeImg) return;
    lightboxImg.src = activeImg.src;
    lightboxImg.alt = activeImg.alt;
    lightboxCap.textContent = I18N[currentLang].furnaceCaptions[currentSlide] || '';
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

  /* --- 5. Mobile / Tap Gameplay Preview Toggle on Archive Cards --- */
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

  /* --- 6. Interactive Kral Bumbo Quote Cycler --- */
  const bumboCard = document.getElementById('bumbo-card');
  const bumboQuote = document.getElementById('bumbo-quote');

  function nextBumboQuote() {
    if (!bumboCard || !bumboQuote) return;
    const list = I18N[currentLang].bumboQuotes;
    bumboIdx = (bumboIdx + 1) % list.length;

    bumboQuote.classList.add('swapping');
    bumboCard.classList.add('boop');

    setTimeout(() => {
      bumboQuote.textContent = list[bumboIdx];
      bumboQuote.classList.remove('swapping');
    }, 170);

    setTimeout(() => {
      bumboCard.classList.remove('boop');
    }, 340);
  }

  if (bumboCard) {
    bumboCard.addEventListener('click', nextBumboQuote);
    bumboCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextBumboQuote();
      }
    });
  }

  /* --- 7. Cursor-Tracking Spotlight & Hero Logo Subtle 3D Tilt --- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (!prefersReduced && finePointer) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    const heroFrame = document.querySelector('.hero-frame');
    const heroLogo = document.querySelector('.hero-logo');
    if (heroFrame && heroLogo) {
      heroFrame.addEventListener('pointermove', (e) => {
        const r = heroFrame.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        heroLogo.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg) scale(1.02)`;
      });
      heroFrame.addEventListener('pointerleave', () => {
        heroLogo.style.transform = '';
      });
    }
  }

  /* --- 8. Lightweight Floating Ember Particle Canvas --- */
  const canvas = document.getElementById('ember-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 720 ? 22 : 42;
      particles = Array.from({ length: count }, () => spawnParticle(true));
    }

    function spawnParticle(randomY) {
      const isEmber = Math.random() < 0.65;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 12 + Math.random() * 60,
        r: isEmber ? 1.1 + Math.random() * 1.9 : 0.9 + Math.random() * 1.3,
        vy: -(0.18 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.22,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
        alpha: 0.18 + Math.random() * 0.5,
        hue: isEmber ? (18 + Math.random() * 24) : 40
      };
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.25;
        p.y += p.vy;

        if (p.y < -20 || p.x < -20 || p.x > w + 20) {
          particles[i] = spawnParticle(false);
          continue;
        }

        const fadeTop = Math.min(1, p.y / (h * 0.25));
        const a = p.alpha * fadeTop;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 92%, 64%, ${a.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(tick);
  }

  /* --- 9. Scroll Reveal Observer --- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* --- 10. Init Language & Autoplay --- */
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  let initialLang = 'en';
  try {
    const saved = localStorage.getItem('ae_lang');
    if (saved === 'tr' || saved === 'en') {
      initialLang = saved;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('tr')) {
      initialLang = 'tr';
    }
  } catch (_) {}

  applyLang(initialLang);
  selectSlide(0, false);
  restartSlideAutoplay();
})();
