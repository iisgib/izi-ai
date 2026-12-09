document.addEventListener('DOMContentLoaded', () => {

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ---------- Year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Portfolio viewer (opens when an industry card is clicked) ---------- */
  const modal = document.getElementById('pfModal');
  const player = document.getElementById('pfPlayer');
  const thumbsEl = document.getElementById('pfThumbs');
  const titleEl = document.getElementById('pfTitle');
  const counterEl = document.getElementById('pfCounter');
  const closeBtn = document.getElementById('pfClose');
  const ytFrame = document.getElementById('pfYouTube');
  const cards = document.querySelectorAll('.portfolio-card');
  const gallery = window.PORTFOLIO || {};
  let activeCard = null;
  let activeList = [];
  let activeIndex = 0;

  cards.forEach(card => {
    const count = (gallery[card.dataset.industry] || []).length;
    const badge = document.createElement('span');
    badge.className = 'portfolio-count';
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = count > 1 ? count : '';
    card.appendChild(badge);
  });

  function stopYouTube() {
    ytFrame.hidden = true;
    ytFrame.removeAttribute('src');
  }

  function playClip(index) {
    const item = activeList[index];
    if (!item) return;
    activeIndex = index;
    const label = activeList.length > 1 ? `${index + 1} / ${activeList.length}` : '';
    counterEl.textContent = item.title ? (label ? `${item.title} · ${label}` : item.title) : label;
    if (item.yt) {
      player.pause();
      player.removeAttribute('src');
      player.load();
      player.hidden = true;
      ytFrame.hidden = false;
      ytFrame.src = `https://www.youtube-nocookie.com/embed/${item.yt}?autoplay=1&rel=0&modestbranding=1`;
    } else {
      stopYouTube();
      player.hidden = false;
      player.poster = item.poster;
      player.src = item.src;
      const p = player.play();
      if (p) p.catch(() => {});
    }
    thumbsEl.querySelectorAll('.pf-thumb').forEach((t, i) => {
      t.classList.toggle('active', i === index);
      t.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function openViewer(card, start = 0) {
    activeList = gallery[card.dataset.industry] || [];
    if (!activeList.length) return;
    activeCard = card;
    titleEl.textContent = card.dataset.viewerTitle || card.querySelector('figcaption').textContent;
    thumbsEl.innerHTML = '';
    thumbsEl.hidden = activeList.length < 2;
    activeList.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pf-thumb';
      b.innerHTML = `<img src="${item.poster}" alt="" loading="lazy">`;
      b.addEventListener('click', () => playClip(i));
      thumbsEl.appendChild(b);
    });
    modal.hidden = false;
    document.body.classList.add('pf-open');
    playClip(start);
    closeBtn.focus();
  }

  function closeViewer() {
    if (modal.hidden) return;
    player.pause();
    player.removeAttribute('src');
    player.load();
    stopYouTube();
    modal.hidden = true;
    document.body.classList.remove('pf-open');
    if (activeCard) activeCard.focus({ preventScroll: true });
    activeCard = null;
  }

  cards.forEach(card => {
    card.addEventListener('click', () => openViewer(card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(card); }
    });
  });
  document.querySelectorAll('.music-card').forEach(card => {
    card.dataset.viewerTitle = 'Produced by SHOX';
    const open = () => openViewer(card, Number(card.dataset.index) || 0);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  modal.querySelectorAll('[data-pf-close]').forEach(el => el.addEventListener('click', closeViewer));
  player.addEventListener('ended', () => {
    if (activeIndex < activeList.length - 1) playClip(activeIndex + 1);
  });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeViewer(); return; }
    if (e.key === 'Tab') {
      const focusable = [...modal.querySelectorAll('button, video[controls]')].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Language ---------- */
  document.addEventListener('izi:lang', e => {
    const lang = e.detail;
    closeBtn.setAttribute('aria-label', i18nGet(lang, 'portfolio.close'));
    cards.forEach(card => {
      card.setAttribute('aria-label', `${i18nGet(lang, 'portfolio.open')}: ${card.querySelector('figcaption').textContent}`);
    });
    if (activeCard) titleEl.textContent = activeCard.querySelector('figcaption').textContent;
  });
  initLanguage();

  /* ---------- Sticky header ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
    document.getElementById('progressBar').style.width = (scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Custom cursor ---------- */
  const cursor = document.getElementById('cursorDot');
  if (!isTouch) {
    window.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.classList.add('active');
    });
    document.querySelectorAll('a, button, .magnetic, .portfolio-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
    });
  }

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal, .reveal-lines').forEach(el => io.observe(el));

  /* ---------- Magnetic buttons ---------- */
  if (!isTouch) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Autoplaying previews (portfolio cards + hero reel) ---------- */
  if (!reduceMotion) {
    const videoIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
          const p = video.play();
          if (p) p.catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('video[data-autoplay]').forEach(v => videoIO.observe(v));
  }


  /* ---------- Before / after slider ---------- */
  const baFrame = document.getElementById('baFrame');
  if (baFrame) {
    const baA = document.getElementById('baAfter');
    const baB = document.getElementById('baBefore');
    let pos = 50, dragging = false, sweep = null;
    const setPos = (v) => {
      pos = Math.max(0, Math.min(100, v));
      baFrame.style.setProperty('--pos', pos + '%');
      baFrame.setAttribute('aria-valuenow', Math.round(pos));
    };
    const fromEvent = (e) => {
      const r = baFrame.getBoundingClientRect();
      setPos(((e.clientX - r.left) / r.width) * 100);
    };
    baFrame.addEventListener('pointerdown', (e) => {
      dragging = true; sweep = null; baFrame.classList.add('drag');
      baFrame.setPointerCapture(e.pointerId); fromEvent(e);
    });
    baFrame.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
    const stop = () => { dragging = false; baFrame.classList.remove('drag'); };
    baFrame.addEventListener('pointerup', stop);
    baFrame.addEventListener('pointercancel', stop);
    baFrame.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setPos(pos - 5); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setPos(pos + 5); }
    });
    // keep both layers on the same frame
    const syncLoop = () => {
      if (!baA.paused && Math.abs(baA.currentTime - baB.currentTime) > 0.06) baB.currentTime = baA.currentTime;
      requestAnimationFrame(syncLoop);
    };
    const baIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!reduceMotion) {
            baA.play().catch(() => {}); baB.play().catch(() => {});
            if (!baFrame.dataset.swept) {
              baFrame.dataset.swept = '1';
              const t0 = performance.now();
              sweep = (t) => {
                const k = (t - t0) / 2600;
                if (!sweep) return;
                if (k >= 1) { sweep = null; setPos(50); return; }
                setPos(50 + Math.sin(k * Math.PI * 2) * 32 * (1 - k * 0.4));
                requestAnimationFrame(sweep);
              };
              requestAnimationFrame(sweep);
            }
          }
        } else { baA.pause(); baB.pause(); }
      });
    }, { threshold: 0.35 });
    baIO.observe(baFrame);
    if (!reduceMotion) requestAnimationFrame(syncLoop);
  }

  /* ---------- Hero: particles, ripples, camera viewfinder, parallax ---------- */
  const hero = document.querySelector('.hero');
  const canvas = document.getElementById('networkCanvas');
  if (hero && canvas) initHero(hero, canvas);

  function initHero(hero, canvas) {
    const ctx = canvas.getContext('2d');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const vf = document.getElementById('viewfinder');
    const tcEl = document.getElementById('vfTimecode');
    const FUCHSIA = '133,206,209';
    const CHARCOAL = '244,240,232';
    const REPEL = 150;
    const LINK = 135;

    let w = 0, h = 0, particles = [], bokeh = [], ripples = [];
    const ptr = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };
    const sm = { nx: 0, ny: 0 };
    let vfx = 0, vfy = 0, lastFrameNo = -1;
    let raf = 0, inView = true;

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(28, Math.min(80, Math.round(w * h / 17000)));
      particles = Array.from({ length: count }, () => {
        const z = 0.35 + Math.random() * 0.65;
        const bvx = (Math.random() - 0.5) * 0.4;
        const bvy = (Math.random() - 0.5) * 0.4;
        const x = Math.random() * w, y = Math.random() * h;
        return { x, y, vx: bvx, vy: bvy, bvx, bvy, z, r: 0.9 + z * 1.7, dx: x, dy: y };
      });
      bokeh = Array.from({ length: 9 }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 50 + Math.random() * 90, z: 0.4 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        a: 0.05 + Math.random() * 0.06, tint: i % 3 === 0 ? CHARCOAL : FUCHSIA
      }));
    }

    function step() {
      for (const p of particles) {
        p.vx += (p.bvx - p.vx) * 0.015;
        p.vy += (p.bvy - p.vy) * 0.015;
        if (ptr.active) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REPEL * REPEL) {
            const d = Math.sqrt(d2) || 1;
            const f = Math.pow(1 - d / REPEL, 2) * 0.9;
            p.vx += dx / d * f;
            p.vy += dy / d * f;
          }
        }
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
        p.dx = p.x - sm.nx * 16 * p.z;
        p.dy = p.y - sm.ny * 12 * p.z;
      }
      for (const b of bokeh) {
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r; else if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r; else if (b.y > h + b.r) b.y = -b.r;
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += 6; r.a -= 0.013;
        if (r.a <= 0) ripples.splice(i, 1);
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (const b of bokeh) {
        const bx = b.x - sm.nx * 34 * b.z, by = b.y - sm.ny * 26 * b.z;
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
        g.addColorStop(0, `rgba(${b.tint},${b.a})`);
        g.addColorStop(1, `rgba(${b.tint},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, b.r, 0, Math.PI * 2); ctx.fill();
      }

      if (ptr.active) {
        const g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 130);
        g.addColorStop(0, `rgba(${FUCHSIA},0.16)`);
        g.addColorStop(1, `rgba(${FUCHSIA},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(ptr.x - 130, ptr.y - 130, 260, 260);
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.dx - b.dx, dy = a.dy - b.dy;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${CHARCOAL},${(1 - Math.sqrt(d2) / LINK) * 0.17})`;
            ctx.beginPath(); ctx.moveTo(a.dx, a.dy); ctx.lineTo(b.dx, b.dy); ctx.stroke();
          }
        }
        if (ptr.active) {
          const d = Math.hypot(a.dx - ptr.x, a.dy - ptr.y);
          if (d < 190) {
            ctx.strokeStyle = `rgba(${FUCHSIA},${(1 - d / 190) * 0.55})`;
            ctx.beginPath(); ctx.moveTo(a.dx, a.dy); ctx.lineTo(ptr.x, ptr.y); ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const near = ptr.active ? Math.max(0, 1 - Math.hypot(p.dx - ptr.x, p.dy - ptr.y) / 190) : 0;
        ctx.beginPath();
        ctx.arc(p.dx, p.dy, p.r + near * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = near > 0.02 ? `rgba(${FUCHSIA},${0.45 + near * 0.5})` : `rgba(${CHARCOAL},${0.28 + p.z * 0.25})`;
        ctx.fill();
      }

      for (const r of ripples) {
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(${FUCHSIA},${r.a * 0.6})`;
        ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = `rgba(${FUCHSIA},${r.a * 0.28})`;
        ctx.beginPath(); ctx.arc(r.x, r.y, r.r * 0.62, 0, Math.PI * 2); ctx.stroke();
      }
    }

    function timecode(ms) {
      const f = Math.floor(ms / 1000 * 24);
      if (f === lastFrameNo) return;
      lastFrameNo = f;
      const pad = n => String(n).padStart(2, '0');
      const sec = Math.floor(f / 24);
      tcEl.textContent = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}:${pad(f % 24)}`;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      sm.nx += (ptr.nx - sm.nx) * 0.07;
      sm.ny += (ptr.ny - sm.ny) * 0.07;
      hero.style.setProperty('--nx', sm.nx.toFixed(3));
      hero.style.setProperty('--ny', sm.ny.toFixed(3));
      step();
      draw();
      if (vf && finePointer) {
        vfx += (ptr.x - vfx) * 0.2;
        vfy += (ptr.y - vfy) * 0.2;
        vf.style.transform = `translate3d(${vfx.toFixed(1)}px, ${vfy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        if (ptr.active) timecode(now);
      }
    }

    function start() { if (!raf && !reduceMotion) raf = requestAnimationFrame(frame); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }

    function setPointer(e) {
      const rect = hero.getBoundingClientRect();
      ptr.x = e.clientX - rect.left;
      ptr.y = e.clientY - rect.top;
      ptr.nx = (ptr.x / w - 0.5) * 2;
      ptr.ny = (ptr.y / h - 0.5) * 2;
      ptr.active = true;
      if (vf) vf.classList.add('on');
    }

    function release() {
      ptr.active = false;
      ptr.nx = 0; ptr.ny = 0;
      if (vf) vf.classList.remove('on');
    }

    function burst(x, y) {
      ripples.push({ x, y, r: 0, a: 1 });
      for (const p of particles) {
        const dx = p.x - x, dy = p.y - y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 300) {
          const f = (1 - d / 300) * 7;
          p.vx += dx / d * f;
          p.vy += dy / d * f;
        }
      }
      if (vf) {
        vf.classList.remove('shot');
        void vf.offsetWidth;
        vf.classList.add('shot');
      }
    }

    build();
    if (reduceMotion) {
      draw();
    } else {
      hero.addEventListener('pointermove', e => {
        setPointer(e);
        if (vf && vfx === 0 && vfy === 0) { vfx = ptr.x; vfy = ptr.y; }
      });
      hero.addEventListener('pointerleave', release);
      hero.addEventListener('pointerdown', e => {
        setPointer(e);
        burst(ptr.x, ptr.y);
      });
      hero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') release(); });
      hero.addEventListener('pointercancel', release);
      start();
    }

    new ResizeObserver(() => { build(); if (reduceMotion) draw(); }).observe(hero);
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      if (inView && !document.hidden) start(); else stop();
    }).observe(hero);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else if (inView) start();
    });
  }

});


/* align person photo with the top of the portfolio cards */
(function(){
  function sync(){
    document.querySelectorAll('.person').forEach(function(p){
      var w=p.querySelector('.person-work'), g=w&&w.querySelector('.portfolio-grid, .music-grid');
      if(!g) return;
      if(window.innerWidth<=960){ p.style.removeProperty('--person-head-h'); return; }
      p.style.setProperty('--person-head-h', (g.getBoundingClientRect().top - w.getBoundingClientRect().top) + 'px');
    });
  }
  window.addEventListener('load', sync); window.addEventListener('resize', sync);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(sync);
  sync();
})();
