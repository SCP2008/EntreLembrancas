(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wall = $('wall'), lb = $('lb'), st = $('st'), au = $('au');

  // ordem aleatória a cada visita
  for (let i = ITEMS.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ITEMS[i], ITEMS[j]] = [ITEMS[j], ITEMS[i]]; }
  $('total').dataset.count = ITEMS.length;

  // título letra por letra
  document.querySelectorAll('[data-split]').forEach((el, k) => {
    el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="animation-delay:${(k * 0.45 + i * 0.07).toFixed(2)}s">${c}</span>`).join('');
  });

  // mural
  ITEMS.forEach((it, i) => {
    const c = document.createElement('div');
    c.className = 'card' + (it.t === 'v' ? ' v' : '');
    c.tabIndex = 0;
    c.style.setProperty('--r', (((i * 37) % 9) - 4) / 2 + 'deg');
    c.style.transitionDelay = (i % 3) * 120 + 'ms';
    c.innerHTML = it.t === 'v'
      ? `<video src="${it.s}#t=0.5" preload="metadata" muted playsinline></video>`
      : `<img src="${it.s}" alt="${it.c || 'Foto da turma'}" loading="lazy" width="${it.w}" height="${it.h}">`;
    c.insertAdjacentHTML('beforeend', `<p class="cap">${it.c || ''}</p>`);
    c.onclick = () => show(i);
    c.onkeydown = e => { if (e.key === 'Enter') show(i); };
    // inclinação 3D que segue o mouse
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg');
      c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 14 + 'deg');
    });
    c.addEventListener('mouseleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    wall.append(c);
  });

  // revelar ao rolar + contadores
  const countUp = el => {
    const to = +el.dataset.count; let n = 0; const step = Math.max(1, Math.ceil(to / 40));
    const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if (n >= to) clearInterval(t); }, 40);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .12 });
  document.querySelectorAll('.card,[data-reveal]').forEach(el => io.observe(el));

  // barra de progresso
  addEventListener('scroll', () => {
    const h = document.documentElement;
    $('progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });

  // brilho que segue o mouse
  addEventListener('pointermove', e => { $('glow').style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });

  // vaga-lumes
  const cv = $('fx'), cx = cv.getContext('2d'); let W, H, ps = [];
  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  resize(); addEventListener('resize', resize);
  const N = innerWidth < 600 ? 35 : 70;
  for (let i = 0; i < N; i++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6, v: Math.random() * .35 + .1, p: Math.random() * 6 });
  (function loop(t) {
    cx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.y -= p.v; p.x += Math.sin(t / 1800 + p.p) * .3;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      cx.globalAlpha = .35 + .5 * Math.abs(Math.sin(t / 900 + p.p));
      cx.fillStyle = '#ffd68a'; cx.shadowColor = '#ffd68a'; cx.shadowBlur = 10;
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
    });
    if (!reduce) requestAnimationFrame(loop);
  })(0);

  // visualizador
  let cur = 0, timer = null, auto = false;
  function show(i) {
    clearTimeout(timer); cur = (i + ITEMS.length) % ITEMS.length;
    const it = ITEMS[cur]; lb.classList.add('on'); document.body.classList.add('lock');
    st.innerHTML = it.t === 'v'
      ? `<video class="m" src="${it.s}" controls autoplay playsinline></video>`
      : `<img class="m" src="${it.s}" alt="${it.c || ''}">`;
    $('ct').textContent = (it.c || '') + '  ·  ' + (cur + 1) + ' de ' + ITEMS.length;
    if (auto) {
      const v = st.querySelector('video');
      if (v) v.onended = () => show(cur + 1); else timer = setTimeout(() => show(cur + 1), 4500);
    }
  }
  function close() {
    lb.classList.remove('on'); document.body.classList.remove('lock'); st.innerHTML = ''; clearTimeout(timer); auto = false;
    if (document.fullscreenElement) document.exitFullscreen();
  }
  $('cl').onclick = close;
  $('pv').onclick = () => { auto = false; show(cur - 1); };
  $('nx').onclick = () => { auto = false; show(cur + 1); };
  addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1);
  });

  // música
  const startMusic = () => au.play().catch(() => {});
  au.addEventListener('canplay', () => $('mus').hidden = false, { once: true });
  au.addEventListener('play', () => $('mus').classList.add('playing'));
  au.addEventListener('pause', () => $('mus').classList.remove('playing'));
  $('mus').onclick = () => au.paused ? au.play() : au.pause();

  $('play').onclick = () => { auto = true; if (lb.requestFullscreen) lb.requestFullscreen().catch(() => {}); show(0); startMusic(); };
  document.body.classList.add('lock');
  $('go').onclick = () => { $('intro').classList.add('off'); document.body.classList.remove('lock'); startMusic(); };
})();
