window.PERSONAL_FOLDERS = {
  music: {
    title: 'Music related project',
    description: 'All artworks in this collection are fan-made projects created as personal Photoshop and graphic design practice; the artists are in no way affiliated with me.',
    stickerImg: 'Personal/sticker-music.png',
    prints: [
      { src: 'PP/68.jpg'},
      { src: 'PP/ChiagneAncora.jpg'},
      { src: 'PP/Gianni.jpg'},
      { src: 'PP/Interlude.jpg'},
      { src: 'PP/Madman.jpg'},
      { src: 'PP/OfflineBitch.jpg', caption: 'Client project: cover for his playlist on Spotify' },
      { src: 'PP/ParanoiaMia.jpg'},
      { src: 'PP/Svuotatasche.jpg'},
      { src: 'PP/Tesla.jpg'},
      { src: 'PP/Ulisse.jpg'}
    ]
  },
  veleno: {
    title: 'VelenoZine',
    description: 'A fan-made collaborative zine dedicated to Poison-type Pokémon, organized and curated by @ragnoeremita.',
    stickerImg: 'Personal/sticker-veleno.png',
    prints: [
      { src: 'Misc/Alolan grimer 1.jpeg', caption: 'Other photo of the Alolan Grimer' },
      { src: 'Misc/Alolan Grimer 2.jpeg', caption: 'Photo ended on the fanzine' }
    ]
  }
};

