{
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const G = window.gsap, ST = window.ScrollTrigger;

  /* ---------- content ---------- */
  const projects = [
    { no: '01', name: 'SiteGuard AI', tag: 'AI evaluation', c: ['#2f8cff', '#0b2a55'],
      text: 'A benchmark lab that tests how well multimodal AI models understand industrial scenes, with synthetic scene generation, side-by-side model evaluation, a human baseline and real-world validation.',
      stack: ['Multimodal models', 'Synthetic data', 'Evaluation'],
      links: [['Live site', 'https://track2temp.vercel.app'], ['Code', 'https://github.com/rayyanshk03/site-guard-ai']] },
    { no: '02', name: 'Recall', tag: 'Agent with memory · HackwithHyderabad 4.0', c: ['#30d158', '#0b3b1f'],
      text: 'A payment follow-up agent that remembers every promise a customer makes and suggests who to follow up with next, and when. Built with my team for HackwithHyderabad 4.0.',
      stack: ['Hindsight memory', 'Groq', 'LLM agents'],
      links: [['Code', 'https://github.com/rayyanshk03/recall-payment-agent']] },
    { no: '03', name: 'FlowForge', tag: 'Supply chain · Hackathon', c: ['#ff9f0a', '#4a2a00'],
      text: 'An AI platform for supply chain disruptions: CP-SAT optimisation plans the response, Monte Carlo simulation measures the risk, and an LLM proposes decisions that a human approves.',
      stack: ['CP-SAT', 'Monte Carlo', 'Human in the loop'], links: [] },
    { no: '04', name: 'Vyora', tag: 'AI back office for MSMEs', c: ['#bf5af2', '#2d0b45'],
      text: 'An AI-powered back office for Indian small businesses, designed to run on free tiers with zero infrastructure cost during development.',
      stack: ['FastAPI', 'Postgres', 'React', 'Claude tool calling'], links: [] },
    { no: '05', name: 'WORKVERSE', tag: 'Hiring simulation · Hackathon', c: ['#ff375f', '#4a0b18'],
      text: 'A workplace simulation that evaluates candidates with an AI observer and real-time performance scoring.',
      stack: ['AI observer', 'Real-time scoring'], links: [] },
    { no: '06', name: 'File Recall Agent', tag: 'Agentic retrieval · Capstone', c: ['#64d2ff', '#06303f'],
      text: 'Understands natural-language file queries and routes each one through metadata, keyword, semantic or hybrid search with reranking, depending on how complex it is.',
      stack: ['Hybrid search', 'Reranking', 'Query routing'], links: [] },
    { no: '07', name: 'UAV Navigation', tag: 'College drone team', c: ['#ffd60a', '#3d3300'],
      text: 'I lead the navigation subsystem for our college UAV project.',
      stack: ['ROS 2 Jazzy', 'Ubuntu'], links: [] },
    { no: '08', name: 'LLMs for SME Risk', tag: 'Research reproduction', c: ['#ac8e68', '#2e2416'],
      text: 'Reproducing, then improving, Huang et al. (2025) on predicting small-business default risk with large language models.',
      stack: ['LLMs in finance', 'Credit risk'], links: [] }
  ];
  const focus = ['AI agents', 'LLM systems', 'RAG', 'GenAI pipelines', 'Autonomous agents', 'Web3', 'Hardware and RTL', 'Full stack'];
  const stats = [
    [8, 'projects built or in progress'],
    [3, 'hackathon builds with Team ORION'],
    [7, 'focus areas, from agents to RTL'],
    [1, 'drone team, leading navigation']
  ];
  const setup = [
    ['AI and agents', ['Claude API tool calling', 'Groq', 'Hindsight memory', 'RAG', 'Hybrid search', 'Reranking', 'Multimodal evaluation']],
    ['Backend', ['Python', 'FastAPI', 'Postgres', 'CP-SAT', 'Monte Carlo simulation']],
    ['Frontend', ['React', 'Vite', 'Tailwind', 'Framer Motion', 'GSAP', 'React Three Fiber']],
    ['Robotics and hardware', ['ROS 2', 'FPGA and RTL']]
  ];

  /* ---------- render ---------- */
  const chips = a => '<div class="chips">' + a.map(t => `<span class="chip">${esc(t)}</span>`).join('') + '</div>';
  const livery = (p, i) => {
    // an original livery: diagonal colour bands plus a telemetry trace
    let pts = '', y = 110;
    for (let x = 0; x <= 440; x += 20) { y = 60 + 50 * Math.sin((x + i * 37) / 46) + 18 * Math.sin((x + i * 11) / 13); pts += `${x},${y.toFixed(1)} `; }
    return `<svg viewBox="0 0 440 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="440" height="170" fill="${p.c[1]}"/>
      <polygon points="150,0 300,0 190,170 40,170" fill="${p.c[0]}"/>
      <polygon points="320,0 350,0 240,170 210,170" fill="${p.c[0]}" opacity=".55"/>
      <polyline points="${pts}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2" class="trace"/>
    </svg>`;
  };
  $('#rail').innerHTML = projects.map((p, i) => `
    <article class="pcard"><span class="glare"></span>
      <div class="livery">${livery(p, i)}<span class="no">${esc(p.no)}</span><span class="sweep"></span></div>
      <div class="pbody">
        <span class="tag">${esc(p.tag)}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.text)}</p>
        ${chips(p.stack)}
        ${p.links.length ? '<div class="plinks">' + p.links.map(([t, u]) => `<a href="${esc(u)}">${esc(t)} ↗</a>`).join('') + '</div>' : ''}
      </div>
    </article>`).join('');

  const beltHTML = (arr) => { const one = arr.map((f, i) => `<span>${i % 2 ? esc(f) : `<b>${esc(f)}</b>`}</span>`).join(''); return one + one; };
  $('#belt1').innerHTML = beltHTML(focus);
  $('#belt2').innerHTML = beltHTML([...focus].reverse());

  $('#stats').innerHTML = stats.map(([n, t]) => `<div class="stat"><b data-n="${n}">${n}</b><span>${esc(t)}</span></div>`).join('');
  $('#setup').innerHTML = setup.map(([h, a]) => `<div class="srow"><h3>${esc(h)}</h3>${chips(a)}</div>`).join('');

  /* ---------- rev lights progress ---------- */
  const revs = $('#revs');
  revs.innerHTML = Array.from({ length: 15 }, () => '<i></i>').join('');
  const leds = [...revs.children];
  const nav = $('#nav');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const lit = Math.round((max > 0 ? y / max : 0) * 15);
    leds.forEach((l, i) => { l.className = i < lit ? (i < 5 ? 'g' : i < 10 ? 'r' : 'b') : ''; });
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 400 && menu.hidden);
    lastY = y;
  };

  /* ---------- menu ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  const setMenu = open => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
    if (open && G && !reduce) G.from('#menu a', { y: 60, opacity: 0, duration: .5, stagger: .06, ease: 'power3.out' });
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  /* ---------- circuit, car and telemetry ---------- */
  const path = $('#tpath'), draw = $('#draw'), car = $('#car'), glow = $('#carGlow');
  const L = path.getTotalLength();
  const sectors = [[0, 'Agents'], [.36, 'Retrieval'], [.68, 'LLM systems']];
  $('#sectors').innerHTML = sectors.map(([f, name], i) => {
    const p = path.getPointAtLength(f * L + 30), q = path.getPointAtLength(f * L + 31);
    const ang = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2;
    const ox = Math.cos(ang) * 34, oy = Math.sin(ang) * 34;
    const anchor = ox > 8 ? 'start' : ox < -8 ? 'end' : 'middle';
    return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="#0a0a0c" stroke="#ffd60a" stroke-width="2.5"/>
      <text x="${(p.x + ox).toFixed(1)}" y="${(p.y + oy + 5).toFixed(1)}" text-anchor="${anchor}">S${i + 1} ${esc(name)}</text>`;
  }).join('');
  draw.style.strokeDasharray = L;
  draw.style.strokeDashoffset = reduce ? 0 : L;

  const hud = { lap: $('#lap'), t: $('#ltime'), sec: $('#sec'), spd: $('#spd') };
  const fmt = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${String(Math.floor(ms % 1000)).padStart(3, '0')}`;
  // speed from curvature: slow into corners, fast on straights
  const N = 400, speedAt = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = path.getPointAtLength(i / N * L), b = path.getPointAtLength(((i + 3) % N) / N * L), c = path.getPointAtLength(((i + 6) % N) / N * L);
    const t1 = Math.atan2(b.y - a.y, b.x - a.x), t2 = Math.atan2(c.y - b.y, c.x - b.x);
    let d = Math.abs(t2 - t1); if (d > Math.PI) d = 2 * Math.PI - d;
    speedAt[i] = 1 - Math.min(d * 2.2, .72);
  }
  const smooth = new Float32Array(N);
  for (let i = 0; i < N; i++) { let s = 0; for (let k = -12; k <= 12; k++) s += speedAt[(i + k + N) % N]; smooth[i] = s / 25; }
  let dist = 0, lap = 1, lapStart = performance.now(), prev = performance.now(), running = false;
  const place = d => { const p = path.getPointAtLength(d); car.setAttribute('cx', p.x); car.setAttribute('cy', p.y); glow.setAttribute('cx', p.x); glow.setAttribute('cy', p.y); };
  place(0);
  const tick = now => {
    const dt = Math.min(now - prev, 50); prev = now;
    const f = smooth[Math.floor(dist / L * N) % N];
    dist += dt * .2 * f;
    if (dist >= L) { dist -= L; lap++; lapStart = now; hud.lap.textContent = lap; }
    place(dist);
    hud.t.textContent = fmt(now - lapStart);
    const frac = dist / L;
    hud.sec.textContent = frac < .36 ? 'Agents' : frac < .68 ? 'Retrieval' : 'LLM systems';
    hud.spd.textContent = Math.round(80 + f * 245);
    requestAnimationFrame(tick);
  };
  const startCar = () => { if (running || reduce) return; running = true; lapStart = prev = performance.now(); requestAnimationFrame(tick); };
  if (reduce) { hud.spd.textContent = '0'; }

  /* ---------- footer car follows the pointer ---------- */
  const fpath = $('#finish path'), fcar = $('#fcar'), FL = fpath.getTotalLength();
  const pointAtX = x => { let lo = 0, hi = FL; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (fpath.getPointAtLength(m).x < x) lo = m; else hi = m; } return fpath.getPointAtLength(lo); };
  $('footer').addEventListener('pointermove', e => {
    const r = $('#finish').getBoundingClientRect();
    const p = pointAtX((e.clientX - r.left) / r.width * 1000);
    fcar.setAttribute('cx', p.x); fcar.setAttribute('cy', p.y);
  });

  /* ---------- cursor and magnetic buttons ---------- */
  if (fine && !reduce) {
    const cur = $('#cursor'), dot = cur.querySelector('.dot'), ring = cur.querySelector('.ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx - 4}px,${my - 4}px)`; });
    dot.style.left = dot.style.top = ring.style.left = ring.style.top = '0';
    dot.style.transform = ring.style.transform = 'none';
    const follow = () => { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx - ring.offsetWidth / 2}px,${ry - ring.offsetHeight / 2}px)`; requestAnimationFrame(follow); };
    follow();
    document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.pcard')));
    $$('.mag').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  // section links: a diagonal blue wipe covers the jump, like a page transition
  const wipe = $('#wipe');
  let wiping = false;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = a.getAttribute('href') === '#top' ? 0 : $(a.getAttribute('href')); if (t === null) return;
    e.preventDefault();
    const jump = () => { if (lenis) lenis.scrollTo(t, { immediate: true, force: true }); else if (t === 0) scrollTo(0, 0); else t.scrollIntoView(); };
    if (!G || reduce) { jump(); return; }
    if (wiping) return; wiping = true;
    G.timeline({ onComplete: () => { wiping = false; } })
      .fromTo(wipe, { xPercent: -130 }, { xPercent: 0, duration: .55, ease: 'expo.in' })
      .add(jump)
      .to(wipe, { xPercent: 130, duration: .65, ease: 'expo.out' }, '+=.08');
  });
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ---------- warp streaks behind the hero ---------- */
  const cv = $('#warp'), cx = cv.getContext('2d');
  let W = 0, H = 0, streaks = [], boost = 0;
  const sizeWarp = () => {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    streaks = Array.from({ length: Math.round(W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H, l: 20 + Math.random() * 120, v: 2 + Math.random() * 6, a: .08 + Math.random() * .35, b: Math.random() < .18 }));
  };
  const warpRO = new ResizeObserver(sizeWarp); warpRO.observe(cv);
  let heroVisible = true;
  const heroIO = new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }); heroIO.observe($('.hero'));
  const warp = () => {
    if (heroVisible) {
      cx.clearRect(0, 0, W, H);
      const v = (lenis ? Math.abs(lenis.velocity) : 0);
      boost += (Math.min(v, 60) - boost) * .08;
      const carF = running ? (+hud.spd.textContent - 80) / 245 : .4;
      for (const s of streaks) {
        const sp = s.v * (1 + carF * 1.4 + boost * .25);
        s.x -= sp; if (s.x + s.l * (1 + boost * .05) < 0) { s.x = W + Math.random() * 200; s.y = Math.random() * H; }
        const len = s.l * (1 + boost * .05 + carF * .6);
        const g = cx.createLinearGradient(s.x, 0, s.x + len, 0);
        const col = s.b ? '47,140,255' : '255,255,255';
        g.addColorStop(0, `rgba(${col},${s.a})`); g.addColorStop(1, `rgba(${col},0)`);
        cx.strokeStyle = g; cx.lineWidth = s.b ? 2 : 1;
        cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x + len, s.y); cx.stroke();
      }
    }
    requestAnimationFrame(warp);
  };
  if (!reduce) requestAnimationFrame(warp);

  /* ---------- depth: hero tilt, ghost number parallax, card tilt ---------- */
  if (fine && !reduce && G) {
    const circ = $('.circuit'), ghost = $('.ghost');
    const rxTo = G.quickTo(circ, 'rotationX', { duration: .8, ease: 'power3' }), ryTo = G.quickTo(circ, 'rotationY', { duration: .8, ease: 'power3' });
    const gx = G.quickTo(ghost, 'x', { duration: 1.2, ease: 'power3' }), gy = G.quickTo(ghost, 'y', { duration: 1.2, ease: 'power3' });
    $('.hero').addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      ryTo(nx * 16); rxTo(-ny * 12); gx(-nx * 60); gy(-ny * 40);
    });
    $$('.pcard').forEach(c => {
      const rx = G.quickTo(c, 'rotationX', { duration: .5, ease: 'power3' }), ry = G.quickTo(c, 'rotationY', { duration: .5, ease: 'power3' });
      G.set(c, { transformPerspective: 900 });
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry((px - .5) * 12); rx(-(py - .5) * 10);
        c.style.setProperty('--gx', px * 100 + '%'); c.style.setProperty('--gy', py * 100 + '%');
      });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* ---------- telemetry-style text scramble on headings ---------- */
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/';
  const scramble = el => {
    const final = el.textContent, len = final.length; let f = 0;
    const step = () => {
      f++;
      el.textContent = final.split('').map((ch, i) => (ch === ' ' || i < f / 2) ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
      if (f / 2 < len) requestAnimationFrame(step); else el.textContent = final;
    };
    step();
  };

  /* ---------- scroll animations ---------- */
  const heroIn = () => {
    startCar();
    if (!G || reduce) { draw.style.strokeDashoffset = 0; return; }
    const tl = G.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.name .ln', { yPercent: 105, duration: 1.1, stagger: .1 })
      .from('.hero .label, .hero .lede, .hero .cta', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.8')
      .to(draw, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
      .from('.hud > div', { y: 16, opacity: 0, duration: .6, stagger: .06 }, .5);
  };

  if (G && ST && !reduce) {
    G.registerPlugin(ST);
    const mm = G.matchMedia();
    mm.add('(min-width: 861px)', () => {
      const rail = $('#rail');
      const dist = () => Math.max(0, rail.scrollWidth - innerWidth + 40);
      G.to(rail, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '#on-track', start: 'top top', end: () => '+=' + dist(), pin: '.pin', scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 }
      });
    });
    $$('.trace').forEach(t => {
      const l = t.getTotalLength(); t.style.strokeDasharray = l; t.style.strokeDashoffset = l;
      G.to(t, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '#on-track', start: 'top 80%', once: true } });
    });
    $$('h2').forEach(h => {
      const simple = !h.querySelector('br');
      G.from(h, { y: 80, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true, onEnter: () => { if (simple) scramble(h); } } });
    });
    G.fromTo('.stats', { clipPath: 'polygon(0 50%,100% 50%,100% 50%,0 50%)' }, { clipPath: 'polygon(0 8%,100% 0,100% 92%,0 100%)', ease: 'none', scrollTrigger: { trigger: '.stats', start: 'top 95%', end: 'top 45%', scrub: true } });
    G.from('.ticker .row', { xPercent: (i) => i ? 20 : -20, ease: 'none', scrollTrigger: { trigger: '.ticker', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('.tile, .srow, .contact a, .sub, .head p').forEach(el => G.from(el, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    $$('.stat b').forEach(b => {
      const n = +b.dataset.n, o = { v: 0 };
      G.to(o, { v: n, duration: 1.4, ease: 'power2.out', onUpdate: () => { b.textContent = Math.round(o.v); }, scrollTrigger: { trigger: b, start: 'top 85%', once: true } });
    });
    G.to('.speed', { backgroundPositionX: 400, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.circuit', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  } else {
    $$('.trace').forEach(t => { t.style.strokeDasharray = 'none'; });
  }

  /* ---------- start lights intro ---------- */
  const lights = $('#lights');
  let seen = false;
  try { seen = sessionStorage.getItem('rs-lights') === '1'; sessionStorage.setItem('rs-lights', '1'); } catch (e) { }
  const finish = () => {
    if (lights.hidden) return;
    const done = () => { lights.hidden = true; heroIn(); };
    if (G && !reduce) G.to(lights, { yPercent: -100, duration: .7, ease: 'expo.inOut', onComplete: done });
    else done();
  };
  if (seen || reduce) { lights.hidden = true; heroIn(); }
  else {
    const pods = $$('.pod');
    pods.forEach((p, i) => setTimeout(() => p.classList.add('on'), 350 + i * 420));
    setTimeout(() => {
      pods.forEach(p => p.classList.remove('on'));
      const lo = $('.lo'); lo.style.transition = 'opacity .2s'; lo.style.opacity = 1;
      setTimeout(finish, 650);
    }, 350 + 5 * 420 + 500);
    $('#skip').addEventListener('click', finish);
  }
}
