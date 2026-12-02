/* ===== COPERTINA MOBILE (60FPS CANVAS + PRELOADER + GLIDE) ===== */
(function () {
  const root = document.documentElement;
  const mobView = document.getElementById('mobile-view');
  if (!mobView) return;

  // Target finale del logo nella home mobile (dove atterra l'animazione glide)
  mobView.innerHTML =
    '<div class="mobile-logo-wrapper">' +
      '<div class="mobile-logo" role="img" aria-label="Gianluca Frassoni"></div>' +
    '</div>';

  const arrowSvg =
    '<svg viewBox="0 0 12 12" aria-hidden="true">' +
      '<path d="M2.5 9.5L9.5 2.5M4 2.5H9.5V8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  const cover = document.createElement('div');
  cover.id = 'cover';
  cover.innerHTML =
    '<canvas id="cover-blobs-canvas"></canvas>' +
    '<button type="button" class="cover-open is-preloader" disabled aria-busy="true">' +
      '<span class="co-fill" aria-hidden="true"></span>' +
      '<span class="co-layer co-base"><span class="co-txt">Please wait</span><b class="co-arr" style="display:none">' + arrowSvg + '</b></span>' +
      '<span class="co-layer co-invert" aria-hidden="true"><span class="co-txt">Please wait</span><b class="co-arr" style="display:none">' + arrowSvg + '</b></span>' +
    '</button>';

  const top = document.createElement('div');
  top.id = 'cover-top';
  top.innerHTML = '<div class="cover-word"></div><div class="cover-sign-fx"><div class="cover-sign"></div></div>';

  const logoTask = new Promise((resolve) => {
    const probe = new Image();
    probe.onload = () => {
      root.style.setProperty('--logo-r', probe.naturalHeight / probe.naturalWidth);
      if (probe.decode) probe.decode().then(resolve).catch(resolve);
      else resolve();
    };
    probe.onerror = resolve;
    probe.src = 'Desktop/logo.png';
  });

  const signTask = new Promise((resolve) => {
    const sg = new Image();
    sg.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = sg.naturalWidth; c.height = sg.naturalHeight;
        const x = c.getContext('2d'); x.drawImage(sg, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height).data;
        let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
        for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3] > 20) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const w = x1 - x0 + 1, h = y1 - y0 + 1, o = document.createElement('canvas'); o.width = w; o.height = h;
        o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, w, h);
        root.style.setProperty('--sign-url', 'url(' + o.toDataURL() + ')'); root.style.setProperty('--sign-r', h / w);
      } catch (e) { root.style.setProperty('--sign-r', sg.naturalHeight / sg.naturalWidth); }
      resolve();
    };
    sg.onerror = resolve;
    sg.src = 'Desktop/firma.png';
  });

  document.body.append(cover, top);
  root.classList.add('cover-on');