(function () {
  const $ = (id) => document.getElementById(id);
  { const s = document.createElement('script'); s.src = 'works-data.js'; document.head.appendChild(s); }   // elenco dei lavori

  // 1. I modali stanno dentro #mobile-view (display:none su desktop): li porto nel body.
  ['exerplaza-overlay', 'personal-projects-modal', 'artwork-viewer-modal',
   'badge-modal', 'dnd-modal', 'dnd-glass-overlay'].forEach((id) => {
    const el = $(id);
    if (el) document.body.appendChild(el);
  });

  // 2. Carosello Exerplaza.
  const shots = [
    { src: 'Exerplaza\toggle_tema_chiaro_scuro.gif', caption: 'Dark Mode/Clear mode toggle button' },
    { src: 'Exerplaza/Immagine 2026-07-20 151821.png', caption: 'Exerplaza, screenshot 2' }
  ];
  const img = $('exer-carousel-img');
  const dotsBox = $('exer-dots-container');
  const cap = $('exer-carousel-caption');
  const wrap = $('exer-carousel-wrapper');
  
  // Nuovi bottoni freccia
  const prevBtn = $('exer-prev');
  const nextBtn = $('exer-next');
  let cur = 0;

  function show(i) {
    cur = (i + shots.length) % shots.length;
    img.src = encodeURI(shots[cur].src);
    img.alt = shots[cur].caption;
    cap.textContent = shots[cur].caption;
    dotsBox.querySelectorAll('.dot').forEach((d, k) => {
      d.classList.toggle('active', k === cur);
      d.setAttribute('aria-current', k === cur ? 'true' : 'false');
    });
  }

  if (img && shots.length) {
    shots.forEach((s, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dot'; b.textContent = '-';
      b.setAttribute('aria-label', 'Screenshot ' + (k + 1));
      b.addEventListener('click', () => show(k));
      dotsBox.appendChild(b);
    });
    show(0);
    
    // Azioni Frecce
    if (prevBtn) prevBtn.addEventListener('click', () => show(cur - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(cur + 1));
    
    // ZOOM: Cliccando lo screenshot
    img.addEventListener('click', () => {
      const glass = $('dnd-glass-overlay');
      const gImg = $('dnd-glass-img');
      gImg.src = img.src;
      gImg.style.backgroundColor = 'transparent';
      gImg.style.padding = '0';
      $('dnd-glass-caption').textContent = img.alt;
      glass.classList.add('active');
    });

    // ZOOM: Cliccando i Loghi in alto a sinistra
    document.querySelectorAll('.exer-logo-tile img').forEach(logo => {
      logo.addEventListener('click', () => {
        const glass = $('dnd-glass-overlay');
        const gImg = $('dnd-glass-img');
        gImg.src = logo.src;
        
        if (logo.closest('.light')) {
            gImg.style.backgroundColor = '#F4EFE6';
        } else if (logo.closest('.dark')) {
            gImg.style.backgroundColor = '#121212';
        }
        gImg.style.padding = '40px';
        gImg.style.borderRadius = '16px';
        
        $('dnd-glass-caption').textContent = logo.closest('figure').querySelector('figcaption').textContent;
        glass.classList.add('active');
      });
    });

    let x0 = 0;
    wrap.addEventListener('touchstart', (e) => { x0 = e.changedTouches[0].screenX; }, { passive: true });
    wrap.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - x0;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (!$('exerplaza-overlay').classList.contains('active')) return;
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
  }

  // 3. Pannelli desktop (stesso effetto "tendina" dell'overlay Exerplaza)
  const panel = document.createElement('section');
  panel.id = 'desk-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'desk-panel-title');
  panel.innerHTML =
    '<button type="button" class="desk-close" aria-label="Close panel">Close &#10005;</button>' +
    '<div class="desk-panel-inner"><h2 id="desk-panel-title"></h2><div id="desk-panel-body"></div></div>';
  document.body.appendChild(panel);

  const titleEl = $('desk-panel-title');
  const bodyEl = $('desk-panel-body');
  const closeBtn = panel.querySelector('.desk-close');
  let lastTrigger = null;

  const clone = (sel) => {
    const n = document.querySelector(sel);
    return n ? n.cloneNode(true) : document.createTextNode('');
  };
  /* =====================================================================
     ARCHIVIO RECENSIONI ("What people say about me")
     Per aggiungere una nuova recensione: copia il blocco commentato qui
     sotto, incollalo nell'array REVIEWS e compila i campi!
     ---------------------------------------------------------------------
     {
       author: 'Nome Cognome',
       role: 'Ruolo / Azienda (es. Senior UX Designer at ...)',
       linkedin: 'https://www.linkedin.com/in/profilo/', // lascia '' se non c'è
       starPos: [68, 38], // posizione [x%, y%] della stella nel cielo
       paragraphs: [
         'Primo paragrafo della recensione...',
         'Secondo paragrafo opzionale...'
       ]
     },
     ===================================================================== */
  const REVIEWS = [
    {
      author: 'Damiano Varagnolo',
      role: 'Mentor during internship at UNIPD',
      linkedin: 'https://www.linkedin.com/in/damianovaragnolo/',
      starPos: [34, 44],
      paragraphs: [
        '"I had the pleasure of supervising Gianluca during his internship, where he contributed to the development of Exerplaza, a learning analytics oriented educational platform. His work has been aimed at making relationships between concepts, topics, and learning outcomes more intuitive and accessible by means of a dedicated relations visualizer.',
        'Throughout the internship, he consistently demonstrated creativity, initiative, and a remarkable ability to work independently. Rather than simply implementing assigned tasks, he actively proposed new ideas, designed alternative user experience solutions, and validated them through thoughtful testing and iteration. His contributions significantly improved the way complex educational structures could be visualized and understood.',
        'Beyond his technical skills, what impressed me most was his positive attitude and collaborative mindset. He naturally approached the project with a community-oriented perspective, always seeking solutions that would benefit future users and the broader educational ecosystem. He was proactive, receptive to feedback, and a pleasure to work with throughout the project.',
        'I am confident that he will bring the same creativity, independence, and team spirit to any future endeavor, and I would gladly recommend him to anyone looking for a thoughtful and motivated young professional."'
      ]
    }
  ];

  /* =====================================================================
     ARCHIVIO PERSONAL PROJECTS (Adesivi sul quaderno a righe)
     Aggiungi o modifica le immagini qui dentro: cliccando un adesivo
     usciranno i rispettivi fogli stampati con zoom al click!
     ===================================================================== */
  const PERSONAL_FOLDERS = {
    music: {
      title: 'music related project',
      subtitle: 'Covers, posters & visual experiments around sound',
      prints: [
        { src: 'Personal/music-1.jpg', caption: 'Vinyl sleeve concept #1' },
        { src: 'Personal/music-2.jpg', caption: 'Live gig poster study' },
        { src: 'Personal/music-3.jpg', caption: 'Tracklist & typography sheet' }
      ]
    },
    veleno: {
      title: 'VelenoZine',
      subtitle: 'Independent zine spreads, collages & print layouts',
      prints: [
        { src: 'Personal/veleno-1.jpg', caption: 'VelenoZine — Issue #01 Cover' },
        { src: 'Personal/veleno-2.jpg', caption: 'Editorial spread & collage' },
        { src: 'Personal/veleno-3.jpg', caption: 'Back cover print proof' }
      ]
    }
  };

  const sections = {
    '#about-desktop': {
      title: 'About me',
      build: () => {
        const sv = '<svg viewBox="0 0 10 10"><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z"/></svg>';
        const mkStars = (pts) => pts.map(([x, y, s, dl]) => '<i class="st" style="left:' + x + '%;top:' + y + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:' + dl + 's">' + sv + '</i>').join('');
        const stars1 = mkStars([[-5, 10, 34, 0], [86, 2, 26, .5], [99, 36, 40, 1], [-7, 56, 24, 1.4], [93, 72, 30, .8], [6, 93, 36, 1.9], [72, 98, 22, .3]]);
        const stars2 = mkStars([[-6, 14, 30, .2], [92, 6, 36, .7], [101, 48, 26, 1.2], [-5, 74, 34, 1.6], [88, 94, 28, .4], [14, 98, 22, 1.1]]);
        const stars3 = mkStars([[8, -4, 28, .3], [96, 16, 34, .9], [-6, 42, 38, 1.5], [98, 68, 26, .5], [-4, 88, 24, 1.8], [76, 97, 32, .1]]);
        const ps = [...clone('#about-me .about-desc').querySelectorAll('p')].map((p) => p.outerHTML);
        const pic = (src, ar, alt, stHtml = '') => '<div class="pic" style="--ar:' + ar + '"><i class="pic-shape" style="--src:url(' + src + ')"></i><img src="' + src + '" alt="' + alt + '">' + stHtml + '</div>';
        const d = document.createElement('div');
        d.className = 'about-page';
        d.innerHTML =
          '<div class="about-grid"><div class="about-left"><div class="about-title"><i class="t-about" data-img="Desktop/about.png" data-t="About"></i><i class="t-me" data-img="Desktop/me.png" data-t="me"></i></div><div class="about-text">' + (ps[0] || '') + (ps[1] || '') + '</div></div>' +
          '<div class="about-right"><div class="mx"><i class="mx-shape"></i><img class="mx-photo" src="Desktop/about-photo.png" alt="Portrait of Gianluca Frassoni, laughing">' + stars1 + '</div></div></div>' +
          '<section class="about-sec">' + pic('Desktop/about-2.png', '900 / 1118', 'Gianluca Frassoni at sunset, looking aside', stars2) + '<div class="sec-text"><h3>Beyond the code</h3>' + (ps[2] || '') + '</div></section>' +
          '<section class="about-sec flip"><div class="sec-text"><h3>What&rsquo;s next</h3>' + (ps[3] || '') + '</div>' + pic('Desktop/about-3.png', '900 / 1350', 'Gianluca Frassoni in front of ivy', stars3) + '</section>' +
          '<section class="about-contact"><p class="about-contact-eyebrow">Caught your curiosity?</p><div class="about-cta-wrap"><i class="about-cta-shape"></i><a class="about-contact-link" href="#contact-desktop"><svg class="about-cta-star" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z"/></svg><span>Don&rsquo;t hesitate to <em>get in touch!</em></span><span class="about-cta-arr">&#8599;</span></a></div></section>';
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: panel, threshold: .15 });
        d.querySelectorAll('.about-sec, .about-contact').forEach((x) => io.observe(x));
        d.querySelector('.about-contact-link').addEventListener('click', (e) => { e.preventDefault(); swapPanel('#contact-desktop'); });
        guardTitles(d);
        tilt(d.querySelector('.mx'));
        return d;
      }
    },
    '#works-desktop': { title: 'Recent works', build: () => buildWorks() },
    '#testimonials-desktop': {
      title: 'What people say about me',
      build: () => {
        const oldCv = panel.querySelector('.testimonials-graph');
        if (oldCv) oldCv.remove();

        // 1. Canvas puntini + linee interattive al mouse
        const cv = document.createElement('canvas');
        cv.className = 'testimonials-graph';
        panel.prepend(cv);

        const ctx = cv.getContext('2d');
        const mouse = { x: -9999, y: -9999 };
        let W = 0, H = 0, pts = [];

        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = window.innerWidth;
          H = window.innerHeight;
          cv.width = W * dpr;
          cv.height = H * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function initPts() {
          const count = Math.max(55, Math.min(110, Math.round((W * H) / 15000)));
          pts = Array.from({ length: count }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.14,
            vy: (Math.random() - 0.5) * 0.14,
            r: Math.random() * 1.8 + 1.2
          }));
        }

        const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
        const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
        const onResize = () => { resize(); initPts(); };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseleave', onLeave);
        window.addEventListener('resize', onResize);
        resize();
        initPts();

        function loop() {
          if (!cv.isConnected || panel.dataset.k !== 'testimonials-desktop' || !panel.classList.contains('active')) {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseleave', onLeave);
            window.removeEventListener('resize', onResize);
            cv.remove();
            return;
          }
          ctx.clearRect(0, 0, W, H);
          const linkDist = 145, mouseDist = 190;

          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;

            for (let j = i + 1; j < pts.length; j++) {
              const q = pts[j];
              const dist = Math.hypot(p.x - q.x, p.y - q.y);
              if (dist < linkDist) {
                const a = (1 - dist / linkDist) * 0.35;
                ctx.strokeStyle = 'rgba(169, 196, 255, ' + a.toFixed(3) + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }

            const mdist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
            if (mdist < mouseDist) {
              const a = (1 - mdist / mouseDist) * 0.85;
              ctx.strokeStyle = 'rgba(255, 172, 112, ' + a.toFixed(3) + ')';
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }

            ctx.fillStyle = mdist < mouseDist ? 'rgba(255, 172, 112, 0.95)' : 'rgba(244, 239, 230, 0.75)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
          requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);

        // 2. Titolo gigante a sinistra + link alla pagina per inviare una recensione
        const wrap = document.createElement('div');
        wrap.className = 'sky-stage';
        wrap.innerHTML =
          '<a class="sky-leave-link" href="#leave-review-desktop">Worked with me? Write a review!</a>' +
          '<i class="t-testimonials" data-img="Desktop/what_people_says_bout_me.png" data-t="What people say about me"></i>' +
          '<p class="sky-hint">Hover a star to preview, click to unroll the review</p>';
        guardTitles(wrap);

        wrap.querySelector('.sky-leave-link').addEventListener('click', (e) => {
          e.preventDefault();
          swapPanel('#leave-review-desktop');
        });

        const titleImg = wrap.querySelector('.t-testimonials');
        const dimTimer = setTimeout(() => { if (titleImg) titleImg.classList.add('dimmed'); }, 3500);

        // 3. Dock inferiore + schermo proiettore che si srotola verso l'alto
        const dock = document.createElement('div');
        dock.className = 'proj-dock';
        dock.innerHTML =
          '<div class="proj-screen"><div class="proj-quote"></div></div>' +
          '<div class="proj-bar">' +
            '<span class="proj-bar-author">Select a star in the sky</span>' +
            '<button type="button" class="proj-bar-action" hidden>Close &#10005;</button>' +
          '</div>';
        wrap.appendChild(dock);

        const qEl = dock.querySelector('.proj-quote');
        const barAuthor = dock.querySelector('.proj-bar-author');
        const barBtn = dock.querySelector('.proj-bar-action');
        const starBtns = [];
        let openIdx = -1;

        const fullLabel = (r) => r.role ? r.author + ' - ' + r.role : r.author;

        function resetBar() {
          dock.classList.remove('preview');
          if (openIdx === -1) {
            barAuthor.textContent = 'Select a star in the sky';
            barBtn.hidden = true;
          } else {
            barAuthor.textContent = '\u2014 ' + fullLabel(REVIEWS[openIdx]);
            barBtn.textContent = 'Close \u2715';
            barBtn.hidden = false;
          }
        }

        function closeScreen() {
          openIdx = -1;
          dock.classList.remove('open', 'preview');
          starBtns.forEach((b) => { b.classList.remove('active'); b.blur(); });
          resetBar();
        }

        function openScreen(idx) {
          if (openIdx === idx) { closeScreen(); return; }
          openIdx = idx;
          clearTimeout(dimTimer);
          if (titleImg) titleImg.classList.add('dimmed');

          const r = REVIEWS[idx];
          starBtns.forEach((b, k) => b.classList.toggle('active', k === idx));

          const children = r.paragraphs.map((txt) => {
            const p = document.createElement('p');
            p.textContent = txt;
            return p;
          });

          if (r.linkedin) {
            const a = document.createElement('a');
            a.className = 'proj-linkedin';
            a.href = r.linkedin;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.innerHTML = 'Connect with ' + r.author + ' on LinkedIn';
            children.push(a);
          }

          qEl.replaceChildren(...children);
          barAuthor.textContent = '\u2014 ' + fullLabel(r);
          barBtn.textContent = 'Close \u2715';
          barBtn.hidden = false;
          dock.classList.remove('preview');
          dock.classList.add('open');
        }

        const STAR_SVG = '<svg viewBox="0 0 10 10"><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z"/></svg>';
        const fallbackSpots = [[34, 44], [68, 38], [52, 54], [78, 56], [20, 56]];

        REVIEWS.forEach((r, i) => {
          const [sx, sy] = r.starPos || fallbackSpots[i % fallbackSpots.length];
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'rev-star';
          btn.style.left = sx + '%';
          btn.style.top = sy + '%';
          btn.style.setProperty('--sz', '52px');
          btn.style.setProperty('--dl', (i * 0.65) + 's');
          btn.setAttribute('aria-label', 'Read review by ' + r.author);
          btn.innerHTML = STAR_SVG + '<span class="rev-star-lbl">' + fullLabel(r) + '</span>';

          btn.addEventListener('mouseenter', () => {
            dock.classList.add('preview');
            barAuthor.textContent = '\u2014 ' + fullLabel(r);
            if (openIdx === -1) {
              barBtn.textContent = 'Click star to read';
              barBtn.hidden = false;
            }
          });
          btn.addEventListener('mouseleave', () => resetBar());

          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openScreen(i);
          });

          wrap.appendChild(btn);
          starBtns.push(btn);
        });

        barBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (openIdx !== -1) closeScreen();
        });

        wrap.addEventListener('click', (e) => {
          if (!e.target.closest('.rev-star, .proj-dock, .sky-leave-link') && openIdx !== -1) closeScreen();
        });

        return wrap;
      }
    },
    '#leave-review-desktop': {
      title: 'Write a review',
      build: () => {
        const d = document.createElement('div');
        d.className = 'rev-form-wrap';
        d.innerHTML =
          '<i class="t-write-review" data-img="Desktop/write_a_review.png" data-t="Write a review"></i>' +
          '<p class="rev-form-intro">Have we worked or studied together? Leave a short note below — once reviewed, I will add your star to the sky.</p>' +
          '<form class="rev-form">' +
            '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">' +
            '<div class="rev-field"><label for="rf-name">Your name *</label><input id="rf-name" name="name" type="text" required placeholder="e.g. Marco Rossi"></div>' +
            '<div class="rev-field"><label for="rf-role">Your role / company *</label><input id="rf-role" name="role" type="text" required placeholder="e.g. Product Designer at ..."></div>' +
            '<div class="rev-field"><label for="rf-li">LinkedIn profile URL (optional)</label><input id="rf-li" name="linkedin" type="url" placeholder="https://www.linkedin.com/in/..."></div>' +
            '<div class="rev-field"><label for="rf-msg">Your review *</label><textarea id="rf-msg" name="message" required placeholder="Share a few words about working together..."></textarea></div>' +
            '<div class="rev-form-actions">' +
              '<button type="button" class="rev-back-btn">&#8592; Back to reviews</button>' +
              '<button type="submit" class="rev-submit-btn">Send review</button>' +
            '</div>' +
            '<div class="rev-banner" aria-live="polite"></div>' +
          '</form>';

        guardTitles(d);
        d.querySelector('.rev-back-btn').addEventListener('click', () => swapPanel('#testimonials-desktop'));

        const form = d.querySelector('.rev-form');
        const banner = d.querySelector('.rev-banner');
        const submitBtn = form.querySelector('.rev-submit-btn');

        form.addEventListener('submit', async (e) => {
          e.preventDefault();

          // Blocco anti-spam honeypot
          if (form.querySelector('[name="_honey"]').value !== '') return;

          const data = new FormData(form);
          const name = data.get('name').trim();
          const role = data.get('role').trim();
          const linkedin = (data.get('linkedin') || '').trim();
          const message = data.get('message').trim();

          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
          banner.className = 'rev-banner';

          try {
            const res = await fetch('https://formsubmit.co/ajax/gianlucafrassoni2000@gmail.com', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
              },
              body: JSON.stringify({
                _subject: 'Portfolio Review - ' + name,
                _template: 'table',
                _captcha: 'false',
                Name: name,
                Role: role,
                LinkedIn: linkedin || '-',
                Message: message
              })
            });

            const json = await res.json();

            if (res.ok && (json.success === 'true' || json.success === true)) {
              banner.innerHTML =
                '<span class="rev-banner-star">&#10022;</span>' +
                '<div><strong>Review sent!</strong><span>Thank you, ' + name + '. Once reviewed, your star will be added to the sky.</span></div>';
              banner.className = 'rev-banner is-visible is-success';
              form.reset();
            } else {
              throw new Error('Submission failed');
            }
          } catch (err) {
            banner.innerHTML =
              '<span class="rev-banner-star">!</span>' +
              '<div><strong>Could not send right now</strong><span>Please try again in a moment or write to gianlucafrassoni2000@gmail.com.</span></div>';
            banner.className = 'rev-banner is-visible is-error';
          } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send review';
          }
        });

        return d;
      }
    },
    '#contact-desktop': {
      title: 'Contact me',
      build: () => {
        const star = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z"/></svg>';
        const d = document.createElement('div');
        d.className = 'contact-page';
        d.innerHTML =
          '<i class="t-contact" data-img="Desktop/contact_me.png" data-t="Contact me"></i>' +
          '<div class="contact-grid">' +
            '<div class="contact-cards">' +
              '<div class="c-card-wrap"><i class="c-card-shape"></i>' +
                '<a class="c-card" href="mailto:gianlucafrassoni2000@gmail.com">' +
                  '<span class="c-card-meta"><span class="c-card-lbl">' + star + ' Email</span><span class="c-card-val">gianlucafrassoni2000@gmail.com</span></span>' +
                  '<span class="c-card-actions"><button type="button" class="c-copy-btn">Copy</button><span class="c-card-arr">&#8599;</span></span>' +
                '</a>' +
              '</div>' +
              '<div class="c-card-wrap"><i class="c-card-shape"></i>' +
                '<a class="c-card" href="https://www.linkedin.com/in/gianluca-frassoni-585065423" target="_blank" rel="noopener noreferrer">' +
                  '<span class="c-card-meta"><span class="c-card-lbl">' + star + ' LinkedIn</span><span class="c-card-val">Gianluca Frassoni</span></span>' +
                  '<span class="c-card-arr">&#8599;</span>' +
                '</a>' +
              '</div>' +
              '<div class="c-card-wrap"><i class="c-card-shape"></i>' +
                '<a class="c-card" href="https://github.com/GianSette" target="_blank" rel="noopener noreferrer">' +
                  '<span class="c-card-meta"><span class="c-card-lbl">' + star + ' GitHub</span><span class="c-card-val">@GianSette</span></span>' +
                  '<span class="c-card-arr">&#8599;</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<div class="contact-right">' +
              '<p class="contact-lead">Open to frontend, UI/UX design, and creative development roles. Write me directly via email or connect on LinkedIn — I usually reply within a couple of days.</p>' +
              '<p class="contact-note">Based in Italy &middot; Availability may vary depending on ongoing commitments — feel free to reach out to check current openings and timelines.</p>' +
              '<div class="contact-sign" aria-hidden="true"></div>' +
            '</div>' +
          '</div>';

        guardTitles(d);

        const emailCard = d.querySelector('a[href^="mailto:"]');
        const copyBtn = d.querySelector('.c-copy-btn');

        function copyEmailFeedback() {
          navigator.clipboard?.writeText('gianlucafrassoni2000@gmail.com');
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 2200);
        }

        copyBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          copyEmailFeedback();
        });

        // Se clicca la card Email: tenta mailto: E intanto copia l'indirizzo come paracadute
        emailCard.addEventListener('click', () => {
          copyEmailFeedback();
        });

        return d;
      }
    }
  };

  // Parallax del collage: la foto e la forma arancione si muovono a profondita' diverse (solo transform)
  function tilt(el) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const mv = (e) => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; };
    window.addEventListener('mousemove', mv);
    (function f() {
      if (!el.isConnected) { window.removeEventListener('mousemove', mv); return; }
      cx += (tx - cx) * .07; cy += (ty - cy) * .07;
      el.style.setProperty('--px', cx.toFixed(3)); el.style.setProperty('--py', cy.toFixed(3));
      requestAnimationFrame(f);
    })();
  }

  // Se un PNG dei titoli non viene trovato (nome sbagliato o file mancante) mostra il testo al suo posto
  function guardTitles(root) {
    root.querySelectorAll('[data-img]').forEach((el) => { const im = new Image(); im.onerror = () => el.classList.add('nofile'); im.src = el.dataset.img; });
  }

  // Pagina di un progetto, generata dai dati di works-data.js (details, tags, images, link)
  function openDetail(w) {
    let o = $('proj-detail');
    if (!o) { o = document.createElement('div'); o.id = 'proj-detail'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); document.body.append(o); }
    o.replaceChildren();
    o.classList.remove('eleonora-mode');

    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
    const close = mk('button', 'desk-close', 'Close ✕'); close.id = 'pd-close'; close.type = 'button';

    if (w.customLayout === 'eleonora') {
      o.classList.add('eleonora-mode');
      const bgSrc = w.bgImage || w.cover;
      if (bgSrc) {
        const bg = mk('img', 'el-bg-img');
        bg.src = encodeURI(bgSrc);
        bg.alt = '';
        o.append(bg);
      }
      o.append(mk('div', 'el-bg-scrim'));

      const center = mk('div', 'el-center');
      center.append(
        mk('h2', 'el-title', w.heroTitle || 'Eleonora Frassoni'),
        mk('p', 'el-subtitle', w.heroSubtitle || 'personal website'),
        mk('p', 'el-desc', w.heroText || w.description)
      );

      const hasLiveUrl = !!(w.link && w.link.trim() && w.link !== '#' && !w.link.includes('...'));
      const btn = mk(hasLiveUrl ? 'a' : 'span', 'el-visit-btn' + (hasLiveUrl ? '' : ' is-disabled'), hasLiveUrl ? 'Visit website' : 'Under maintenance');
      if (hasLiveUrl) {
        btn.href = w.link;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
      } else {
        btn.setAttribute('aria-disabled', 'true');
      }
      center.append(btn);

      o.append(close, center);
      close.addEventListener('click', () => { o.classList.remove('active'); });
      requestAnimationFrame(() => { o.classList.add('active'); mountAsciiFox(o); close.focus(); });
      return;
    }

    const inner = mk('div', 'pd-inner');
    inner.append(mk('span', 'pd-y', w.year), mk('h2', 'pd-t', w.title));
    if (w.tags && w.tags.length) { const t = mk('div', 'pd-tags'); w.tags.forEach((x) => t.append(mk('span', '', x))); inner.append(t); }
    const text = mk('div', 'pd-text'); (w.details && w.details.length ? w.details : [w.description]).forEach((x) => text.append(mk('p', '', x))); inner.append(text);
    if (w.link) { const a = mk('a', 'pd-link', 'Visit project '); a.href = w.link; a.target = '_blank'; a.rel = 'noopener'; a.append(mk('span', 'arr', '↗')); inner.append(a); }
    if (w.images && w.images.length) { const g = mk('div', 'pd-imgs'); w.images.forEach((s) => { const im = mk('img'); im.src = s; im.alt = w.title; im.loading = 'lazy'; g.append(im); }); inner.append(g); }
    o.append(close, inner); o.scrollTop = 0;
    close.addEventListener('click', () => { o.classList.remove('active'); });
    requestAnimationFrame(() => { o.classList.add('active'); close.focus(); });
  }

  function mountAsciiFox(container) {
    const cv = document.createElement('canvas');
    cv.className = 'el-fox-canvas';
    container.append(cv);
    const ctx = cv.getContext('2d');

    const buf = document.createElement('canvas');
    const bctx = buf.getContext('2d', { willReadFrequently: true });

    const RAMP = ' .\'`^",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';

    let W = 0, H = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth || container.clientWidth || window.innerWidth;
      H = cv.clientHeight || 210;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // Piccole "z Z z" ASCII fluttuanti mentre dorme
    const zzz = [];
    function spawnZzz(x, y) {
      if (zzz.length > 6) zzz.shift();
      zzz.push({
        x: x + (Math.random() - 0.5) * 10,
        y,
        vx: 7 + Math.random() * 6,
        vy: -16 - Math.random() * 6,
        life: 1,
        ch: Math.random() > 0.45 ? 'z' : 'Z',
        phase: Math.random() * Math.PI * 2
      });
    }

    function smoothstep(t) {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    // Unico modello continuo della volpe: u = 0 (acciambellata che dorme) -> u = 1 (seduta che ti guarda)
    // Unico modello continuo della volpe con geometria affilata da vera volpe
    function renderFox(c, cx, cy, time, wakeRaw, earTwitch, lookTimer, isBlink, scale) {
      c.save();
      c.translate(cx, cy);
      c.scale(scale, scale);

      const u = smoothstep(wakeRaw); // 0 = sonno profondo, 1 = seduta dritta
      const sleepWeight = 1 - u;

      const breath = Math.sin(time * lerp(1.9, 2.6, u));
      const chestBreathY = breath * lerp(1.4, 0.9, u);
      const chestBreathX = -breath * lerp(0.6, 0.25, u);

      let curiosityTilt = 0;
      if (lookTimer > 0.55 && lookTimer < 3.1) {
        const t = Math.sin(Math.min(1, (lookTimer - 0.55) * 2.2) * Math.PI * 0.5);
        curiosityTilt = t * 0.14 * u;
      }

      // Ombra morbida e snella sul terreno
      c.fillStyle = 'rgba(10, 14, 10, 0.5)';
      c.beginPath();
      c.ellipse(lerp(0, -3, u), 43, lerp(41, 24, u), lerp(6.0, 5.0, u), 0, 0, Math.PI * 2);
      c.fill();

      // 1. Corpo snello: da raggomitolato morbido (u=0) a busto slanciato ed elegante (u=1)
      const topY = lerp(15, -2, u) + chestBreathY;
      const halfW = lerp(31, 14.5, u) + chestBreathX;
      const torsoGrad = c.createLinearGradient(-halfW, topY, halfW, 43);
      torsoGrad.addColorStop(0, u > 0.5 ? '#F58238' : '#FF9E4F');
      torsoGrad.addColorStop(0.5, '#E25E19');
      torsoGrad.addColorStop(1, '#B33E0E');
      c.fillStyle = torsoGrad;
      c.beginPath();
      c.moveTo(-halfW, 43);
      c.bezierCurveTo(
        -halfW - lerp(1.5, 2.5, u),
        lerp(24, 16, u),
        lerp(-18, -10.5, u),
        topY,
        0,
        topY
      );
      c.bezierCurveTo(
        lerp(18, 10.5, u),
        topY,
        halfW + lerp(1.5, 2.5, u),
        lerp(24, 16, u),
        halfW,
        43
      );
      c.closePath();
      c.fill();

      // Pettorina bianca affusolata a V
      if (u > 0.12) {
        c.save();
        c.globalAlpha = smoothstep((u - 0.12) / 0.65);
        c.fillStyle = '#FAF2E4';
        c.beginPath();
        c.moveTo(0, 41);
        c.bezierCurveTo(-9 * u, 28, -9 * u, topY + 6, 0, topY + 3);
        c.bezierCurveTo(9 * u, topY + 6, 9 * u, 28, 0, 41);
        c.closePath();
        c.fill();
        c.restore();
      }

      // 2. Zampe anteriori snelle
      if (u > 0.2) {
        c.save();
        c.globalAlpha = smoothstep((u - 0.2) / 0.6);
        const legTop = lerp(32, 14, u);
        c.fillStyle = '#D65414';
        c.fillRect(-9.5, legTop, 5.8, 36 - legTop);
        c.fillRect(3.7, legTop, 5.8, 36 - legTop);
        c.fillStyle = '#180F0B';
        c.beginPath();
        c.roundRect(-10.5, 33, 7.2, 10, 2.5);
        c.roundRect(3.3, 33, 7.2, 10, 2.5);
        c.fill();
        c.restore();
      }

      // 3. Coda dietro quando si siede (lunga, vaporosa e con punta bianca affusolata)
      const tailSway = Math.sin(time * 2.2) * (4 + 7 * u);
      if (u > 0.05) {
        c.save();
        c.globalAlpha = smoothstep(u);
        const tailBackGrad = c.createLinearGradient(-8, 34, -64 + tailSway, -12);
        tailBackGrad.addColorStop(0, '#C94A12');
        tailBackGrad.addColorStop(0.55, '#F2792E');
        tailBackGrad.addColorStop(0.76, '#FAF2E4');
        tailBackGrad.addColorStop(1, '#FFFFFF');
        c.fillStyle = tailBackGrad;
        c.beginPath();
        c.moveTo(-6, 39);
        c.bezierCurveTo(
          -44,
          39,
          -68 + tailSway,
          lerp(26, 8, u),
          -50 + tailSway,
          lerp(18, -16, u)
        );
        c.bezierCurveTo(
          -31 + tailSway,
          lerp(16, -15, u),
          -15,
          lerp(22, 8, u),
          -6,
          25
        );
        c.closePath();
        c.fill();
        c.restore();
      }

      // 4. Testa a diamante da vera volpe: fronte stretta, orecchie grandi, zigomi spigolosi e muso lungo a punta
      const headX = lerp(-11, 0, u);
      const headY = lerp(21, -12, u) + chestBreathY * lerp(0.6, 0.9, u);
      const headRot = lerp(-0.22, 0, u) + curiosityTilt;

      c.save();
      c.translate(headX, headY);
      c.rotate(headRot);

      // Orecchie grandi, alte e triangolari (proporzione tipica della volpe)
      [-1, 1].forEach((dir) => {
        c.save();
        if (dir === -1 && earTwitch !== 0) {
          c.translate(dir * 5, -12);
          c.rotate(earTwitch);
          c.translate(-dir * 5, 12);
        }

        const earSpread = lerp(19, 25, u);
        const earTipY = lerp(-28, -39, u);

        // Esterno scuro triangolare
        c.fillStyle = '#1C110C';
        c.beginPath();
        c.moveTo(dir * 4.5, -13);
        c.lineTo(dir * earSpread, earTipY);
        c.lineTo(dir * 17, -2);
        c.closePath();
        c.fill();

        // Interno chiaro
        c.fillStyle = '#FCE4CE';
        c.beginPath();
        c.moveTo(dir * 6.5, -13);
        c.lineTo(dir * (earSpread - 3.5), earTipY + 8);
        c.lineTo(dir * 15, -4);
        c.closePath();
        c.fill();
        c.restore();
      });

      // Cranio superiore stretto che si allarga verso gli zigomi
      const capGrad = c.createLinearGradient(0, -18, 0, 10);
      capGrad.addColorStop(0, '#FFA354');
      capGrad.addColorStop(0.55, '#EC6920');
      capGrad.addColorStop(1, '#C94A12');
      c.fillStyle = capGrad;
      c.beginPath();
      c.moveTo(0, -17);
      c.lineTo(12, -13);
      c.lineTo(24, 1);   // zigomo destro spigoloso
      c.lineTo(0, 14);
      c.lineTo(-24, 1);  // zigomo sinistro spigoloso
      c.lineTo(-12, -13);
      c.closePath();
      c.fill();

      // Guance bianche tagliate a punta verso l'esterno + mento affusolato
      c.fillStyle = '#FFFFFF';
      c.beginPath();
      c.moveTo(-25, 1.5);   // punta pelo guancia sinistra
      c.lineTo(-9, -1);     // rientranza sotto l'occhio
      c.lineTo(0, 4);       // attacco del ponte nasale
      c.lineTo(9, -1);      // rientranza sotto l'occhio
      c.lineTo(25, 1.5);    // punta pelo guancia destra
      c.lineTo(13, 10.5);   // linea tesa della mascella
      c.lineTo(0, 18.5);    // punta del mento/muso
      c.lineTo(-13, 10.5);
      c.closePath();
      c.fill();

      // Ponte nasale arancione sottile che scende fino al tartufo (caratteristica chiave della volpe!)
      c.fillStyle = '#E8631C';
      c.beginPath();
      c.moveTo(-4.2, -3);
      c.lineTo(4.2, -3);
      c.lineTo(2.4, 13.5);
      c.lineTo(-2.4, 13.5);
      c.closePath();
      c.fill();

      // Tartufo nero appuntito in fondo al muso
      c.fillStyle = '#120B08';
      c.beginPath();
      c.moveTo(-3.2, 13);
      c.lineTo(3.2, 13);
      c.lineTo(0, 17);
      c.closePath();
      c.fill();

      // Occhi a mandorla inclinati verso il naso (sguardo furbo da volpe)
      const eyeOpen = smoothstep((u - 0.35) / 0.55);
      [-7.8, 7.8].forEach((ex) => {
        if (isBlink || eyeOpen <= 0.05) {
          c.strokeStyle = '#180E0A';
          c.lineWidth = 1.7;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(ex - 3.2, -4.2);
          c.quadraticCurveTo(ex, -2.2, ex + 3.2, -4.2);
          c.stroke();
        } else {
          c.fillStyle = '#120B08';
          c.beginPath();
          c.ellipse(ex, -4.2, 3.3, 2.0 * eyeOpen, ex < 0 ? 0.32 : -0.32, 0, Math.PI * 2);
          c.fill();
          if (eyeOpen > 0.65) {
            c.fillStyle = '#FFFFFF';
            c.beginPath();
            c.arc(ex - 0.8, -4.8, 0.95, 0, Math.PI * 2);
            c.fill();
          }
        }
      });

      c.restore();

      // 5. Coda avvolta davanti al corpo quando dorme (scivola via mentre si alza)
      if (sleepWeight > 0.02) {
        c.save();
        c.globalAlpha = smoothstep(sleepWeight);
        c.translate(-16 * u, 6 * u + chestBreathY * 0.5);
        const tailFrontGrad = c.createLinearGradient(31, 18, -26, 36);
        tailFrontGrad.addColorStop(0, '#C94A12');
        tailFrontGrad.addColorStop(0.45, '#F2792E');
        tailFrontGrad.addColorStop(0.75, '#FAF2E4');
        tailFrontGrad.addColorStop(1, '#FFFFFF');
        c.fillStyle = tailFrontGrad;
        c.beginPath();
        c.moveTo(30, 21);
        c.bezierCurveTo(37, 36, 14, 44, -13, 41);
        c.bezierCurveTo(-26, 39, -28, 28, -14, 27);
        c.bezierCurveTo(4, 26, 16, 22, 30, 21);
        c.closePath();
        c.fill();
        c.restore();
      }

      c.restore();
    }

    // Sequenza esatta richiesta:
    // 5s dorme -> guizzo orecchio -> 5s dorme -> si alza -> guarda -> si riaccoccola -> ripete
    let state = 'sleep_1';
    let stateTimer = 0;
    let tick = 0;
    let zzzAcc = 0;
    let lastTs = performance.now();

    const SLEEP_HALF = 5.0; // 5s prima dell'orecchio, poi altri 5s prima di alzarsi
    const EAR_DUR    = 0.55; // durata del guizzo dell'orecchio
    const WAKE_DUR   = 1.45; // sollevamento graduale e continuo
    const LOOK_DUR   = 3.60; // ti guarda curiosa
    const CURL_DUR   = 1.55; // si riaccoccola gradualmente

    function loop(now) {
      if (!cv.isConnected || !container.classList.contains('active')) {
        window.removeEventListener('resize', resize);
        return;
      }

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      tick += dt;
      stateTimer += dt;

      const centerX = W / 2;
      const groundY = H - 62;

      let wakeRaw = 0;
      let earTwitch = 0;
      let lookTimer = 0;
      let isBlink = false;

      if (state === 'sleep_1') {
        zzzAcc += dt;
        if (zzzAcc > 1.35) { zzzAcc = 0; spawnZzz(centerX - 18, groundY - 4); }
        if (stateTimer >= SLEEP_HALF) {
          state = 'ear_twitch';
          stateTimer = 0;
        }
      } else if (state === 'ear_twitch') {
        // Doppio piccolo guizzo naturale dell'orecchio nel sonno
        earTwitch = Math.sin((stateTimer / EAR_DUR) * Math.PI * 3) * 0.22 * Math.sin((stateTimer / EAR_DUR) * Math.PI);
        if (stateTimer >= EAR_DUR) {
          state = 'sleep_2';
          stateTimer = 0;
        }
      } else if (state === 'sleep_2') {
        zzzAcc += dt;
        if (zzzAcc > 1.35) { zzzAcc = 0; spawnZzz(centerX - 18, groundY - 4); }
        if (stateTimer >= SLEEP_HALF) {
          state = 'wake';
          stateTimer = 0;
        }
      } else if (state === 'wake') {
        wakeRaw = stateTimer / WAKE_DUR;
        if (stateTimer >= WAKE_DUR) {
          state = 'look';
          stateTimer = 0;
        }
      } else if (state === 'look') {
        wakeRaw = 1;
        lookTimer = stateTimer;
        isBlink = (stateTimer > 1.1 && stateTimer < 1.26) || (stateTimer > 2.6 && stateTimer < 2.76);
        if (stateTimer >= LOOK_DUR) {
          state = 'curl';
          stateTimer = 0;
        }
      } else if (state === 'curl') {
        wakeRaw = 1 - (stateTimer / CURL_DUR);
        isBlink = wakeRaw < 0.55;
        if (stateTimer >= CURL_DUR) {
          state = 'sleep_1';
          stateTimer = 0;
        }
      }

      // 1. Disegna sul buffer nascosto
      const BW = 320, BH = 180;
      if (buf.width !== BW) { buf.width = BW; buf.height = BH; }
      bctx.clearRect(0, 0, BW, BH);

      renderFox(bctx, BW * 0.5, BH * 0.57, tick, wakeRaw, earTwitch, lookTimer, isBlink, 1.55);

      // 2. Renderizza il mondo ASCII sul canvas visibile
      ctx.clearRect(0, 0, W, H);

      // Filo d'erba ASCII mossi da una brezza leggerissima
      ctx.font = '600 10px "Courier New", monospace';
      ctx.fillStyle = 'rgba(186, 222, 160, 0.34)';
      const grass = ['.', ',', "'", '`', 'v', 'w', '.'];
      for (let gx = 8; gx < W - 8; gx += 12) {
        const sway = Math.sin(tick * 1.6 + gx * 0.03) * 1.3;
        ctx.fillText(grass[Math.floor(gx / 12) % grass.length], gx + sway, H - 14);
      }

      // "z Z z" ASCII fluttuanti quando dorme
      ctx.font = '700 11px "Courier New", monospace';
      for (let i = zzz.length - 1; i >= 0; i--) {
        const z = zzz[i];
        z.x += (z.vx + Math.sin(tick * 3 + z.phase) * 5) * dt;
        z.y += z.vy * dt;
        z.life -= dt * 0.42;
        if (z.life <= 0) { zzz.splice(i, 1); continue; }
        ctx.fillStyle = 'rgba(245, 224, 185, ' + (z.life * 0.85).toFixed(2) + ')';
        ctx.fillText(z.ch, z.x, z.y);
      }

      // Campionamento ASCII della volpe
      const img = bctx.getImageData(0, 0, BW, BH).data;
      const stepX = 3;
      const stepY = 4;
      const scaleX = 1.18;
      const scaleY = 1.08;
      const startX = centerX - (BW * scaleX) / 2;
      const startY = groundY - BH * 0.64;

      ctx.font = '700 6.5px "Courier New", monospace';
      ctx.textBaseline = 'top';

      for (let y = 0; y < BH; y += stepY) {
        for (let x = 0; x < BW; x += stepX) {
          const idx = (y * BW + x) * 4;
          const a = img[idx + 3];
          if (a < 35) continue;

          const r = img[idx];
          const g = img[idx + 1];
          const b = img[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const density = Math.min(0.99, (0.35 + (1 - lum) * 0.65) * (a / 255));
          const charIdx = Math.max(1, Math.floor(density * (RAMP.length - 1)));
          const ch = RAMP[charIdx];

          ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
          ctx.fillText(ch, startX + x * scaleX, startY + y * scaleY);
        }
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  // Ruota verticale dei progetti: schede su un arco, si gira con trascinamento, rotella o frecce; la scheda al centro si apre
  function buildWorks() {
    // ===== IMPOSTAZIONI RUOTA: modifica solo questi valori (frazioni della larghezza dello schermo) =====
    const CARD_W = .225;       // larghezza delle schede
    const CARD_MAX = 395;     // larghezza massima in pixel
    const CARD_RATIO = 2 / 3; // altezza / larghezza (2/3 = rettangolo 3:2 orizzontale)
    const LEFT = .07;         // dove inizia il bordo sinistro della scheda selezionata
    const HIDDEN = 1 / 3;     // quanta parte delle schede laterali resta fuori dallo schermo a sinistra
    const dnd = document.querySelector('#dnd-modal img');
    const FALLBACK = [
      { title: 'Exerplaza', year: '2026', description: 'Interface redesign and rebranding of a learning analytics platform.', cover: 'Desktop/works/exerplaza.jpg', color: '#1C2A3A', open: 'exerplaza-trigger' },
      { title: 'Dungeon crawler', year: '2025', description: 'ASCII map and Pokémon-style combat, a team project built in C++.', cover: 'Desktop/works/dungeon-crawler.jpg', color: '#1C1E1C', open: 'dnd-trigger' },
      { title: 'Personal projects', year: 'Ongoing', description: 'Artworks and fan-made experiments.', cover: 'Desktop/works/personal-projects.jpg', color: '#3B6E4B', open: 'folder-trigger' },
      { title: 'Psychotherapist website', year: 'In progress', description: 'A calm, multi-page website for a psychotherapist.', cover: 'Desktop/works/psychotherapist-website.jpg', color: '#CC5500' }
    ];
    // I lavori si modificano in works-data.js (qui sopra c'e' solo un ripiego se quel file manca)
    const items = (window.WORKS && window.WORKS.length ? window.WORKS : FALLBACK).map((w) => ({ t: w.title, y: w.year, d: w.description, img: w.cover, bg: w.color, w }));
    const canOpen = (it) => !!(it.w.open || it.w.details || it.w.images || it.w.link || it.w.customLayout);
    const d = document.createElement('div');
    d.className = 'works-grid';
    d.innerHTML = '<div class="works-left"><div class="about-title"><i class="t-recent" data-img="Desktop/recent.png" data-t="Recent"></i><div class="t-row"><span class="spin-me"><img src="Desktop/spin-me.png" alt="Spin me"></span><i class="t-works" data-img="Desktop/works.png" data-t="works"></i></div></div>' +
      '<div class="w-info"><span class="w-y"></span><h3 class="w-t"></h3><p class="w-d"></p>' +
      '<a class="w-open" href="#"><span class="w-ol">Open project</span><span class="arr">&#8599;</span></a>' +
      '<p class="w-hint">Drag, scroll or use the arrow keys to spin the wheel</p></div></div>' +
      '<div class="wheel" tabindex="0" role="group" aria-label="Projects wheel"></div>';
    const wheel = d.querySelector('.wheel');
    d.prepend(wheel);   // la ruota sta a sinistra, titolo e descrizione a destra
    const cards = items.map((it, i) => {
      const c = document.createElement('div');
      c.className = 'wcard'; c.dataset.i = i;
      c.style.backgroundColor = it.bg || '#1C1E1C';
      if (it.img) { const im = new Image(); im.onload = () => { c.style.backgroundImage = 'url("' + encodeURI(it.img) + '")'; c.classList.add('has-img'); }; im.src = it.img; }
      c.innerHTML = '<span class="wc-y">' + it.y + '</span><span class="wc-t">' + it.t + '</span>';
      const sh = document.createElement('i'); sh.className = 'wshape'; wheel.appendChild(sh); c._sh = sh;
      wheel.appendChild(c);
      return c;
    });
    const n = items.length, STEP = 20, PX = 200;
    let pos = 1.3, target = 0, drag = false, moved = false, lx = 0, lt = 0, vel = 0, raf = 0, acc = 0, shown = -1;
    const info = { y: d.querySelector('.w-y'), t: d.querySelector('.w-t'), d: d.querySelector('.w-d'), o: d.querySelector('.w-open'), l: d.querySelector('.w-ol') };
    const wrap = (v) => (((v + n / 2) % n) + n) % n - n / 2;
    const cur = () => ((Math.round(pos) % n) + n) % n;
    const openProject = () => {
    const w = items[cur()].w;
    if (w.open === 'dnd-trigger' && window.openDungeon) window.openDungeon(w);
    else if (w.open === 'folder-trigger' && window.openPersonalNotebook) window.openPersonalNotebook();
    else if (w.open) document.getElementById(w.open).click();
    else if (w.details || w.images || w.link || w.customLayout) openDetail(w);
  };

    function render() {
      const vw = innerWidth, ch = wheel.clientHeight, L = wheel.getBoundingClientRect().left;
      const w = Math.min(vw * CARD_W, CARD_MAX), h = w * CARD_RATIO;
      const axL = vw * LEFT, cxv = axL + w / 2, cy = ch / 2;
      const sp = Math.min(h * 1.12, ch * .34), A = Math.min(2 * Math.atan2(axL + w * HIDDEN, sp), 2.9), R = sp / Math.sin(A);
      if (wheel._w !== w) { wheel.style.setProperty('--cw', w + 'px'); wheel.style.setProperty('--ch', h + 'px'); wheel._w = w; }
      cards.forEach((c, i) => {
        const off = wrap(i - pos), ao = Math.abs(off), th = off * A, s = 1 - .06 * Math.min(ao, 2);
        const rot = Math.max(-1.3, Math.min(1.3, off)) * 3.5;
        const t = 'translate3d(' + (cxv - R * (1 - Math.cos(th)) - L) + 'px,' + (cy + R * Math.sin(th)) + 'px,0) translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + s + ')';
        const o = ao < 1 ? 1 - ao * .1 : Math.max(0, (1.7 - ao) / .7) * .9, z = 100 - Math.round(ao * 10), pe = ao > 1.4 ? 'none' : 'auto';
        c.style.transform = t; c.style.opacity = o;
        c._sh.style.transform = t + ' translate(10px,10px) rotate(2deg)'; c._sh.style.opacity = Math.max(0, 1 - ao * 1.4) * o;
        if (c._z !== z) { c.style.zIndex = z; c._sh.style.zIndex = z - 1; c._z = z; }
        if (c._pe !== pe) { c.style.pointerEvents = pe; c._pe = pe; }
      });
      spin.style.transform = 'rotate(' + (-8 - (pos - Math.round(pos)) * 50) + 'deg)';   // il logo si inclina quando giri la ruota
      const k = cur();
      if (k !== shown) {
        const first = shown === -1; shown = k; const it = items[k];
        info.y.textContent = it.y; info.t.textContent = it.t; info.d.textContent = it.d;
        info.l.textContent = canOpen(it) ? 'Open project' : 'Coming soon'; info.o.setAttribute('aria-disabled', canOpen(it) ? 'false' : 'true');
        if (!first) [info.y, info.t, info.d].forEach((el) => el.animate && el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }));
      }
    }
    let last = 0;
    function tick(ts) {
      raf = 0;
      if (!d.isConnected) return;
      const dt = Math.min(48, last ? ts - last : 16); last = ts;
      if (!drag) { const diff = target - pos; pos = Math.abs(diff) > .0008 ? pos + diff * (1 - Math.exp(-dt / 120)) : target; }
      render();
      if (drag || Math.abs(target - pos) > .0008) raf = requestAnimationFrame(tick); else last = 0;
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    wheel.addEventListener('pointerdown', (e) => { drag = true; moved = false; lx = e.clientY; lt = performance.now(); vel = 0; wheel.setPointerCapture(e.pointerId); target = pos; kick(); });
    wheel.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientY - lx, now = performance.now();
      if (Math.abs(dx) > 3) moved = true;
      vel = -(dx / PX) / Math.max(1, now - lt); pos -= dx / PX; target = pos; lx = e.clientY; lt = now;
    });
    const up = (e) => {
      if (!drag) return; drag = false;
      if (moved) { const r = Math.round(pos); target = Math.max(r - 2, Math.min(r + 2, Math.round(pos + vel * 160))); }
      else {
        const el = document.elementFromPoint(e.clientX, e.clientY), c = el && el.closest && el.closest('.wcard');
        if (c) { const off = wrap(+c.dataset.i - pos); if (Math.abs(off) < .4) openProject(); else target = pos + off; }
      }
      kick();
    };
    wheel.addEventListener('pointerup', up); wheel.addEventListener('pointercancel', up);
    wheel.addEventListener('wheel', (e) => {
      e.preventDefault(); acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(acc) > 50) { target = Math.round(target) + Math.sign(acc); acc = 0; kick(); }
    }, { passive: false });
    const kd = (e) => {
      if (!d.isConnected) { window.removeEventListener('keydown', kd); return; }
      if (!panel.classList.contains('active') || panel.dataset.k !== 'works-desktop') return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); target = Math.round(target) + 1; kick(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); target = Math.round(target) - 1; kick(); }
      else if (e.key === 'Enter' && document.activeElement === wheel) openProject();
    };
    window.addEventListener('keydown', kd);
    info.o.addEventListener('click', (e) => { e.preventDefault(); openProject(); });
    const spin = d.querySelector('.spin-me');
    spin.querySelector('img').onerror = () => { spin.classList.add('nofile2'); spin.textContent = 'spin me'; };   // se manca il tuo logo: testo
    guardTitles(d);
    new ResizeObserver(() => render()).observe(wheel);
    requestAnimationFrame(() => { target = 0; kick(); });   // entrata: la ruota gira fino al primo progetto
    return d;
  }

  // Passa da un pannello all'altro con una dissolvenza (es. About -> Contatti)
  function swapPanel(key) {
    panel.classList.add('swapping');
    setTimeout(() => { openPanel(key, lastTrigger); panel.scrollTo(0, 0); panel.classList.remove('swapping'); }, 260);
  }

  function openPanel(key, trigger) {
    const s = sections[key];
    if (!s) return;
    lastTrigger = trigger || null;
    if (trigger) { const r = trigger.getBoundingClientRect(); panel.style.setProperty('--cx', (r.left + r.width / 2) + 'px'); panel.style.setProperty('--cy', (r.top + r.height / 2) + 'px'); }
    titleEl.textContent = s.title;
    panel.dataset.k = key.slice(1);
    bodyEl.replaceChildren(s.build());
    panel.classList.add('active');
    document.body.classList.add('modal-open');
    setTimeout(() => closeBtn.focus(), 50);
  }
  function closePanel() {
    panel.classList.remove('active');
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  if (window.matchMedia('(min-width: 769px)').matches) {
    document.querySelectorAll('.desktop-link').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openPanel(a.getAttribute('href'), a);
      });
    });
    closeBtn.addEventListener('click', closePanel);
    bodyEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open]');
      if (card) $(card.dataset.open).click();
    });
  }

  // 4. Tasto Esc: chiude il livello più in alto
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const layers = [
      ['w98', 'w98-close'],
      ['ex-zoom', 'ex-zoom-close'],
      ['proj-detail', 'pd-close'],
      ['dnd-glass-overlay', 'dnd-glass-close'],
      ['artwork-viewer-modal', 'close-artwork-btn'],
      ['exerplaza-overlay', 'close-exer-tab'],
      ['badge-modal', 'close-badge-btn'],
      ['dnd-modal', 'close-dnd-btn'],
      ['personal-projects-modal', 'close-modal-btn']
    ];
    for (const [layer, btn] of layers) {
      if ($(layer) && $(layer).classList.contains('active')) { $(btn).click(); return; }
    }
    if (panel.classList.contains('active')) closePanel();
  });

  // 5. Elementi cliccabili con il mouse: li rendo attivabili anche da tastiera
  ['folder-trigger', 'exerplaza-trigger', 'dnd-trigger', 'badge-trigger'].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('data-kbd', '');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
})();

