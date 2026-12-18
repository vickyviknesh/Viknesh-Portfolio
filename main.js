/* Viknesh H portfolio, vanilla JS, no dependencies */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Page load ---------- */
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    root.classList.add('loaded');
    typeApi();
    rotateWords();
  };
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 900))]).then(() => setTimeout(start, calm ? 0 : 450));
  setTimeout(start, 2200); // hard cap, the loader never blocks content

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Typed API console (existing feature, kept) ---------- */
  const api = $('#api');
  const calls = [
    'POST /api/leads\n→ Zoho CRM updated\n→ WhatsApp + email sent\n200 OK',
    'GET /api/payslip?month=12\n→ token verified\n→ report generated\n200 OK',
    'POST /api/leave/approve\n→ audit log saved\n→ push notification sent\n200 OK',
    'POST /api/sync/postgres\n→ fields mapped to columns\n→ rows upserted\n200 OK'
  ];
  function typeApi() {
    if (!api) return;
    if (calm) { api.textContent = calls[0]; return; }
    let n = 0, i = 0;
    const step = () => {
      const t = calls[n];
      api.textContent = t.slice(0, ++i);
      if (i < t.length) setTimeout(step, t[i - 1] === '\n' ? 220 : 28);
      else setTimeout(() => { n = (n + 1) % calls.length; i = 0; step(); }, 2200);
    };
    step();
  }

  /* ---------- Rotating hero phrase ---------- */
  function rotateWords() {
    const el = $('#typed');
    if (!el || calm) return;
    const words = [
      'secure Web APIs with ASP.NET Core',
      'SQL Server schemas & stored procedures',
      'Zoho CRM & third-party integrations',
      'payroll, HRMS & approval workflows',
      'WhatsApp, SMS & email notifications'
    ];
    let w = 0, c = words[0].length, del = true;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      el.textContent = word.slice(0, c);
      let wait = del ? 26 : 48;
      if (!del && c === word.length) { del = true; wait = 2000; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 280; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2400);
  }

  /* ---------- Particle network background (existing feature, optimised) ---------- */
  const canvas = $('#bg');
  if (canvas && !calm) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK = 120;
    let W, H, P = [], running = true, raf;
    const size = () => {
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, W / 18));
      P = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        c: Math.random() < .5 ? '155,130,255' : '255,182,94'
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.fillStyle = `rgba(${p.c},.8)`;
        ctx.fillRect(p.x, p.y, 2, 2);
        for (let j = i + 1; j < P.length; j++) {
          const q = P[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${p.c},${(1 - Math.sqrt(d2) / LINK) * .22})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      if (running) raf = requestAnimationFrame(draw);
    };
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    size(); draw();
  }

  /* ---------- Mouse-following spotlight + hero portrait tilt (existing, kept) ---------- */
  const spot = $('.spot');
  const portrait = $('.portrait');
  if (finePointer && !calm) {
    let mx = innerWidth * .7, my = innerHeight * .3, queued = false;
    const apply = () => {
      queued = false;
      if (spot) spot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (portrait && scrollY < innerHeight) {
        portrait.style.transform = `rotateY(${(mx / innerWidth - .5) * 18}deg) rotateX(${(.5 - my / innerHeight) * 12}deg)`;
      }
    };
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      if (!queued) { queued = true; requestAnimationFrame(apply); }
    }, { passive: true });

    /* magnetic buttons */
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });

    /* 3D tilt cards with glare */
    $$('.tilt').forEach(card => {
      const max = card.classList.contains('proj') ? 7 : 5;
      card.addEventListener('pointerenter', () => card.classList.add('tilting'));
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${(px - .5) * max * 2}deg`);
        card.style.setProperty('--rx', `${(.5 - py) * max * 2}deg`);
        card.style.setProperty('--gx', `${px * 100}%`);
        card.style.setProperty('--gy', `${py * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Navigation ---------- */
  const nav = $('.nav');
  const links = $$('.nav-links a[data-nav]');
  const ind = $('.nav-ind');
  const burger = $('.burger');

  const moveInd = a => {
    if (!ind) return;
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1;
    ind.style.width = `${a.offsetWidth}px`;
    ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  let current = 'home';
  const setActive = id => {
    current = id;
    links.forEach(a => {
      const on = a.dataset.nav === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    moveInd(links.find(a => a.dataset.nav === id));
  };

  const closeMenu = () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); burger.focus(); } });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) closeMenu(); });
  addEventListener('resize', () => { moveInd(links.find(a => a.dataset.nav === current)); if (innerWidth > 920) closeMenu(); });
  if (document.fonts) document.fonts.ready.then(() => setActive(current));

  /* Active section: the last section whose top has passed the upper third of the viewport */
  const sections = $$('[data-section]');

  /* ---------- Scroll-driven UI (single rAF-throttled handler) ---------- */
  const bar = $('.progress i');
  const toTop = $('.to-top');
  const tl = $('.timeline');
  const tlFill = $('.tl-line i');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    if (bar) bar.style.transform = `scaleX(${p})`;
    nav.classList.toggle('scrolled', y > 20);
    if (toTop) { toTop.classList.toggle('show', y > 700); toTop.style.setProperty('--p', p.toFixed(3)); }

    const mark = innerHeight * .35;
    let id = sections[0].dataset.section;
    for (const s of sections) if (s.getBoundingClientRect().top <= mark) id = s.dataset.section;
    if (y + innerHeight >= document.documentElement.scrollHeight - 4) id = sections[sections.length - 1].dataset.section;
    if (id !== current) setActive(id);

    if (tl && tlFill) {
      const r = tl.getBoundingClientRect();
      const tp = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
      tlFill.style.setProperty('--p', tp.toFixed(3));
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  setActive(current);

  /* ---------- Reveal on scroll + skill bars + counters ---------- */
  const countUp = el => {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const suf = el.dataset.suffix || '';
    if (calm || target === 0) { el.textContent = target.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const f = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.rv').forEach(el => io.observe(el));

    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        countUp(e.target);
        cio.unobserve(e.target);
      });
    }, { threshold: .6 });
    $$('[data-count]').forEach(el => cio.observe(el));
  } else {
    $$('.rv').forEach(el => el.classList.add('in'));
  }

  /* ---------- Copy to clipboard ---------- */
  const toast = $('.toast');
  let tt;
  const say = msg => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => toast.classList.remove('show'), 2000);
  };
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    const text = b.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      say('Copied: ' + text);
    } catch {
      say(text);
    }
  }));
})();