// ===== BLOB GOOEY SU CANVAS 2D (COMPATIBILE SAFARI IOS + 60 FPS) =====
  const canvas = document.getElementById('cover-blobs-canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let cw = 0, ch = 0, blobAnimId = null;
  const SCALE = 0.45;

  function resizeCanvas() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.floor(cw * SCALE);
    canvas.height = Math.floor(ch * SCALE);
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const blobs = Array.from({ length: 9 }, () => ({
    x: (Math.random() * 0.6 + 0.2) * cw,
    y: (Math.random() * 0.72 + 0.14) * ch,
    r: Math.random() * 28 + 38,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45
  }));

  // Pre-renderizziamo un singolo blob sfumato su una sprite offscreen (velocissimo su iOS!)
  const SPRITE_SIZE = 128;
  const sprite = document.createElement('canvas');
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const sctx = sprite.getContext('2d');
  const grad = sctx.createRadialGradient(
    SPRITE_SIZE / 2, SPRITE_SIZE / 2, SPRITE_SIZE * 0.12,
    SPRITE_SIZE / 2, SPRITE_SIZE / 2, SPRITE_SIZE * 0.5
  );
  grad.addColorStop(0, 'rgba(59, 110, 75, 1)');
  grad.addColorStop(0.55, 'rgba(59, 110, 75, 0.65)');
  grad.addColorStop(1, 'rgba(59, 110, 75, 0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  const off = document.createElement('canvas');
  const octx = off.getContext('2d', { willReadFrequently: true });

  function renderBlobs() {
    const w = canvas.width;
    const h = canvas.height;
    if (off.width !== w || off.height !== h) {
      off.width = w;
      off.height = h;
    }

    octx.clearRect(0, 0, w, h);

    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < cw * 0.15 || b.x > cw * 0.85) b.vx *= -1;
      if (b.y < ch * 0.10 || b.y > ch * 0.86) b.vy *= -1;

      const drawSize = b.r * 2.6 * SCALE;
      octx.drawImage(
        sprite,
        b.x * SCALE - drawSize * 0.5,
        b.y * SCALE - drawSize * 0.5,
        drawSize,
        drawSize
      );
    }

    // Gooey metaball con anti-aliasing morbido (zero pixelatura!)
    const img = octx.getImageData(0, 0, w, h);
    const data = img.data;
    const LOW = 115;
    const HIGH = 138;

    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a <= LOW) {
        data[i + 3] = 0;
      } else {
        data[i] = 59;     // #3b6e4b
        data[i + 1] = 110;
        data[i + 2] = 75;
        if (a < HIGH) {
          // Transizione morbida sul bordo (anti-aliasing)
          const t = (a - LOW) / (HIGH - LOW);
          data[i + 3] = Math.round(t * t * (3 - 2 * t) * 245);
        } else {
          data[i + 3] = 245;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    blobAnimId = requestAnimationFrame(renderBlobs);
  }
  blobAnimId = requestAnimationFrame(renderBlobs);

  // Buffer offscreen per calcolare l'alpha threshold (effetto metaball netto senza alterare lo sfondo #F4EFE6)
  const thresholdCanvas = document.createElement('canvas');
  const thresholdCtx = thresholdCanvas.getContext('2d');

  function renderBlobs() {
    const w = canvas.width;
    const h = canvas.height;
    if (thresholdCanvas.width !== w || thresholdCanvas.height !== h) {
      thresholdCanvas.width = w;
      thresholdCanvas.height = h;
    }

    thresholdCtx.clearRect(0, 0, w, h);
    thresholdCtx.filter = 'blur(11px)';
    thresholdCtx.fillStyle = '#3b6e4b';

    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < cw * 0.14 || b.x > cw * 0.86) b.vx *= -1;
      if (b.y < ch * 0.08 || b.y > ch * 0.88) b.vy *= -1;

      thresholdCtx.beginPath();
      thresholdCtx.arc(b.x * 0.5, b.y * 0.5, b.r * 0.5, 0, Math.PI * 2);
      thresholdCtx.fill();
    }
    thresholdCtx.filter = 'none';

    // Threshold alpha identico a feColorMatrix 25 -10
    const img = thresholdCtx.getImageData(0, 0, w, h);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a > 105) {
        data[i] = 59;     // R (#3b6e4b)
        data[i + 1] = 110; // G
        data[i + 2] = 75;  // B
        data[i + 3] = Math.min(255, (a - 105) * 18);
      } else {
        data[i + 3] = 0;
      }
    }
    ctx.putImageData(img, 0, 0);
    blobAnimId = requestAnimationFrame(renderBlobs);
  }
  blobAnimId = requestAnimationFrame(renderBlobs);

  // ===== PRELOADER =====
  let assetsReady = false;
  const btn = cover.querySelector('.cover-open');

  function waitWorksData() {
    return new Promise((resolve) => {
      if (window.WORKS) return resolve();
      const s = document.querySelector('script[src="works-data.js"]');
      if (!s) return resolve();
      s.addEventListener('load', resolve, { once: true });
      s.addEventListener('error', resolve, { once: true });
      setTimeout(resolve, 3500);
    });
  }

  function decodeImage(url) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        if (im.decode) im.decode().then(resolve).catch(resolve);
        else resolve();
      };
      im.onerror = resolve;
      im.src = encodeURI(url);
    });
  }

  function collectAllAssetUrls() {
    const urls = new Set([
      'Desktop/about.png',
      'Desktop/me.png',
      'Desktop/about-photo.png',
      'Desktop/about-2.png',
      'Desktop/about-3.png',
      'Desktop/recent.png',
      'Desktop/works.png',
      'Desktop/spin-me.png',
      'Desktop/what_people_says_bout_me.png',
      'Desktop/write_a_review.png',
      'Desktop/contact_me.png',
      'Desktop/works/exerplaza.jpg',
      'Desktop/works/dungeon-crawler.jpg',
      'Desktop/works/personal-projects.jpg',
      'Desktop/works/psychotherapist-website.jpg'
    ]);

    if (Array.isArray(window.WORKS)) {
      window.WORKS.forEach((w) => {
        if (w.cover) urls.add(w.cover);
        if (w.bgImage) urls.add(w.bgImage);
        if (w.banner) urls.add(w.banner);
      });
    }
    return Array.from(urls);
  }

  let realProgress = 0.05;
  let realDone = false;
  let visualProgress = 0;
  const loadStart = performance.now();
  const MIN_DURATION = 1650;

  async function runPreloader() {
    await waitWorksData();
    realProgress = 0.14;

    const urls = collectAllAssetUrls();
    const tasks = [
      logoTask,
      signTask,
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...urls.map(decodeImage)
    ];

    const total = Math.max(1, tasks.length);
    let completed = 0;

    await Promise.all(
      tasks.map((task) =>
        task.then(() => {
          completed++;
          realProgress = Math.min(1, 0.14 + (completed / total) * 0.86);
        })
      )
    );

    realProgress = 1;
    realDone = true;
  }

  function animatePreloaderBar(now) {
    const timeRatio = Math.min(1, (now - loadStart) / MIN_DURATION);
    const cappedTarget = realDone ? timeRatio : Math.min(realProgress, timeRatio * 0.92);

    visualProgress += (cappedTarget - visualProgress) * 0.18;
    if (realDone && timeRatio >= 1 && visualProgress > 0.992) {
      visualProgress = 1;
    }

    if (btn) {
      btn.style.setProperty('--progress', (visualProgress * 100).toFixed(2) + '%');
    }

    if (visualProgress >= 1 && !assetsReady) {
      assetsReady = true;
      if (btn) {
        btn.querySelectorAll('.co-txt').forEach((el) => { el.textContent = 'Open portfolio'; });
        btn.querySelectorAll('.co-arr').forEach((el) => { el.style.display = 'inline-flex'; });
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
        btn.classList.add('is-ready');
      }
      return;
    }

    requestAnimationFrame(animatePreloaderBar);
  }

  runPreloader();
  requestAnimationFrame(animatePreloaderBar);

  function glide(el, from, to, amp, rot, dur) {
    const s = to.width / from.width, dx = to.left - from.left, dy = to.top - from.top, kf = [];
    for (let i = 0; i <= 24; i++) {
      const p = i / 24, e = p * p * (3 - 2 * p), w = Math.sin(p * Math.PI * 2) * (1 - p * .4);
      kf.push({ transform: 'translate(' + (dx * e + Math.sin(p * Math.PI) * amp * .5) + 'px,' + (dy * e + w * amp) + 'px) rotate(' + (Math.sin(p * Math.PI * 2) * rot) + 'deg) scale(' + (1 + (s - 1) * e) + ')' });
    }
    return el.animate(kf, { duration: dur, delay: 400, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' });
  }

  let done = false;
  function openHome() {
    if (!assetsReady || done) return;
    done = true;
    window.__portfolioEntered = true;
    window.dispatchEvent(new Event('portfolio:entered'));

    const word = top.querySelector('.cover-word'), sign = top.querySelector('.cover-sign');
    const fw = word.getBoundingClientRect();
    const tw = document.querySelector('.mobile-logo').getBoundingClientRect();
    root.classList.remove('cover-on'); root.classList.add('opening');
    top.classList.add('moving');
    sign.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }],
      { duration: 650, easing: 'ease-in', fill: 'forwards' });
    glide(word, fw, tw, 28, 0, 1500);
    setTimeout(() => {
      if (blobAnimId) cancelAnimationFrame(blobAnimId);
      root.classList.add('home-ready'); root.classList.remove('opening');
      cover.remove();
      requestAnimationFrame(() => requestAnimationFrame(() => top.remove()));
    }, 2300);
  }

  if (btn) btn.addEventListener('click', openHome);
  cover.addEventListener('click', openHome);
  top.querySelector('.cover-word').addEventListener('click', openHome);

  // Swipe verso l'alto su touch
  let ty0 = 0;
  window.addEventListener('touchstart', (e) => { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', (e) => { if (ty0 - e.changedTouches[0].clientY > 40) openHome(); }, { passive: true });
})();