/* ===== COPERTINA + apertura con PRELOADER COMPLETO (solo desktop) ===== */
(function () {
  if (!window.matchMedia('(min-width: 769px)').matches) return;
  const root = document.documentElement;
  const cover = document.createElement('div');
  cover.id = 'cover';
  const qs = new URLSearchParams(location.search);
  const lite = !qs.has('tear');
  const teeth = []; for (let x = 0; x <= 288; x += 9) teeth.push([x, (x / 9) % 2 ? 10 : 5]);
  const tearSvg = '<svg class="tear-bg" viewBox="0 0 360 60" aria-hidden="true"><path fill="#C9A36E" stroke="#8A6A3F" stroke-width="1" d="M' +
    teeth.map((p) => p.join(',')).join(' L') + ' L300,6 Q354,6 354,30 Q354,54 300,54 L' + teeth.slice().reverse().map(([x, y]) => x + ',' + (60 - y)).join(' L') +
    ' Z"/><path d="M10,19 H280 M10,41 H280" stroke="#8A6A3F" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7" fill="none"/></svg>';
  const opener = lite
    ? '<button type="button" class="cover-open is-preloader" disabled aria-busy="true">' +
        '<span class="co-fill" aria-hidden="true"></span>' +
        '<span class="co-layer co-base"><span class="co-txt">Please wait</span><b class="co-arr" style="display:none">&#8599;</b></span>' +
        '<span class="co-layer co-invert" aria-hidden="true"><span class="co-txt">Please wait</span><b class="co-arr" style="display:none">&#8599;</b></span>' +
      '</button>'
    : '<div class="tear" role="button" tabindex="0" aria-label="Open portfolio"><div class="tear-slit"></div><div class="tear-strip">' + tearSvg +
      '<span class="tear-label">Open portfolio</span><span class="tear-arrows"><i>&#8250;</i><i>&#8250;</i><i>&#8250;</i></span></div></div>';
  cover.innerHTML = '<div id="cover-blobs"></div>' + opener;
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

  // Firma: ritaglio dei margini trasparenti sincronizzato col preloader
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

  // Blob gooey della copertina
  const svg = d3.select('#cover-blobs').append('svg').attr('width', '100%').attr('height', '100%').style('filter', 'url(#cover-gooey)');
  const f = svg.append('defs').append('filter').attr('id', 'cover-gooey');
  f.append('feGaussianBlur').attr('in', 'SourceGraphic').attr('stdDeviation', 25).attr('result', 'b');
  f.append('feColorMatrix').attr('in', 'b').attr('mode', 'matrix').attr('values', '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 25 -10');
  const bl = svg.selectAll('circle').data(d3.range(10)).enter().append('circle').attr('fill', 'var(--desk-blob)')
    .attr('r', () => Math.random() * 50 + 55).attr('cx', () => (Math.random() * 60 + 20) + '%').attr('cy', () => (Math.random() * 80 + 10) + '%');
  function drift() {
    const el = d3.select(this);
    const tx = Math.max(15, Math.min(85, parseFloat(el.attr('cx')) + (Math.random() * 24 - 12)));
    el.transition().duration(Math.random() * 9000 + 11000).ease(d3.easeSinInOut)
      .attr('cx', tx + '%').attr('cy', (Math.random() * 90 + 5) + '%').on('end', drift);
  }
  bl.each(function (d, i) { setTimeout(() => drift.call(this), i * 900); });

  // =========================================================================
  // PRE-CARICAMENTO TOTALE DI ASSET, FONT E ANIMAZIONI PRIMA DELL'INGRESSO
  // =========================================================================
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

  function warmUpRuntime() {
    return new Promise((resolve) => {
      const c = document.createElement('canvas');
      c.width = 128; c.height = 128;
      const cx = c.getContext('2d');
      if (cx) {
        cx.font = '700 10px "Courier New", monospace';
        cx.fillStyle = '#ff5900';
        cx.fillText('warmup', 8, 20);
        cx.getImageData(0, 0, 32, 32);
      }
      requestAnimationFrame(() => requestAnimationFrame(resolve));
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
      'Desktop/works/psychotherapist-website.jpg',
      'Exerplaza/ExerPlaza_logo_final.png',
      'Exerplaza/ExerPlaza_logo_final_DARK.png',
      'Exerplaza/Immagine 2026-07-20 151748.png',
      'Exerplaza/Immagine 2026-07-20 151821.png',
      'ded/primapagina.png',
      'ded/screen1.png',
      'ded/screen2.png',
      'ded/screen3.png',
      'ded/screen4.png',
      'ascii-title.png'
    ]);

    document.querySelectorAll('img[src]').forEach((img) => {
      const s = img.getAttribute('src');
      if (s && !s.startsWith('data:')) urls.add(s);
    });

    if (Array.isArray(window.WORKS)) {
      window.WORKS.forEach((w) => {
        if (w.cover) urls.add(w.cover);
        if (w.bgImage) urls.add(w.bgImage);
        if (w.banner) urls.add(w.banner);
        if (Array.isArray(w.images)) w.images.forEach((s) => s && urls.add(s));
        if (Array.isArray(w.shots)) w.shots.forEach((sh) => sh && sh.src && urls.add(sh.src));
      });
    }

    if (Array.isArray(window.EXERPLAZA_BOARD)) {
      window.EXERPLAZA_BOARD.forEach((it) => {
        if (it && it.src && !/\.(mp4|webm|mov)(\?|$)/i.test(it.src)) urls.add(it.src);
      });
    }

    if (window.PERSONAL_FOLDERS) {
      Object.values(window.PERSONAL_FOLDERS).forEach((f) => {
        if (f.stickerImg) urls.add(f.stickerImg);
        if (Array.isArray(f.prints)) f.prints.forEach((p) => p && p.src && urls.add(p.src));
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
      warmUpRuntime(),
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
        btn.querySelectorAll('.co-arr').forEach((el) => { el.style.display = 'inline'; });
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

  const homeLogo = document.querySelector('.desktop-logo');
  const beam = document.createElement('i');
  beam.className = 'logo-beam';
  homeLogo.appendChild(beam);
  let beamBusy = false;
  homeLogo.addEventListener('pointerenter', () => {
    if (beamBusy || !root.classList.contains('home-ready')) return;
    beamBusy = true;
    beam.classList.add('go');
    beam.addEventListener('animationend', () => { beam.classList.remove('go'); beamBusy = false; }, { once: true });
  });

  let done = false;
  function openHome() {
    if (!assetsReady || done) return;
    done = true;
    window.__portfolioEntered = true;
    window.dispatchEvent(new Event('portfolio:entered'));

    const word = top.querySelector('.cover-word'), sign = top.querySelector('.cover-sign');
    const fw = word.getBoundingClientRect();
    const tw = document.querySelector('.desktop-logo').getBoundingClientRect();
    root.classList.remove('cover-on'); root.classList.add('opening');
    top.classList.add('moving');
    sign.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }],
      { duration: 650, easing: 'ease-in', fill: 'forwards' });
    glide(word, fw, tw, 46, 0, 1500);
    setTimeout(() => {
      root.classList.add('home-ready'); root.classList.remove('opening');
      cover.remove();
      requestAnimationFrame(() => requestAnimationFrame(() => top.remove()));
    }, 2300);
  }

  if (btn) btn.addEventListener('click', openHome);
  const tear = cover.querySelector('.tear');
  if (tear) {
    const strip = tear.querySelector('.tear-strip'), slit = tear.querySelector('.tear-slit'), MAX = 240;
    let sx = 0, drag = false, moved = false, p = 0;
    const pull = (dx) => { p = Math.max(0, Math.min(1, dx / MAX)); strip.style.transform = 'translateX(' + dx + 'px) rotate(' + (-p * 4) + 'deg)'; slit.style.opacity = Math.min(1, p * 2.2); };
    const tearOff = () => {
      if (!assetsReady) return;
      strip.style.transition = 'transform .55s cubic-bezier(.5, 0, .8, .4)'; strip.style.transform = 'translateX(130vw) rotate(-14deg)'; slit.style.opacity = 1;
      setTimeout(openHome, 330);
    };
    tear.addEventListener('pointerdown', (e) => { if (!assetsReady) return; drag = true; moved = false; sx = e.clientX; tear.setPointerCapture(e.pointerId); strip.style.transition = 'none'; tear.classList.add('pulling'); });
    tear.addEventListener('pointermove', (e) => { if (!drag) return; const dx = Math.max(0, e.clientX - sx); if (dx > 6) moved = true; pull(dx); });
    const end = () => {
      if (!drag) return; drag = false; tear.classList.remove('pulling'); strip.style.transition = '';
      if (!moved || p > .5) tearOff(); else pull(0);
    };
    tear.addEventListener('pointerup', end); tear.addEventListener('pointercancel', end);
    tear.addEventListener('click', (e) => e.stopPropagation());
    tear.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); tearOff(); } });
  }
  cover.addEventListener('click', openHome);
  top.querySelector('.cover-word').addEventListener('click', openHome);
  window.addEventListener('wheel', (e) => { if (e.deltaY > 20) openHome(); }, { passive: true });
  window.addEventListener('keydown', (e) => { if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) openHome(); });
})();

