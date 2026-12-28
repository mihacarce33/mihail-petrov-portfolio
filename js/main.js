{
  const $ = (s) => document.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const spans = (list) => list.map((x) => `<span>${x}</span>`).join('');

  // ---- Lists from content.js ----
  $('#tape1').innerHTML = $('#tape2').innerHTML = spans([...TAPE, ...TAPE, ...TAPE, ...TAPE]);
  $('#jobs').innerHTML = JOBS.map((j) => `<article class="job"><div class="job-head"><h3>${j.company}</h3><span class="badge">${j.role}</span><span class="when">${j.when}</span></div><p class="place">${j.place}</p><ul>${j.points.map((p) => `<li>${p}</li>`).join('')}</ul><div class="tags">${spans(j.tech)}</div></article>`).join('');
  $('#skill-list').innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div class="skill"><h3>${k}</h3><div class="row">${spans(v)}</div></div>`).join('');
  $('#degrees').innerHTML = DEGREES.map((d) => `<article class="degree"><div><p class="eyebrow">${d.title}</p><h3>Faculty of Computer Science and Engineering (FINKI), UKIM</h3><p>Skopje, North Macedonia · ${d.when}</p></div><span class="state${d.state === 'Graduated' ? ' done' : ''}">${d.state}</span></article>`).join('');
  $('#courses').innerHTML = COURSES.map(([a, b]) => `<article><h4>${a}</h4><p>${b}</p></article>`).join('');

  const GO = '<span class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 6H5.250A2.250 2.250 0 0 0 3 8.250v10.500A2.250 2.250 0 0 0 5.250 21h10.500A2.250 2.250 0 0 0 18 18.750V10.500M7.500 16.500 21 3m0 0h-5.250M21 3v5.250"/></svg></span>';
  $('#list').innerHTML = PROJECTS.map((p) => {
    const tag = p.url ? 'a' : 'div';
    return `<li><${tag} class="project" data-cursor data-kind="${p.kind}"${p.url ? ` href="${p.url}" target="_blank" rel="noopener noreferrer"` : ''}><span class="num"></span><div class="about-project"><h3>${p.name}</h3><p>${p.about}</p><small>${p.tech}</small></div><span class="kind">${p.kind}</span>${p.url ? GO : '<span class="go"></span>'}</${tag}></li>`;
  }).join('');

  // ---- Smooth wheel scrolling ----
  if (!calm && window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)), smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  // ---- Springs: used by the cursor, the project card and the magnetic buttons ----
  const spring = (stiffness, damping, mass, draw) => {
    const s = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 };
    let last = 0, running = false;
    const step = (now) => {
      let dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 0.001);
        s.vx += ((stiffness * (s.tx - s.x) - damping * s.vx) / mass) * h; s.x += s.vx * h;
        s.vy += ((stiffness * (s.ty - s.y) - damping * s.vy) / mass) * h; s.y += s.vy * h;
        dt -= h;
      }
      const still = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) < 0.05 && Math.abs(s.vx) + Math.abs(s.vy) < 0.5;
      if (still) { s.x = s.tx; s.y = s.ty; s.vx = s.vy = 0; running = false; } else requestAnimationFrame(step);
      draw(s.x, s.y);
    };
    return {
      to(x, y) { s.tx = x; s.ty = y; if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); } },
      jump(x, y) { Object.assign(s, { x, y, tx: x, ty: y, vx: 0, vy: 0 }); draw(x, y); },
    };
  };
  const place = (el) => (x, y) => { el.style.transform = `translate(${x}px,${y}px)`; };

  if (!touch && !calm) {
    // Cursor
    const dot = spring(900, 50, 0.1, place($('#dot')));
    const ring = spring(180, 22, 0.5, place($('#ring')));
    let seen = false;
    addEventListener('mousemove', (e) => {
      if (!seen) { seen = true; document.body.classList.add('custom-cursor'); dot.jump(e.clientX, e.clientY); ring.jump(e.clientX, e.clientY); }
      dot.to(e.clientX, e.clientY); ring.to(e.clientX, e.clientY);
    }, { passive: true });
    document.addEventListener('mouseover', (e) => document.body.classList.toggle('over', !!e.target.closest('a, button, [data-cursor]')), { passive: true });
    root.addEventListener('mouseleave', () => { seen = false; document.body.classList.remove('custom-cursor'); });

    // Buttons lean towards the mouse
    $$('.hero .btn, .contact .btn').forEach((btn) => {
      const box = document.createElement('div');
      box.className = 'magnet';
      btn.replaceWith(box);
      box.append(btn);
      const pull = spring(200, 18, 0.5, place(box));
      box.addEventListener('mousemove', (e) => { const r = box.getBoundingClientRect(); pull.to((e.clientX - r.left - r.width / 2) * 0.4, (e.clientY - r.top - r.height / 2) * 0.4); });
      box.addEventListener('mouseleave', () => pull.to(0, 0));
    });

    // Card that follows the mouse over the project list
    const peek = $('#peek');
    const follow = spring(280, 28, 1, place(peek));
    follow.jump(-400, -400);
    $$('.project').forEach((row, i) => {
      const p = PROJECTS[i];
      row.addEventListener('mouseenter', () => {
        peek.dataset.kind = p.kind;
        peek.firstElementChild.innerHTML = `<header>${p.kind}</header><section><b>${p.name}</b><p>${p.about}</p>${spans(p.tech.split(', ').slice(0, 4))}</section>`;
        peek.classList.add('on');
      });
      row.addEventListener('mousemove', (e) => follow.to(e.clientX + 28, e.clientY - 100));
      row.addEventListener('mouseleave', () => peek.classList.remove('on'));
    });
  }

  // ---- Project filter: several categories can be on at once ----
  const picked = new Set();
  const items = $$('#list li');
  $('#count').insertAdjacentHTML('beforebegin', ['All', ...new Set(PROJECTS.map((p) => p.kind))].map((k) => `<button>${k}</button>`).join(''));
  const EASE = 'cubic-bezier(.25,.1,.35,1)';
  const show = (animate) => {
    const before = items.map((li) => (li.hidden ? null : li.offsetTop));
    let n = 0;
    items.forEach((li, i) => {
      li.hidden = picked.size > 0 && !picked.has(PROJECTS[i].kind);
      if (!li.hidden) $$('.num', li)[0].textContent = String(++n).padStart(2, '0');
    });
    $$('#filter button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === 'All' ? picked.size === 0 : picked.has(b.textContent)));
    $('#count').textContent = `${n} / ${PROJECTS.length}`;
    if (!animate || calm) return;
    items.forEach((li, i) => {
      if (li.hidden) return;
      const from = before[i] === null ? { opacity: 0, transform: 'translateY(24px)' } : { transform: `translateY(${before[i] - li.offsetTop}px)` };
      li.animate([from, { opacity: 1, transform: 'none' }], { duration: 450, easing: EASE });
    });
  };
  show(false);
  $('#filter').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const k = b.textContent;
    if (k === 'All') picked.clear(); else if (!picked.delete(k)) picked.add(k);
    show(true);
  });

  // ---- Parts slide in the first time they scroll into view ----
  if (!calm) {
    const reveal = (els, { x = 0, y = 0, time, gap = 0, delay = 0, margin = 0, ease = EASE }) => {
      const seen = new IntersectionObserver((list) => list.forEach((o) => {
        if (!o.isIntersecting) return;
        seen.unobserve(o.target);
        o.target.classList.remove('wait');
        o.target.animate([{ opacity: 0, transform: `translate(${x}px,${y}px)` }, { opacity: 1, transform: 'none' }], { duration: time, delay: delay + gap * els.indexOf(o.target), easing: ease, fill: 'backwards' });
      }), { rootMargin: `-${margin}px` });
      els.forEach((el) => { el.classList.add('wait'); seen.observe(el); });
    };
    reveal($$('.head'), { y: 24, time: 600, margin: 80, ease: 'ease-out' });
    reveal($$('.prose p'), { y: 20, time: 600, gap: 100, margin: 60 });
    reveal($$('.about dl'), { x: 20, time: 600, delay: 200 });
    reveal($$('.job'), { y: 24, time: 550, gap: 70, margin: 60 });
    reveal([$('#filter')], { y: 12, time: 500 });
    reveal($$('.project'), { y: 24, time: 550, gap: 40, margin: 40 });
    reveal($$('.skill'), { y: 16, time: 500, gap: 60, margin: 40 });
    reveal($$('.degree'), { y: 20, time: 550 });
    reveal($$('.wide'), { time: 500 });
    reveal($$('.courses article'), { y: 16, time: 450, gap: 40, margin: 40 });
    reveal($$('.langs'), { y: 16, time: 500 });
    reveal([$('.contact-top').children[0]], { y: 20, time: 600 });
    reveal([$('.contact-top').children[1]], { y: 20, time: 600, delay: 150 });
  }

  // ---- Theme: light first, the visitor's choice is remembered ----
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });

  // ---- Phone menu ----
  const nav = $('#nav');
  const menu = (open) => { nav.classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); track(); };
  $('#menu').addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });

  // ---- Progress bar and current section ----
  const links = $$('nav a');
  const sections = links.map((a) => $(a.getAttribute('href')));
  function track() {
    const max = root.scrollHeight - root.clientHeight;
    $('#progress').style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    $('#header').classList.toggle('solid', scrollY > 30 || nav.classList.contains('open'));
    let now = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= 120) now = i; });
    if (max > 0 && scrollY >= max - 2) now = sections.length - 1;
    links.forEach((a, i) => { a.classList.toggle('on', i === now); if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', track, { passive: true });
  addEventListener('resize', track);
  track();
}
