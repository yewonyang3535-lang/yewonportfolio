/* =========================================================
   YEWON Portfolio — interactions
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- project data ---------------- */
  const P = 'optimized/previews/';
  const seq = (dir, prefix, nums) => nums.map(n => `optimized/${dir}/${prefix}_${String(n).padStart(2, '0')}.webp`);

  const PROJECTS = [
    {
      title: 'Pilates Mobility', tag: 'Future Mobility · Vizcom',
      desc: 'A visionary future mobility project designed for wellness and seamless Pilates movements on the go. Developed through a 200% Vizcom AI-driven workflow from initial sketch to final renderings without conventional 3D modeling.',
      cover: 'optimized/pilates-mobility/pilates_01.webp', preview: P + 'pilates.mp4',
      media: ['optimized/pilates-mobility/pilates_01.webp', '필라테스 모빌리티/0.mp4', ...seq('pilates-mobility', 'pilates', [2,3,4,5,6,7,8,9,10,11,12,13,14])]
    },
    {
      title: 'Volvo Stellaris', tag: 'Automotive · Vizcom',
      desc: 'Volvo Internship Competition. An initiative to build an end-to-end workflow entirely in Vizcom without conventional modeling. Successfully utilized AI for 3D modeling and completed final renderings within an accelerated two-week timeframe.',
      cover: 'optimized/volvo/volvo_01.webp',
      media: seq('volvo', 'volvo', [1,2,5,6,7,8,9,10,11,3,4])
    },
    {
      title: 'Orbit Interior', tag: 'Interior · Vizcom',
      desc: 'A project exploring the capabilities of Vizcom for interior design without traditional 3D modeling. Established a proprietary workflow encompassing the entire process from sketch to final rendering.',
      cover: 'optimized/interior/interior_01.webp',
      media: seq('interior', 'interior', [1,2,3,4,5,6,7,8])
    },
    {
      title: 'Vizcom Works', tag: 'Research · Rendering',
      desc: "While many use Vizcom, few know how to rapidly generate high-quality outputs that avoid the typical 'AI-generated' aesthetic. I have been continuously researching and developing solutions since 2025 across multiple projects.",
      cover: 'optimized/vizcomworks/vizcomworks_01.webp',
      media: seq('vizcomworks', 'vizcomworks', Array.from({ length: 17 }, (_, i) => i + 1))
    },
    {
      title: 'Gangnam', tag: 'AI Film', award: true,
      desc: 'An award-winning project reframing Gangnam — moving away from its typical cold, urban image to highlight its educational excellence and supportive systems. It portrays the city as a symbol of new beginnings and the courage to take on second chances.',
      cover: P + 'gangnam.webp', preview: P + 'gangnam.mp4',
      media: ['gangnam/늘 시작이 되는 도시, 강남 2.mp4#t=43.0', 'optimized/gangnam/gangnam_01.webp']
    },
    {
      title: 'Character Design', tag: 'Mascot · Branding', award: true,
      desc: "The winning entry for a University Mascot Design Competition. This project involved comprehensive character concept development and iteration to successfully capture and represent the institution's core identity.",
      cover: 'optimized/캐릭터디자인/character_01.webp',
      media: seq('캐릭터디자인', 'character', [1,2,3,4,5,6,7,8])
    },
    {
      title: 'BMW 7 Series, 20 Years Later', tag: 'Automotive · AI Film',
      desc: 'A pioneering project from the early era of generative AI. Showcased the ability to custom-design a vehicle concept and produce a complete video narrative, overcoming early technological constraints regarding visual consistency.',
      cover: P + 'bmw.webp', preview: P + 'bmw.mp4',
      media: ['BMW/[공모전 영상] 양예원_050205_01071898606.mp4', 'optimized/BMW/bmw_01.webp', 'optimized/BMW/bmw_02.webp']
    },
    {
      title: 'The Opus', tag: 'Commercial · AI Film',
      desc: "Carrier The Opus Competition. A commercial video that integrates Carrier's proprietary technology with luxurious design aesthetics. Developed using various cutting-edge AI tools including Vizcom, SeaDance, and Kling.",
      cover: P + 'opus.webp', preview: P + 'opus.mp4',
      media: ['디오퍼스/최종 검토안.mp4']
    },
    {
      title: 'Genesis Magma Concept', tag: 'Automotive · AI Film',
      desc: "A cinematic concept video for the Genesis Magma. Initial layout and dynamic framing compositions were planned using Vizcom, and the final high-quality motion sequences were generated utilizing Kling AI to capture the vehicle's aggressive styling.",
      cover: P + 'magma.webp', preview: P + 'magma.mp4',
      media: ['genesis-magma/magma.mp4']
    },
    {
      title: 'Avante Full Change', tag: 'Automotive · Narrative Edit',
      desc: 'A promotional conceptual edit for the next-generation Avante (Elantra) full-change model. Pairs sleek automotive motion graphics with a trendy Japanese voiceover narration to craft a sensory and immersive viewing experience.',
      cover: P + 'avante.webp', preview: P + 'avante.mp4',
      media: ['avante-fullchange/avante.mp4']
    },
    {
      title: 'Quantum', tag: 'Beauty Tech · Promo Film',
      desc: "A commissioned promotional video for 'Quantum', an innovative beauty device company, focusing on product aesthetics and brand identity.",
      cover: P + 'quantum.webp', preview: P + 'quantum.mp4',
      media: ['퀀텀/0122 (2)(1).mp4']
    },
    {
      title: 'Fashion', tag: 'Fashion · Vizcom Guide',
      desc: 'A comprehensive guide demonstrating the practical applications of Vizcom within the fashion industry. Originally conceptualized on Threads, the success of this content led to the creation and highly successful marketing of a specialized e-book.',
      cover: P + 'fashion.webp', preview: P + 'fashion.mp4',
      media: ['패션/패션 최종.mp4']
    },
    {
      title: 'Mediheal', tag: 'Content · Product Staging',
      desc: 'A content project summarizing professional cosmetic staging and photography tips, successfully achieving over 500 customer conversions.',
      cover: P + 'mediheal.webp', preview: P + 'mediheal.mp4',
      media: ['메디힐/메디힐 공유.mp4']
    },
    {
      title: 'Hanroro Character Art', tag: 'Illustration · Mixed AI',
      desc: 'An artistic character rendering study inspired by the musical tone of Hanroro. Reference styles were curated from Pinterest, conceptualized with Grok, and detailed using Vizcom to blend mixed illustrational visual languages.',
      cover: P + 'hanroro.webp', preview: P + 'hanroro.mp4',
      media: ['hanroro/hanroro.mp4']
    },
    {
      title: 'Tutoring & Lectures', tag: 'Education',
      desc: 'Educational content and comprehensive guides on advanced design workflows.',
      cover: 'optimized/과외 및 강의/lecture_01.webp',
      media: seq('과외 및 강의', 'lecture', [1,4,5,6,7,8,9,10,11,2,3])
    }
  ];

  const isVideo = src => /\.mp4($|#)/i.test(src);
  // keep the "#t=" media fragment but escape brackets etc. inside the path
  const url = src => {
    const [path, frag] = src.split('#t=');
    return encodeURI(path).replace(/#/g, '%23').replace(/\[/g, '%5B').replace(/\]/g, '%5D') + (frag ? '#t=' + frag : '');
  };

  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------- global pointer ---------------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, lastMove: 0, active: false };
  window.addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.lastMove = performance.now(); mouse.active = true;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.active = false; });

  /* ---------------- custom cursor ---------------- */
  const cursor = document.querySelector('.cursor');
  const cDot = cursor.querySelector('.cursor-dot');
  const cRing = cursor.querySelector('.cursor-ring');
  const cLabel = cursor.querySelector('.cursor-label');
  const ring = { x: mouse.x, y: mouse.y };

  document.addEventListener('pointerover', e => {
    const view = e.target.closest('.card, .index-row');
    const hov = e.target.closest('[data-hover], a, button');
    cursor.classList.toggle('is-view', !!view);
    cursor.classList.toggle('is-hover', !view && !!hov);
    if (view) cLabel.textContent = 'Open';
  });

  /* ---------------- aurora (soft blurred gradient blobs) ---------------- */
  class Aurora {
    constructor(canvas, palette, opts = {}) {
      this.c = canvas; this.ctx = canvas.getContext('2d');
      this.scale = opts.scale || 0.14;
      this.palette = palette;
      this.blobs = palette.map((col, i) => ({
        col, r: opts.radius ? opts.radius[i] : 0.35 + (i % 3) * 0.08,
        follow: [0.9, 0.55, -0.35, 0.25, -0.6][i % 5],
        ph: i * 1.7, x: 0.5, y: 0.5
      }));
      this.resize(); addEventListener('resize', () => this.resize());
    }
    resize() {
      const r = this.c.getBoundingClientRect();
      this.w = Math.max(32, Math.round(r.width * this.scale));
      this.h = Math.max(32, Math.round(r.height * this.scale));
      this.c.width = this.w; this.c.height = this.h;
    }
    draw(px, py, t) { // px,py: pointer in 0..1 local space
      const { ctx, w, h } = this;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const b of this.blobs) {
        const ox = 0.5 + Math.sin(t * 0.00023 + b.ph) * 0.22;
        const oy = 0.5 + Math.cos(t * 0.00019 + b.ph * 1.3) * 0.2;
        const tx = ox + (px - 0.5) * b.follow;
        const ty = oy + (py - 0.5) * b.follow;
        b.x = lerp(b.x, tx, 0.045); b.y = lerp(b.y, ty, 0.045);
        const R = b.r * Math.max(w, h);
        const g = ctx.createRadialGradient(b.x * w, b.y * h, 0, b.x * w, b.y * h, R);
        g.addColorStop(0, b.col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    }
  }

  /* ---------------- hero: dot field reacting to the cursor ---------------- */
  class Field {
    constructor(canvas) {
      this.c = canvas; this.ctx = canvas.getContext('2d');
      this.resize(); addEventListener('resize', () => this.resize());
    }
    resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const r = this.c.getBoundingClientRect();
      this.dpr = dpr; this.W = r.width; this.H = r.height;
      this.c.width = r.width * dpr; this.c.height = r.height * dpr;
      const gap = r.width < 640 ? 22 : 30;
      this.dots = [];
      for (let y = gap / 2; y < r.height; y += gap)
        for (let x = gap / 2; x < r.width; x += gap)
          this.dots.push({ x, y, ox: 0, oy: 0 });
    }
    draw(mx, my, strength) {
      const { ctx, dpr, W, H } = this;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(260, Math.max(W, H) * 0.2);
      const R2 = R * R;
      for (const d of this.dots) {
        const dx = d.x - mx, dy = d.y - my;
        const dist2 = dx * dx + dy * dy;
        let tx = 0, ty = 0, k = 0;
        if (dist2 < R2) {
          const dist = Math.sqrt(dist2) || 1;
          k = (1 - dist / R); k = k * k * strength;
          tx = (dx / dist) * k * 46;
          ty = (dy / dist) * k * 46;
        }
        d.ox = lerp(d.ox, tx, 0.12); d.oy = lerp(d.oy, ty, 0.12);
        const s = 0.9 + k * 2.6;
        if (k > 0.02) {
          ctx.fillStyle = `rgba(79,227,236,${0.25 + k * 0.75})`;
        } else {
          ctx.fillStyle = 'rgba(200,240,245,0.16)';
        }
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const hero = document.querySelector('.hero');
  const heroInner = document.getElementById('heroInner');
  const heroTitle = document.getElementById('heroTitle');
  const heroCoord = document.getElementById('heroCoord');

  // split title into letters for per-letter weight response
  const letters = [...heroTitle.textContent].map((ch, i) => {
    const s = document.createElement('span');
    s.className = 'ch'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
    s.style.animationDelay = (0.25 + i * 0.07) + 's';
    return s;
  });
  heroTitle.textContent = '';
  letters.forEach(s => heroTitle.appendChild(s));

  const aurora = new Aurora(document.getElementById('aurora'), [
    'rgba(79,227,236,0.85)', 'rgba(47,107,255,0.75)', 'rgba(25,184,207,0.7)', 'rgba(120,90,255,0.35)', 'rgba(170,255,240,0.45)'
  ]);
  const field = new Field(document.getElementById('field'));
  const hp = { x: 0.5, y: 0.5, fx: -999, fy: -999, str: 0 };
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }, { threshold: 0 }).observe(hero);

  function heroFrame(t) {
    const r = hero.getBoundingClientRect();
    const idle = !mouse.active || (t - mouse.lastMove > 2600) || mouse.y > r.bottom || mouse.y < r.top;
    let mx, my;
    if (idle) { // gentle autonomous orbit so the scene is alive on touch / idle
      mx = r.width * (0.5 + Math.sin(t * 0.0005) * 0.3);
      my = r.height * (0.5 + Math.sin(t * 0.0008) * 0.22);
    } else {
      mx = mouse.x - r.left; my = mouse.y - r.top;
    }
    hp.fx = hp.fx < -900 ? mx : lerp(hp.fx, mx, 0.18);
    hp.fy = hp.fy < -900 ? my : lerp(hp.fy, my, 0.18);
    hp.str = lerp(hp.str, idle ? 0.55 : 1, 0.05);
    const nx = hp.fx / r.width, ny = hp.fy / r.height;

    aurora.draw(nx, ny, t);
    field.draw(hp.fx, hp.fy, hp.str);

    // 3D tilt of the type block
    const rx = (ny - 0.5) * -10, ry = (nx - 0.5) * 14;
    heroInner.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(${((nx - 0.5) * -24).toFixed(1)}px, ${((ny - 0.5) * -16).toFixed(1)}px, 0)`;

    // per-letter weight swell near the cursor
    for (const s of letters) {
      const lr = s.getBoundingClientRect();
      const cx = lr.left + lr.width / 2 - r.left, cy = lr.top + lr.height / 2 - r.top;
      const d = Math.hypot(cx - hp.fx, cy - hp.fy);
      const k = Math.max(0, 1 - d / (r.width * 0.32));
      s.style.fontWeight = Math.round(200 + 560 * k * k * hp.str);
    }
    heroCoord.textContent = `X ${String(Math.round(hp.fx)).padStart(4, '0')} · Y ${String(Math.round(hp.fy)).padStart(4, '0')}`;
  }

  /* ---------------- works: 3D card stack ---------------- */
  const stage = document.getElementById('stage');
  const track = document.getElementById('track');
  const curNum = document.getElementById('curNum');
  const curTitle = document.getElementById('curTitle');
  const curTag = document.getElementById('curTag');
  const curOpen = document.getElementById('curOpen');
  const scrubFill = document.getElementById('scrubFill');
  document.getElementById('totalNum').textContent = pad(PROJECTS.length);
  document.querySelector('.hero-count').textContent = `${PROJECTS.length} Projects`;

  const cards = PROJECTS.map((p, i) => {
    const el = document.createElement('figure');
    el.className = 'card';
    el.dataset.index = i;
    el.innerHTML = `
      <img src="${url(p.cover)}" alt="${p.title}" loading="${i < 4 ? 'eager' : 'lazy'}" draggable="false">
      ${p.preview ? `<video muted loop playsinline preload="none" data-src="${url(p.preview)}"></video><span class="card-play">▶</span>` : ''}
      ${p.award ? '<span class="card-badge">Award Winner</span>' : ''}`;
    track.appendChild(el);
    const v = el.querySelector('video');
    if (v) v.addEventListener('playing', () => v.classList.add('ready'));
    return el;
  });

  const st = { cur: 0, target: 0, active: -1, tiltX: 0, tiltY: 0, visible: false, dragging: false };
  new IntersectionObserver(([e]) => {
    st.visible = e.isIntersecting;
    if (!st.visible) cards.forEach(c => c.querySelector('video')?.pause());
    else setActive(Math.round(st.cur), true);
  }, { threshold: 0.1 }).observe(stage);

  function setActive(i, force) {
    if (i === st.active && !force) return;
    const prev = st.active;
    st.active = i;
    cards.forEach((c, j) => {
      c.classList.toggle('is-active', j === i);
      const v = c.querySelector('video');
      if (!v) return;
      if (j === i && st.visible && !reduced) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
    if (prev !== i) {
      const p = PROJECTS[i];
      curNum.textContent = pad(i + 1);
      curTitle.textContent = p.title;
      curTag.textContent = p.tag + (p.award ? ' · Award' : '');
      [curTitle, curTag].forEach(el => { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
    }
  }

  function layoutCards() {
    const cw = cards[0].offsetWidth;
    const mobile = innerWidth < 720;
    const near = cw * (mobile ? 0.62 : 0.5), far = cw * (mobile ? 0.16 : 0.2);
    for (let i = 0; i < cards.length; i++) {
      const d = i - st.cur, ad = Math.abs(d), sg = Math.sign(d);
      const x = sg * (near * Math.min(ad, 1) + far * Math.max(ad - 1, 0));
      const z = -ad * 240 + (ad < 1 ? (1 - ad) * 60 : 0);
      const ry = -sg * Math.min(ad, 1) * 38;
      const y = ad * 6;
      const op = ad > 6 ? 0 : 1 - Math.max(0, ad - 4) * 0.5;
      const c = cards[i];
      c.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
      c.style.opacity = op.toFixed(3);
      c.style.zIndex = 1000 - Math.round(ad * 100);
      c.style.setProperty('--shade', Math.min(0.7, ad * 0.32).toFixed(3));
      c.style.visibility = op <= 0 ? 'hidden' : 'visible';
    }
    track.style.transform = `rotateX(${st.tiltX.toFixed(2)}deg) rotateY(${st.tiltY.toFixed(2)}deg)`;
    scrubFill.style.width = ((st.cur / (cards.length - 1)) * 100).toFixed(2) + '%';
  }

  // mouse: horizontal position scrubs through the stack
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    const t = clamp((e.clientX - r.left - r.width * 0.12) / (r.width * 0.76), 0, 1);
    st.target = t * (cards.length - 1);
    const ny = (e.clientY - r.top) / r.height - 0.5;
    st.tiltXT = ny * -8;
    st.tiltYT = (t - 0.5) * 6;
  });
  stage.addEventListener('pointerleave', () => { st.target = Math.round(st.target); st.tiltXT = 0; st.tiltYT = 0; });

  // touch / pen: drag to browse, tap to open
  let drag = null;
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    drag = { x: e.clientX, y: e.clientY, start: st.target, moved: false };
  });
  stage.addEventListener('pointermove', e => {
    if (!drag || e.pointerType === 'mouse') return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 8) drag.moved = true;
    st.target = clamp(drag.start - dx / (stage.offsetWidth * 0.32), 0, cards.length - 1);
  });
  const endDrag = () => { if (drag) { st.target = Math.round(st.target); setTimeout(() => { drag = null; }, 0); } };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  stage.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    if (drag && drag.moved) return;
    const i = +card.dataset.index;
    if (finePointer || i === Math.round(st.cur)) openViewer(i);
    else st.target = i;
  });
  curOpen.addEventListener('click', () => openViewer(Math.round(st.cur)));

  document.addEventListener('keydown', e => {
    if (viewer.classList.contains('open') || !st.visible) return;
    if (e.key === 'ArrowRight') st.target = clamp(Math.round(st.target) + 1, 0, cards.length - 1);
    if (e.key === 'ArrowLeft') st.target = clamp(Math.round(st.target) - 1, 0, cards.length - 1);
    if (e.key === 'Enter') openViewer(Math.round(st.cur));
  });

  st.tiltXT = 0; st.tiltYT = 0;
  function worksFrame() {
    st.cur = lerp(st.cur, st.target, 0.085);
    if (Math.abs(st.cur - st.target) < 0.001) st.cur = st.target;
    st.tiltX = lerp(st.tiltX, st.tiltXT, 0.06);
    st.tiltY = lerp(st.tiltY, st.tiltYT, 0.06);
    layoutCards();
    setActive(clamp(Math.round(st.cur), 0, cards.length - 1));
  }

  /* ---------------- index list + floating preview ---------------- */
  const list = document.getElementById('indexList');
  const float = document.getElementById('indexFloat');
  const floatImg = float.querySelector('img');
  PROJECTS.forEach((p, i) => {
    const li = document.createElement('li');
    li.className = 'index-row reveal';
    li.tabIndex = 0;
    li.innerHTML = `
      <span class="ir-num">${pad(i + 1)}</span>
      <span class="ir-title">${p.title}</span>
      <span class="ir-tag">${p.award ? '<span class="ir-award">Award</span> ' : ''}${p.tag}</span>
      <span class="ir-arrow">→</span>`;
    li.addEventListener('mouseenter', () => { floatImg.src = url(p.cover); float.classList.add('show'); });
    li.addEventListener('mouseleave', () => float.classList.remove('show'));
    li.addEventListener('click', () => openViewer(i));
    li.addEventListener('keydown', e => { if (e.key === 'Enter') openViewer(i); });
    list.appendChild(li);
  });
  const fl = { x: 0, y: 0, vx: 0 };
  function floatFrame() {
    if (!float.classList.contains('show')) { fl.x = mouse.x; fl.y = mouse.y; return; }
    const nx = lerp(fl.x, mouse.x, 0.14), ny = lerp(fl.y, mouse.y, 0.14);
    fl.vx = lerp(fl.vx, nx - fl.x, 0.2);
    fl.x = nx; fl.y = ny;
    const w = float.offsetWidth, h = float.offsetHeight;
    float.style.left = (fl.x + 28) + 'px';
    float.style.top = (fl.y - h / 2) + 'px';
    float.style.rotate = clamp(fl.vx * 0.6, -10, 10).toFixed(2) + 'deg';
    if (fl.x + 28 + w > innerWidth) float.style.left = (fl.x - w - 28) + 'px';
  }

  /* ---------------- footer glow ---------------- */
  const footer = document.querySelector('.footer');
  const footAurora = new Aurora(document.getElementById('footerGlow'), [
    'rgba(79,227,236,0.55)', 'rgba(47,107,255,0.45)', 'rgba(25,184,207,0.4)'
  ], { scale: 0.1, radius: [0.4, 0.35, 0.3] });
  let footVisible = false;
  new IntersectionObserver(([e]) => { footVisible = e.isIntersecting; }).observe(footer);

  /* ---------------- viewer ---------------- */
  const viewer = document.getElementById('viewer');
  const vTitle = document.getElementById('vTitle');
  const vTag = document.getElementById('vTag');
  const vDesc = document.getElementById('vDesc');
  const vCount = document.getElementById('vCount');
  const vThumbs = document.getElementById('vThumbs');
  const vMedia = document.getElementById('vMedia');
  const vImg = document.getElementById('vImg');
  const vVideo = document.getElementById('vVideo');
  const vw = { p: 0, m: 0 };
  let lastFocus = null;

  function openViewer(pi, mi = 0) {
    const p = PROJECTS[pi];
    vw.p = pi;
    lastFocus = document.activeElement;
    vTitle.textContent = p.title;
    vTag.textContent = `${pad(pi + 1)} — ${p.tag}${p.award ? ' · Award Winner' : ''}`;
    vDesc.textContent = p.desc;
    vThumbs.innerHTML = '';
    p.media.forEach((src, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Media ${i + 1}`);
      b.innerHTML = isVideo(src) ? '<span class="vt-video">▶ Film</span>' : `<img src="${url(src)}" alt="" loading="lazy">`;
      b.addEventListener('click', () => showMedia(i));
      vThumbs.appendChild(b);
    });
    // preload images of this project
    p.media.filter(s => !isVideo(s)).slice(0, 4).forEach(s => { const im = new Image(); im.src = url(s); });
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    cards.forEach(c => c.querySelector('video')?.pause());
    showMedia(mi);
    document.getElementById('vClose').focus({ preventScroll: true });
  }

  function closeViewer() {
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    vVideo.pause();
    setTimeout(() => { if (!viewer.classList.contains('open')) { vVideo.removeAttribute('src'); vVideo.load(); } }, 500);
    setActive(st.active, true);
    lastFocus?.focus?.({ preventScroll: true });
  }

  function showMedia(i) {
    const media = PROJECTS[vw.p].media;
    vw.m = (i + media.length) % media.length;
    const src = media[vw.m];
    vMedia.classList.remove('is-loaded');
    vImg.classList.remove('loaded'); vVideo.classList.remove('loaded');
    if (isVideo(src)) {
      vImg.style.display = 'none'; vImg.removeAttribute('src');
      vVideo.style.display = 'block';
      vVideo.src = url(src);
      vVideo.onloadeddata = () => { vMedia.classList.add('is-loaded'); vVideo.classList.add('loaded'); };
      vVideo.play().catch(() => { vVideo.muted = true; vVideo.play().catch(() => {}); });
    } else {
      vVideo.pause(); vVideo.style.display = 'none'; vVideo.removeAttribute('src');
      vImg.style.display = 'block';
      vImg.onload = () => { vMedia.classList.add('is-loaded'); vImg.classList.add('loaded'); };
      vImg.src = url(src);
      vImg.alt = `${PROJECTS[vw.p].title} — ${vw.m + 1}`;
      if (vImg.complete && vImg.naturalWidth) vImg.onload();
    }
    vCount.textContent = `${pad(vw.m + 1)} / ${pad(media.length)}`;
    [...vThumbs.children].forEach((b, j) => b.classList.toggle('on', j === vw.m));
    vThumbs.children[vw.m]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  document.getElementById('vClose').addEventListener('click', closeViewer);
  document.getElementById('vPrev').addEventListener('click', () => showMedia(vw.m - 1));
  document.getElementById('vNext').addEventListener('click', () => showMedia(vw.m + 1));
  viewer.querySelector('.viewer-bg').addEventListener('click', closeViewer);
  vImg.addEventListener('click', () => showMedia(vw.m + 1));
  document.addEventListener('keydown', e => {
    if (!viewer.classList.contains('open')) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowRight') showMedia(vw.m + 1);
    if (e.key === 'ArrowLeft') showMedia(vw.m - 1);
  });
  let sx = null;
  vMedia.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; }, { passive: true });
  vMedia.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) showMedia(vw.m + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------------- reveal on scroll ---------------- */
  document.querySelectorAll('.works-head, .works-info, .index-head, .about-intro, .about-cols, .tools, .footer-big').forEach(el => el.classList.add('reveal'));
  const ro = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    if (el.classList.contains('index-row')) el.style.transitionDelay = (i % 6) * 0.05 + 's';
    ro.observe(el);
  });

  /* ---------------- main loop ---------------- */
  function loop(t) {
    // cursor
    cDot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
    ring.x = lerp(ring.x, mouse.x, 0.16); ring.y = lerp(ring.y, mouse.y, 0.16);
    cRing.style.transform = `translate3d(${ring.x.toFixed(1)}px, ${ring.y.toFixed(1)}px, 0)`;

    if (heroVisible) heroFrame(t);
    if (st.visible || st.active < 0) worksFrame();
    floatFrame();
    if (footVisible) {
      const r = footer.getBoundingClientRect();
      footAurora.draw((mouse.x - r.left) / r.width, (mouse.y - r.top) / r.height, t);
    }
    requestAnimationFrame(loop);
  }

  if (reduced) {
    heroFrame(0); worksFrame();
    // still respond, just without the continuous loop on the hero
    const tick = () => { if (st.visible) worksFrame(); floatFrame(); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  } else {
    requestAnimationFrame(loop);
  }
})();