/* ===== Exerplaza: tendina scura con titolo e testo, "Close" come nel resto del sito e, scorrendo, la lavagna magnetica con gli screenshot ===== */
(function () {
  const $ = (id) => document.getElementById(id);
  const ov = $('exerplaza-overlay');
  if (!ov || !window.matchMedia('(min-width: 769px)').matches) return;

  // --- fogli della lavagna: vengono da window.EXERPLAZA_BOARD (works-data.js); questo e' solo il ripiego
  const FALLBACK = [
    { src: 'Exerplaza/ExerPlaza_logo_final.png', caption: 'Logo, light mode', paper: 'white', w: '17vw', logo: true },
    { src: 'Exerplaza/ExerPlaza_logo_final_DARK.png', caption: 'Logo, dark mode', paper: 'black', w: '17vw', logo: true },
    { src: 'Exerplaza/Immagine 2026-07-20 151748.png', caption: 'Screenshot 1', w: '34vw' },
    { src: 'Exerplaza/Immagine 2026-07-20 151821.png', caption: 'Screenshot 2', w: '34vw' }
  ];
  const ROT = [-2.4, 1.8, -1.2, 2.6, -2, 1.4], DY = ['0', '3vw', '-1vw', '2vw'], MX = [50, 38, 62, 45];
  const isVideo = (s) => /\.(mp4|webm|mov)(\?|$)/i.test(s);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  let built = false;

  // --- zoom degli screenshot: stessa grafica del resto del sito (sfondo del tema scuro, "Close" arancione all'hover)
  const zoomEl = mk('div', '', '<button type="button" class="desk-close" id="ex-zoom-close">Close <span>&#10005;</span></button><img class="ex-zoom-img" alt=""><div class="ex-zoom-cap"></div>');
  zoomEl.id = 'ex-zoom'; zoomEl.setAttribute('role', 'dialog'); zoomEl.setAttribute('aria-modal', 'true'); document.body.append(zoomEl);
  const zImg = zoomEl.querySelector('.ex-zoom-img'), zCap = zoomEl.querySelector('.ex-zoom-cap'), zClose = $('ex-zoom-close');
  const zoomables = []; let zi = -1;
  function zoomShow(i, from) {
    zi = (i + zoomables.length) % zoomables.length;
    const z = zoomables[zi];
    zImg.src = z.el.src; zImg.classList.toggle('logo', !!z.it.logo); zImg.style.background = z.it.logo ? (z.it.paper === 'black' ? '#151515' : '#F4EFE6') : '';
    zCap.textContent = z.it.caption || '';
    zoomEl.classList.add('active');
    if (from && zImg.animate) {                      // l'immagine "esce" dal foglio e va al centro
      requestAnimationFrame(() => {
        const a = from.getBoundingClientRect(), b = zImg.getBoundingClientRect();
        if (!b.width) return;
        zImg.animate([{ transformOrigin: '0 0', transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width) + ',' + (a.height / b.height) + ')' }, { transformOrigin: '0 0', transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    }
  }
  const zoomHide = () => zoomEl.classList.remove('active');
  zClose.addEventListener('click', zoomHide);
  zoomEl.addEventListener('click', (e) => { if (e.target === zoomEl) zoomHide(); });
  window.addEventListener('keydown', (e) => {
    if (!zoomEl.classList.contains('active') || zoomables.length < 2) return;
    if (e.key === 'ArrowRight') zoomShow(zi + 1); else if (e.key === 'ArrowLeft') zoomShow(zi - 1);
  });

  // il logo ha margini trasparenti: li ritaglio cosi' titolo e testo risultano centrati davvero
  function trimmed(src, done) {
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
        for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3] > 20) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const w = x1 - x0 + 1, h = y1 - y0 + 1, o = document.createElement('canvas'); o.width = w; o.height = h;
        o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, w, h); done(o.toDataURL());
      } catch (e) { done(src); }
    };
    im.onerror = () => done(src); im.src = src;
  }

  function build() {
    built = true;
    const content = ov.querySelector('.exerplaza-content');
    const title = ov.querySelector('.exer-logo-tile.dark img').getAttribute('src');
    const paras = ov.querySelector('.exer-desc').innerHTML;
    const closeBtn = $('close-exer-tab');

    const hero = mk('section', 'ex-hero', '<img class="ex-title" alt="Exerplaza"><div class="ex-text">' + paras + '</div>');
    trimmed(title, (s) => { hero.querySelector('.ex-title').src = s; });
    const wrap = mk('section', 'ex-boardwrap');
    const board = mk('div', 'ex-board'), grid = mk('div', 'ex-grid');
    board.append(grid, mk('div', 'ex-tray', '<i></i><i></i><i></i>'));
    wrap.append(board);

    // in fondo: "Return to the top" con la doppia freccia verso l'alto
    const endBox = mk('div', 'ex-end');
    const top = mk('button', 'exer-tab-close ex-top', '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11l6-6 6 6"/><path d="M6 18l6-6 6 6"/></svg><span>Return to the top</span>');
    top.type = 'button'; top.addEventListener('click', () => ov.scrollTo({ top: 0, behavior: 'smooth' }));
    endBox.append(top);

    // il tasto per chiudere diventa il solito "Close" fisso in alto a destra
    closeBtn.className = 'desk-close'; closeBtn.innerHTML = 'Close <span>&#10005;</span>'; ov.append(closeBtn);

    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: ov, threshold: .15 });
    (window.EXERPLAZA_BOARD && window.EXERPLAZA_BOARD.length ? window.EXERPLAZA_BOARD : FALLBACK).forEach((it, i) => {
      const f = mk('figure', 'ex-sheet' + (it.paper === 'black' ? ' black' : ''));
      f.style.setProperty('--r', (it.rot != null ? it.rot : ROT[i % ROT.length]) + 'deg');
      f.style.setProperty('--w', it.w || '30vw'); f.style.setProperty('--dy', it.dy || DY[i % DY.length]);
      f.style.setProperty('--mx', (it.magnet != null ? it.magnet : MX[i % MX.length]) + '%');
      let media;
      if (isVideo(it.src)) { media = mk('video'); media.src = it.src; media.muted = true; media.loop = true; media.autoplay = true; media.playsInline = true; media.style.cursor = 'default'; }
      else {
        media = mk('img'); media.src = encodeURI(it.src); media.alt = it.caption || 'Exerplaza';
        const k = zoomables.push({ it, el: media }) - 1;
        media.addEventListener('click', () => zoomShow(k, media));
      }
      f.append(media, mk('figcaption', '', it.caption || ''));
      grid.append(f); io.observe(f);
    });
    content.style.display = 'none';
    content.before(hero, wrap, endBox);
  }

  new MutationObserver(() => { if (ov.classList.contains('active')) { if (!built) build(); ov.scrollTop = 0; } }).observe(ov, { attributes: true, attributeFilter: ['class'] });
})();

