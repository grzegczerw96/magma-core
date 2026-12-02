/* Magma Core: the page is a borehole; the rail counts depth 0 → 5 100 m */
Site.ready(({ gsap, ScrollTrigger, ease, $$, data, reduce }) => {
  /* rail: whole-page progress as metres */
  const rail = document.querySelector('.ui-layer .rail');
  const fill = rail.querySelector('.rail__fill');
  const dot = rail.querySelector('.rail__dot');
  const read = rail.querySelector('.rail__read .d');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => { const p = s.progress; fill.style.height = p * 100 + '%'; dot.style.top = p * 100 + '%'; read.textContent = Site.fmt(Math.round((p * 5100) / 10) * 10); },
  });

  /* bar: active section label */
  const labels = $$('.ui-layer .bar__mid .mono');
  $$('main .vp[data-sec]').forEach((vp) => ScrollTrigger.create({
    trigger: vp, start: 'top 50%', end: 'bottom 50%',
    onToggle: (s) => s.isActive && labels.forEach((l) => { const on = l.textContent.toLowerCase() === vp.dataset.sec; l.classList.toggle('mg', on); l.classList.toggle('ash', !on); }),
  }));
  Site.linkNav('.ui-layer .bar__mid .mono, .menu__links li');

  /* reveals */
  Site.lines('main .d-xl, main .d-l:not(.hero__l .d-l)');
  Site.count('.stats2 .d, .impact__nums .d');
  Site.parallax('.about__img img, .careers__l .img img');
  Site.fadeUp('.acc, .stats2, .roles2, .impact__nums', { children: true, y: 30 });
  if (!reduce) gsap.to('.hero .slot img', { scale: 1.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* hovers */
  Site.flipHover('.btn');
  Site.hover('.pcard');
  Site.hover('.roles2 > div:not(.last)');
  Site.hover('.menu__links li');

  /* accordion */
  const rows = $$('.acc__row');
  const open = (row) => {
    if (row.classList.contains('is-open')) return;
    rows.forEach((r) => { r.classList.toggle('is-open', r === row); r.setAttribute('aria-expanded', r === row); });
    if (!reduce) gsap.from(row.querySelectorAll('.acc__more, .acc__media'), { opacity: 0, y: 16, duration: 0.6, ease, stagger: 0.06 });
    ScrollTrigger.refresh();
  };
  rows.forEach((r) => { r.addEventListener('click', () => open(r)); r.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open(r))); });

  /* depth: pinned for 4 screens, the well is drawn down the cross-section */
  const sec = document.querySelector('.depth');
  if (sec) {
    const L = data.layers;
    const bounds = [0, 300, 900, 2200, 3500, 5100];
    const temps = [10, 45, 110, 240, 300, 400];
    const pts = [[50, 0], [50, 440], [63, 740], [70, 1000]];
    const line = sec.querySelectorAll('.well polyline')[1];
    const bands = $$('.band', sec);
    const num = sec.querySelector('.depth__num .d-xxl');
    const meta = sec.querySelector('.depth__meta');
    const label = meta.querySelector('.mono.mg');
    const desc = meta.querySelector('p.body');
    const temp = meta.querySelector('p.d');
    const xdot = sec.querySelector('.xsec__dot');
    const tag = sec.querySelector('.xsec__tag');
    let active = -1;
    const update = (p) => {
      const m = p * 5100;
      const y = p * 1000;
      const part = [];
      for (let i = 0; i < pts.length; i++) {
        if (pts[i][1] <= y) part.push(pts[i]);
        else { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; part.push([x0 + ((x1 - x0) * (y - y0)) / (y1 - y0), y]); break; }
      }
      if (part.length === 1) part.push([50, Math.max(y, 0.01)]);
      line.setAttribute('points', part.map((q) => q.join(',')).join(' '));
      const [dx, dy] = part[part.length - 1];
      const shown = Math.round(m / 10) * 10;
      xdot.style.left = tag.style.left = dx + '%';
      xdot.style.top = Math.min(dy / 10, 98) + '%';
      tag.style.top = dy / 10 + '%';
      tag.style.transform = dy > 900 ? 'translate(calc(-100% - 1.2em), -160%)' : 'translate(1.2em, -50%)';
      num.textContent = shown;
      const t = m > 5050 ? '400+' : Math.round(Site.interp(m, bounds, temps));
      temp.textContent = t + ' °C';
      tag.textContent = `${Site.fmt(shown)} m · ${t} °C`;
      let i = 4;
      for (let k = 0; k < 5; k++) if (m < bounds[k + 1]) { i = k; break; }
      if (i !== active) {
        active = i;
        bands.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.querySelector('.mono').classList.toggle('ash', k !== i); });
        label.textContent = `0${i + 1} / 05 · ${L[i].t}`;
        desc.textContent = L[i].d;
      }
    };
    Site.pin(sec, 4, update);
    update(0);
  }

  /* projects: horizontal pin */
  const proj = document.querySelector('.projects');
  if (proj) {
    const track = proj.querySelector('.htrack__in');
    const box = proj.querySelector('.htrack');
    const bar = proj.querySelector('.proj__prog .track i');
    const no = proj.querySelector('.proj__prog .mono');
    const dist = () => Math.max(0, track.scrollWidth - box.clientWidth);
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none', paused: true });
    ScrollTrigger.create({
      trigger: proj.closest('.vp'), pin: true, start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true,
      onUpdate: (s) => { tween.progress(s.progress); bar.style.width = 8 + s.progress * 92 + '%'; no.textContent = '0' + Math.min(6, 1 + Math.floor(s.progress * 6)); },
    });
  }

  /* marquee: endless loop, speed follows scroll velocity */
  const mq = document.querySelector('.marquee');
  if (mq && !reduce) {
    const items = [...mq.children];
    // items: phrase — phrase — phrase; shifting by (item 4 − item 0) lands on an identical frame, so the loop is seamless
    const tl = gsap.to(mq, { x: () => -(items[4].offsetLeft - items[0].offsetLeft), duration: 16, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: '.impact', start: 'top bottom', end: 'bottom top', onUpdate: (s) => gsap.to(tl, { timeScale: 1 + Math.min(4, Math.abs(s.getVelocity()) / 400), duration: 0.3, overwrite: true, onComplete: () => gsap.to(tl, { timeScale: 1, duration: 1 }) }) });
  }

  /* menu: panel drops from the top */
  Site.menu({
    openers: '.ui-layer .bar__menu',
    closers: '.bar__menu',
    build: (layer) => gsap.timeline()
      .to(layer.querySelector('.menu'), { yPercent: 100, duration: 0.7, ease })
      .from($$('.menu__links li', layer), { xPercent: -8, opacity: 0, duration: 0.5, stagger: 0.05, ease }, '-=0.35'),
  });

  /* loader → hero */
  Site.loader(() => {
    if (reduce) return;
    gsap.from('.hero .slot', { clipPath: 'inset(100% 0 0 0 round 11em 11em 0 0)', duration: 1.4, ease });
    gsap.from('.hero__word span', { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.06, ease, delay: 0.2 });
    Site.lines('.hero__l .d-l', { trigger: false, delay: 0.3 });
    gsap.from('.hero__r, .hero__l .lbl', { opacity: 0, y: 20, duration: 0.9, ease, delay: 0.5 });
  });
});