/* =====================================================================
   DUNGEON CRAWLER: uno schermo Windows 98 con un file di testo aperto (Notepad) e una cartella con gli screenshot.
   Finestre trascinabili, barra delle applicazioni, menu Start. Il testo e gli screenshot vengono da works-data.js.
   ===================================================================== */
(function () {
  if (!window.matchMedia('(min-width: 769px)').matches) return;
  const $ = (id) => document.getElementById(id);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

  // Icone pixel-art autentiche stile Windows 98 (32x32 / 16x16)
  const IC = {
    // Blocco Note Win98 (blocco azzurro con spirale superiore e fogli bianchi)
    txt: '<svg viewBox="0 0 32 32" shape-rendering="crispEdges">' +
         '<path d="M7 5h18v24H7z" fill="#808080"/>' +
         '<path d="M6 4h18v24H6z" fill="#008080" stroke="#000" stroke-width="1"/>' +
         '<path d="M8 7h14v19H8z" fill="#fff"/>' +
         '<path d="M8 7h14v2H8z" fill="#c0c0c0"/>' +
         '<path d="M9 2h2v4H9zm4 0h2v4h-2zm4 0h2v4h-2zm4 0h2v4h-2z" fill="#404040"/>' +
         '<path d="M10 11h10M10 14h10M10 17h10M10 20h7M10 23h9" stroke="#000080" stroke-width="1.4"/>' +
         '</svg>',
    // Cartella classica Windows 98 (linguetta gialla + ombreggiatura 3D marrone/oro)
    folder: '<svg viewBox="0 0 32 32" shape-rendering="crispEdges">' +
            '<path d="M2 7h9l2 3h16v17H2z" fill="#c69c2b"/>' +
            '<path d="M2 7h9l2 3h16v1H12l-2-3H2z" fill="#fff59d"/>' +
            '<path d="M2 11h27v16H2z" fill="#ffd54f"/>' +
            '<path d="M2 11h27v1H2z" fill="#fff9c4"/>' +
            '<path d="M2 27h28v1H2zM29 10h1v18h-1z" fill="#5d4037"/>' +
            '<path d="M1 7h1v20H1zM2 6h9v1H2zM13 9h16v1H13z" fill="#8d6e63"/>' +
            '</svg>',
    // File immagine / Paint Win98 (foglio con pennello e paesaggio pixel)
    img: '<svg viewBox="0 0 32 32" shape-rendering="crispEdges">' +
         '<path d="M5 2h15l6 6v21H5z" fill="#fff" stroke="#000" stroke-width="1"/>' +
         '<path d="M20 2v6h6" fill="#c0c0c0" stroke="#000" stroke-width="1"/>' +
         '<rect x="8" y="10" width="15" height="13" fill="#008080" stroke="#000" stroke-width="1"/>' +
         '<circle cx="12" cy="14" r="2" fill="#ffff00"/>' +
         '<path d="M8 23l4-5 3 3 3-4 5 6z" fill="#00ff00"/>' +
         '<path d="M8 23l4-5 3 3 3-4 5 6" fill="none" stroke="#008000" stroke-width="1"/>' +
         '</svg>',
    // Bandiera Windows 98 originale con scia pixelata a sinistra
    flag: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges">' +
          '<rect x="1" y="4" width="1" height="1" fill="#e33"/>' +
          '<rect x="2" y="3" width="2" height="2" fill="#e33"/>' +
          '<rect x="1" y="9" width="1" height="1" fill="#36f"/>' +
          '<rect x="2" y="8" width="2" height="2" fill="#36f"/>' +
          '<path d="M5 2l4-1v5H5z" fill="#f00"/>' +
          '<path d="M10 1l5-1v6h-5z" fill="#0c0"/>' +
          '<path d="M5 7h4v5l-4-1z" fill="#06f"/>' +
          '<path d="M10 7h5v6l-5-1z" fill="#fc0"/>' +
          '</svg>'
  };

  const DEF_TEXT = ['Together with a team, I programmed a video game for a project as part of the Software Engineering exam.', 'The game is a "simple" dungeon crawler, where the map is made entirely of ASCII characters, while encounters transition into a Pok\u00e9mon-style combat screen.', 'The project lasted 6 months, during which I worked closely with C++ and learned to generate images using artificial intelligence\u2014a necessary choice given the short development timeframe.', 'The game is not for sale, but the source code and documentation can still be fully viewed at the attached repository.', '*Only backgrounds and character sprites were generated using AI software.'];
  const DEF_SHOTS = [{ src: 'ded/screen1.png', caption: 'ASCII Dungeon Map Exploration' }, { src: 'ded/screen2.png', caption: 'Pokemon-Style Combat Engagement' }, { src: 'ded/screen3.png', caption: 'Character Stats and Inventory Menu' }, { src: 'ded/screen4.png', caption: 'AI Generated Enemy Sprite' }];
  let ov, screen, desktop, tasksBox, clock, startMenu, np, fo, vw, bn, exitFo, exitTxt, shots = [], vi = 0, z = 10, built = false;
  const wins = [];

  function focusWin(r) {
    wins.forEach((x) => { x.el.classList.toggle('active', x === r); x.task.classList.toggle('on', x === r); });
    r.el.style.zIndex = ++z;
  }
  function ghost(from, to, done) {
    const d = desktop.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), g = mk('div', 'w98-ghost');
    desktop.append(g);
    const p = (r) => ({ left: (r.left - d.left) + 'px', top: (r.top - d.top) + 'px', width: r.width + 'px', height: r.height + 'px' });
    const an = g.animate([p(a), p(b)], { duration: 340, easing: 'steps(6)' });
    an.onfinish = () => { g.remove(); done(); };
  }
  function show(r, from) {
    r.task.hidden = false; r.el.classList.remove('hidden', 'min');
    if (from) { r.el.classList.add('pending'); ghost(from, r.el, () => { r.el.classList.remove('pending'); focusWin(r); }); }
    else focusWin(r);
  }
  const hide = (r) => { r.el.classList.add('hidden'); r.task.hidden = true; const t = wins.filter((x) => !x.el.classList.contains('hidden') && !x.el.classList.contains('min')).pop(); if (t) focusWin(t); };

  function makeWin(o) {
    const el = mk('div', 'w98-win hidden');
    el.innerHTML = '<div class="w98-title"><span class="w98-ticon">' + o.icon + '</span><span class="w98-tt"></span><span class="w98-tbtn"><button type="button" data-a="min" aria-label="Minimize">_</button><button type="button" data-a="max" aria-label="Maximize">&#9633;</button><button type="button" data-a="close" aria-label="Close">&#10005;</button></span></div>' +
      '<div class="w98-menu">' + (o.menu || ['File', 'Edit', 'View', 'Help']).map((m) => '<span>' + m + '</span>').join('') + '</div>' + (o.extra || '') + '<div class="w98-body"></div><div class="w98-status"></div>';
    el.style.cssText = 'left:' + o.x + 'px;top:' + o.y + 'px;width:' + o.w + 'px;height:' + o.h + 'px';
    const task = mk('button', 'w98-task', '<span class="w98-ticon">' + o.icon + '</span><span class="w98-tt"></span>'); task.type = 'button'; task.hidden = true;
    const r = { el, task, body: el.querySelector('.w98-body'), status: el.querySelector('.w98-status') };
    const setTitle = (t) => { el.querySelector('.w98-tt').textContent = t; task.querySelector('.w98-tt').textContent = t; };
    r.setTitle = setTitle; setTitle(o.title);
    desktop.append(el); tasksBox.append(task); wins.push(r);
    el.addEventListener('pointerdown', () => focusWin(r));
    el.querySelector('.w98-tbtn').addEventListener('click', (e) => {
      const a = e.target.closest('button') && e.target.closest('button').dataset.a;
      if (a === 'close') hide(r); else if (a === 'min') { el.classList.add('min'); el.classList.remove('active'); task.classList.remove('on'); }
      else if (a === 'max') el.classList.toggle('max');
    });
    task.addEventListener('click', () => { if (el.classList.contains('min')) { el.classList.remove('min'); focusWin(r); } else if (el.classList.contains('active')) { el.classList.add('min'); el.classList.remove('active'); task.classList.remove('on'); } else focusWin(r); });
    const tb = el.querySelector('.w98-title');
    tb.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || el.classList.contains('max')) return;
      const rc = el.getBoundingClientRect(), dr = desktop.getBoundingClientRect(), ox = e.clientX - rc.left, oy = e.clientY - rc.top;
      tb.setPointerCapture(e.pointerId);
      const mv = (ev) => { el.style.left = Math.max(-rc.width + 90, Math.min(dr.width - 90, ev.clientX - dr.left - ox)) + 'px'; el.style.top = Math.max(0, Math.min(dr.height - 24, ev.clientY - dr.top - oy)) + 'px'; };
      const up = () => { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); };
      tb.addEventListener('pointermove', mv); tb.addEventListener('pointerup', up);
    });
    tb.addEventListener('dblclick', (e) => { if (!e.target.closest('button')) el.classList.toggle('max'); });
    return r;
  }

  function showShot(i, from) {
    vi = (i + shots.length) % shots.length;
    const s = shots[vi], name = s.src.split('/').pop();
    const im = vw.body.querySelector('img'); im.src = encodeURI(s.src); im.alt = s.caption || name;
    vw.setTitle(name + ' - Imaging'); vw.status.textContent = s.caption || ''; vw.el.querySelector('.w98-count').textContent = (vi + 1) + ' / ' + shots.length;
    if (vw.el.classList.contains('hidden')) show(vw, from); else { vw.el.classList.remove('min'); focusWin(vw); }
  }

  function build() {
    built = true;
    ov = mk('div'); ov.id = 'w98'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Dungeon crawler');
    ov.innerHTML = '<div class="w98-screen"><div class="w98-desktop"><div class="w98-icons"></div></div>' +
      '<div class="w98-taskbar"><button type="button" class="w98-b w98-start">' + IC.flag + '<b>Start</b></button><i class="w98-sep"></i><div class="w98-tasks"></div>' +
      '<div class="w98-tray"><button type="button" class="w98-exit" id="w98-close" title="Shut down">&#9211; Exit</button><span class="w98-clock"></span></div></div>' +
      '<div class="w98-startmenu">' +
        '<button type="button" data-s="banner">' + IC.img + '<span>title_banner.png</span></button>' +
        '<button type="button" data-s="txt">' + IC.txt + '<span>dungeon_crawler.txt</span></button>' +
        '<button type="button" data-s="folder">' + IC.folder + '<span>Screenshots</span></button>' +
        '<button type="button" data-s="howexit">' + IC.folder + '<span>How to Exit</span></button>' +
        '<hr><button type="button" data-s="exit"><span>Shut Down...</span></button>' +
      '</div></div>';
    document.body.append(ov);

    screen = ov.querySelector('.w98-screen');
    desktop = ov.querySelector('.w98-desktop');
    tasksBox = ov.querySelector('.w98-tasks');
    clock = ov.querySelector('.w98-clock');
    startMenu = ov.querySelector('.w98-startmenu');

    // Overlay CRT + Curvatura convessa morbida
    screen.append(mk('div', 'w98-crt'));
    (function addCrtBulge() {
      const size = 256;
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(size, size);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const nx = (x / (size - 1)) * 2 - 1;
          const ny = (y / (size - 1)) * 2 - 1;
          const r2 = nx * nx + ny * ny;
          const k = -0.07 * r2;
          const i = (y * size + x) * 4;
          img.data[i]     = Math.max(0, Math.min(255, Math.round(128 + nx * k * 127)));
          img.data[i + 1] = Math.max(0, Math.min(255, Math.round(128 + ny * k * 127)));
          img.data[i + 2] = 128;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('style', 'position:fixed;width:0;height:0;pointer-events:none');
      svg.innerHTML = `<defs>
        <filter id="crt-bulge" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
          <feImage href="${c.toDataURL('image/png')}" result="map" preserveAspectRatio="none"/>
          <feDisplacementMap in="SourceGraphic" in2="map" scale="24" xChannelSelector="R" yChannelSelector="G" edgeMode="duplicate"/>
        </filter>
      </defs>`;
      document.body.append(svg);
    })();

    // Icone Desktop
    const icons = desktop.querySelector('.w98-icons');
    const iBn = mk('button', 'w98-icon', IC.img + '<span>title_banner.png</span>');
    const iTxt = mk('button', 'w98-icon', IC.txt + '<span>dungeon_crawler.txt</span>');
    const iFo = mk('button', 'w98-icon', IC.folder + '<span>Screenshots</span>');
    const iExit = mk('button', 'w98-icon', IC.folder + '<span>How to Exit</span>');
    iBn.type = iTxt.type = iFo.type = iExit.type = 'button';
    icons.append(iBn, iTxt, iFo, iExit);

    const W = Math.max(900, innerWidth), H = Math.max(600, innerHeight);
    const winW = Math.min(640, Math.round(W * .5));
    const winX = Math.round(W * .12);
    const bnH = Math.min(185, Math.round(H * .24));
    const bnY = Math.round(H * .05);

    bn = makeWin({ title: 'title_banner.png - Imaging', icon: IC.img, menu: ['File', 'Edit', 'View', 'Help'], x: winX, y: bnY, w: winW, h: bnH });
    bn.body.innerHTML = '<div class="w98-viewer" style="background:#0d1117;"><img alt="Software Engineering Exam"></div>';
    bn.status.textContent = 'SOFTWARE ENGINEERING EXAM';

    np = makeWin({ title: 'dungeon_crawler.txt - Notepad', icon: IC.txt, menu: ['File', 'Edit', 'Search', 'Help'], x: winX, y: bnY + bnH + 14, w: winW, h: Math.min(420, Math.round(H * .54)) });
    np.body.innerHTML = '<div class="w98-edit" tabindex="0"></div>';

    fo = makeWin({ title: 'Screenshots', icon: IC.folder, x: Math.round(W * .34), y: Math.round(H * .26), w: Math.min(620, Math.round(W * .46)), h: Math.min(420, Math.round(H * .5)),
      extra: '<div class="w98-addr"><span>Address</span><div class="w98-field">' + IC.folder + '<span>C:\\Dungeon_Crawler\\Screenshots</span></div></div>' });
    fo.body.innerHTML = '<div class="w98-files"></div>';

    // Cartella "How to Exit" + file readme interno
    exitFo = makeWin({ title: 'How to Exit', icon: IC.folder, x: Math.round(W * .26), y: Math.round(H * .22), w: Math.min(460, Math.round(W * .36)), h: Math.min(300, Math.round(H * .38)),
      extra: '<div class="w98-addr"><span>Address</span><div class="w98-field">' + IC.folder + '<span>C:\\Dungeon_Crawler\\How to Exit</span></div></div>' });
    exitFo.body.innerHTML = '<div class="w98-files"><button type="button" class="w98-file" id="w98-readme-btn"><span class="w98-thumb" style="background:transparent;border:0;box-shadow:none;">' + IC.txt + '</span><span class="w98-lbl">how_to_exit.txt</span></button></div>';
    exitFo.status.innerHTML = '<span>1 object(s)</span><span>Click to read</span>';

    exitTxt = makeWin({ title: 'how_to_exit.txt - Notepad', icon: IC.txt, menu: ['File', 'Edit', 'Search', 'Help'], x: Math.round(W * .3), y: Math.round(H * .28), w: Math.min(480, Math.round(W * .38)), h: Math.min(300, Math.round(H * .38)) });
    exitTxt.body.innerHTML = '<div class="w98-edit" tabindex="0">HOW TO EXIT WINDOWS 98:\n\n1. Click the green blinking "Exit" button in the bottom-right corner of the taskbar.\n\n2. Or click "Start" -> "Shut Down..." in the bottom-left corner.\n\n3. Or simply press the ESC key on your keyboard.</div>';
    exitTxt.status.textContent = 'Ln 1, Col 1';

    exitFo.body.querySelector('#w98-readme-btn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (exitTxt.el.classList.contains('hidden')) show(exitTxt, btn);
      else { exitTxt.el.classList.remove('min'); focusWin(exitTxt); }
    });

    vw = makeWin({ title: 'Imaging', icon: IC.img, menu: ['File', 'Edit', 'View', 'Window', 'Help'], x: Math.round(W * .2), y: Math.round(H * .1), w: Math.min(920, Math.round(W * .62)), h: Math.min(660, Math.round(H * .74)),
      extra: '<div class="w98-tool"><button type="button" class="w98-b" data-v="prev">&#9664; Previous</button><button type="button" class="w98-b" data-v="next">Next &#9654;</button><span class="w98-count"></span></div>' });
    vw.body.innerHTML = '<div class="w98-viewer"><img alt=""></div>';
    vw.el.querySelector('.w98-tool').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) showShot(vi + (b.dataset.v === 'next' ? 1 : -1)); });
    window.addEventListener('keydown', (e) => { if (!ov.classList.contains('active') || vw.el.classList.contains('hidden')) return; if (e.key === 'ArrowRight') showShot(vi + 1); else if (e.key === 'ArrowLeft') showShot(vi - 1); });

    iBn.addEventListener('click', () => { if (bn.el.classList.contains('hidden')) show(bn, iBn); else { bn.el.classList.remove('min'); focusWin(bn); } });
    iTxt.addEventListener('click', () => { if (np.el.classList.contains('hidden')) show(np, iTxt); else { np.el.classList.remove('min'); focusWin(np); } });
    iFo.addEventListener('click', () => { if (fo.el.classList.contains('hidden')) show(fo, iFo); else { fo.el.classList.remove('min'); focusWin(fo); } });
    iExit.addEventListener('click', () => { if (exitFo.el.classList.contains('hidden')) show(exitFo, iExit); else { exitFo.el.classList.remove('min'); focusWin(exitFo); } });

    ov.querySelector('.w98-start').addEventListener('click', (e) => { e.stopPropagation(); startMenu.classList.toggle('open'); });
    screen.addEventListener('pointerdown', (e) => { if (!e.target.closest('.w98-startmenu, .w98-start')) startMenu.classList.remove('open'); });
    startMenu.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; startMenu.classList.remove('open');
      if (b.dataset.s === 'banner') iBn.click();
      else if (b.dataset.s === 'txt') iTxt.click();
      else if (b.dataset.s === 'folder') iFo.click();
      else if (b.dataset.s === 'howexit') iExit.click();
      else exit();
    });
    $('w98-close').addEventListener('click', exit);
    const tick = () => { clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }; tick(); setInterval(tick, 15000);
  }

  function exit() {
    if (!ov.classList.contains('active')) return;
    screen.classList.add('off');
    setTimeout(() => { ov.classList.remove('active'); screen.classList.remove('off'); wins.forEach((r) => { r.el.classList.add('hidden'); r.el.classList.remove('min', 'max', 'pending', 'active'); r.task.hidden = true; }); startMenu.classList.remove('open'); }, 380);
  }

  window.openDungeon = function (w) {
    if (!built) build();
    shots = (w.shots && w.shots.length) ? w.shots : DEF_SHOTS;
    const text = (w.details && w.details.length) ? w.details : DEF_TEXT;
    const icons = desktop.querySelectorAll('.w98-icon');

    const bannerSrc = w.banner || 'ascii-title.png';
    bn.body.querySelector('img').src = encodeURI(bannerSrc);

    np.body.querySelector('.w98-edit').textContent = text.join('\n\n');
    np.status.textContent = 'Ln 1, Col 1'; fo.status.innerHTML = '<span>' + shots.length + ' object(s)</span><span>Click an image to open it</span>';
    const files = fo.body.querySelector('.w98-files'); files.replaceChildren();
    shots.forEach((s, i) => {
      const b = mk('button', 'w98-file', '<span class="w98-thumb"><img alt=""></span><span class="w98-lbl"></span>'); b.type = 'button';
      const im = b.querySelector('img'); im.src = encodeURI(s.src); im.onerror = () => { im.replaceWith(mk('span', 'w98-noimg', IC.img)); };
      b.querySelector('.w98-lbl').textContent = s.src.split('/').pop();
      b.addEventListener('click', () => { files.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); showShot(i, b.querySelector('.w98-thumb')); });
      files.append(b);
    });
    ov.classList.add('active'); screen.classList.add('booting');
    setTimeout(() => {
      screen.classList.remove('booting');
      show(np, icons[1]);
      setTimeout(() => show(bn, icons[0]), 90);
    }, 850);
  };
})();

/* =====================================================================
   PERSONAL PROJECTS: Foglio di quaderno a righe stropicciato con adesivi
   ===================================================================== */
(function () {
  if (!window.matchMedia('(min-width: 769px)').matches) return;
  const $ = (id) => document.getElementById(id);
  let nbOverlay = null;

  function openZoom(src, caption) {
    const glass = $('dnd-glass-overlay');
    const gImg = $('dnd-glass-img');
    const gCap = $('dnd-glass-caption');
    if (!glass || !gImg) return;
    gImg.src = encodeURI(src);
    gImg.style.backgroundColor = '#FFFFFF';
    gImg.style.padding = '14px';
    gImg.style.borderRadius = '4px';
    if (gCap) gCap.textContent = caption || '';
    glass.classList.add('active');
  }

  function buildNotebook() {
    // Filtro SVG per la texture stropicciata del foglio
    if (!$('pp-crumple')) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('style', 'position:fixed;width:0;height:0;pointer-events:none');
      svg.innerHTML =
        '<defs><filter id="pp-crumple">' +
          '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="7" result="noise"/>' +
          '<feDiffuseLighting in="noise" lighting-color="#ffffff" surfaceScale="1.6">' +
            '<feDistantLight azimuth="45" elevation="58"/>' +
          '</feDiffuseLighting>' +
        '</filter></defs>';
      document.body.appendChild(svg);
    }

    nbOverlay = document.createElement('div');
    nbOverlay.id = 'pp-notebook-overlay';
    nbOverlay.setAttribute('role', 'dialog');
    nbOverlay.setAttribute('aria-modal', 'true');
    nbOverlay.setAttribute('aria-label', 'Personal projects notebook');

    nbOverlay.innerHTML =
      '<div class="pp-sheet">' +
        '<div class="pp-holes" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
        '<div class="pp-header">' +
          '<div><h2 class="pp-title">Personal projects</h2><p class="pp-sub">Peel an adhesive sticker to pull out the printed sheets</p></div>' +
          '<button type="button" class="pp-close" id="pp-nb-close">Close &#10005;</button>' +
        '</div>' +
        '<div class="pp-stage" id="pp-stage"></div>' +
      '</div>';

    document.body.appendChild(nbOverlay);

    const stage = nbOverlay.querySelector('#pp-stage');
    const rots = [-2.4, 1.8, -1.2, 2.5, -1.8, 1.4];

    function makeSticker(key, variantClass, badgeText, fallbackTitle) {
      const folder = (window.PERSONAL_FOLDERS && window.PERSONAL_FOLDERS[key]) || {};
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pp-sticker ' + variantClass;
      btn.dataset.folder = key;

      const renderFallback = () => {
        btn.classList.remove('has-img');
        btn.innerHTML =
          '<span class="pp-sticker-badge">' + badgeText + '</span>' +
          '<span class="pp-sticker-name">' + (folder.title || fallbackTitle) + '</span>' +
          '<span class="pp-sticker-hint">Click to pull out prints!</span>';
      };

      if (folder.stickerImg) {
        const im = new Image();
        im.className = 'pp-sticker-img';
        im.alt = folder.title || fallbackTitle;
        im.onload = () => {
          btn.classList.add('has-img');
          btn.replaceChildren(im);
        };
        im.onerror = renderFallback;
        im.src = encodeURI(folder.stickerImg);
      } else {
        renderFallback();
      }

      btn.addEventListener('click', () => renderFolder(key));
      return btn;
    }

    function renderStickers() {
      stage.className = 'pp-stage';
      stage.replaceChildren(
        makeSticker('music', 'music', 'Archive 01', 'Music related project'),
        makeSticker('veleno', 'veleno', 'Zine & Print', 'VelenoZine')
      );
    }

    function renderFolder(key) {
      const defaults = {
        music: {
          title: 'Music related project',
          description: 'All artworks in this collection are fan-made projects created as personal Photoshop and graphic design practice; the artists are in no way affiliated with me.'
        },
        veleno: {
          title: 'VelenoZine',
          description: 'A fan-made collaborative zine dedicated to Poison-type Pokémon, organized and curated by @ragnoeremita.'
        }
      };
      const def = defaults[key] || { title: key, description: '' };
      const folder = (window.PERSONAL_FOLDERS && window.PERSONAL_FOLDERS[key]) || { title: def.title, description: def.description, prints: [] };
      const descText = folder.description || def.description || '';

      stage.className = 'pp-prints-view';
      stage.innerHTML =
        '<div class="pp-prints-top">' +
          '<button type="button" class="pp-back">&#8592; Back to stickers</button>' +
          '<div class="pp-folder-meta">' +
            '<span class="pp-folder-label">' + (folder.title || def.title) + '</span>' +
            (descText ? '<p class="pp-folder-desc">' + descText + '</p>' : '') +
          '</div>' +
        '</div>' +
        '<div class="pp-prints-grid"></div>';

      stage.querySelector('.pp-back').addEventListener('click', renderStickers);

      const grid = stage.querySelector('.pp-prints-grid');
      (folder.prints || []).forEach((item, idx) => {
        const fig = document.createElement('figure');
        fig.className = 'pp-print-card';
        fig.style.setProperty('--rot', rots[idx % rots.length] + 'deg');
        fig.style.setProperty('--dl', (idx * 0.08) + 's');
        fig.innerHTML =
          '<img src="' + encodeURI(item.src) + '" alt="' + (item.caption || folder.title) + '">' +
          '<figcaption>' + (item.caption || '') + '</figcaption>';
        fig.addEventListener('click', () => openZoom(item.src, item.caption || folder.title));
        grid.appendChild(fig);
      });
    }

    renderStickers();

    const closeNb = () => nbOverlay.classList.remove('active');
    nbOverlay.querySelector('#pp-nb-close').addEventListener('click', closeNb);
    nbOverlay.addEventListener('click', (e) => {
      if (e.target === nbOverlay) closeNb();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nbOverlay.classList.contains('active')) {
        const glass = $('dnd-glass-overlay');
        if (glass && glass.classList.contains('active')) return;
        closeNb();
      }
    });
  }

  window.openPersonalNotebook = function () {
    if (!nbOverlay) buildNotebook();
    nbOverlay.classList.add('active');
  };
})();

// GESTIONE COOKIE BANNER E INFORMATIVA
(function () {
    const banner = document.getElementById('cookie-banner');
    const modal = document.getElementById('cookie-policy-modal');
    const STORAGE_KEY = 'gf_portfolio_cookie_consent';

    function showBannerIfNeeded() {
        if (!localStorage.getItem(STORAGE_KEY)) {
            banner.classList.add('visible');
        }
    }

    // Mostra il banner solo dopo l'apertura della copertina
    if (window.__portfolioEntered === true) {
        setTimeout(showBannerIfNeeded, 1200);
    } else {
        window.addEventListener('portfolio:entered', () => {
            setTimeout(showBannerIfNeeded, 1800);
        }, { once: true });
    }

    function saveChoice(value) {
        localStorage.setItem(STORAGE_KEY, value);
        banner.classList.remove('visible');
    }

    document.getElementById('cookie-accept').addEventListener('click', () => saveChoice('all'));
    document.getElementById('cookie-essential').addEventListener('click', () => saveChoice('essential'));

    // Apertura/chiusura modale informativo dal link in basso a destra o dal banner
    const openModal = () => modal.classList.add('active');
    const closeModal = () => modal.classList.remove('active');

    document.getElementById('open-cookie-policy').addEventListener('click', openModal);
    document.getElementById('banner-read-policy').addEventListener('click', openModal);
    document.getElementById('close-cookie-policy').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
})();