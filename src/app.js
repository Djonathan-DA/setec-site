(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const RM = root.classList.contains('rm');
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const WA = '556121054222';
  const hasGSAP = typeof gsap !== 'undefined';

  /* ---------- relógio e ciclo noite/dia ---------- */
  const hero = $('.hero'), pin = $('.hero__pin'), status = $('#status'), clock = $('#clock');
  const fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => { clock.textContent = 'Brasília ' + fmt.format(new Date()); };
  tick(); setInterval(tick, 1000);
  let isDay = false;
  const setDay = d => {
    isDay = d; pin.classList.toggle('is-day', d);
    status.textContent = d ? 'Usina em geração' : 'Central em operação';
  };
  if (!RM) setInterval(() => setDay(!isDay), 6000);

  /* ---------- campo animado: radar à noite, raios de sol de dia ---------- */
  const cv = $('#field'), ctx = cv.getContext('2d');
  let W = 0, H = 0, k = 0, ang = 0, running = true;
  const blips = Array.from({ length: 16 }, () => ({ a: Math.random() * Math.PI * 2, r: .18 + Math.random() * .75 }));
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const draw = () => {
    k += ((isDay ? 1 : 0) - k) * .025; ang += .011;
    ctx.clearRect(0, 0, W, H);
    const cx = W * (W > 1000 ? .74 : .78), cy = H * .56, R = Math.max(W, H) * .78, TAU = Math.PI * 2;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 8; i++) {
      ctx.strokeStyle = `rgba(235,235,220,${.045 + .01 * (1 - k)})`;
      ctx.beginPath(); ctx.arc(cx, cy, R * i / 8, 0, TAU); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(235,235,220,.04)';
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
    const night = 1 - k;
    if (night > .01) {
      for (let j = 0; j < 36; j++) {
        const a0 = ang - j * .022;
        ctx.fillStyle = `rgba(235,235,220,${.11 * night * (1 - j / 36)})`;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0 - .024, a0); ctx.closePath(); ctx.fill();
      }
      blips.forEach(b => {
        const d = ((ang - b.a) % TAU + TAU) % TAU;
        if (d < 1.6) {
          const al = (1 - d / 1.6) * night;
          const x = cx + Math.cos(b.a) * b.r * R * .62, y = cy + Math.sin(b.a) * b.r * R * .62;
          ctx.fillStyle = `rgba(255,74,61,${al})`; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill();
          ctx.strokeStyle = `rgba(255,74,61,${al * .4})`; ctx.beginPath(); ctx.arc(x, y, 3 + (1 - al) * 14, 0, TAU); ctx.stroke();
        }
      });
    }
    if (k > .01) {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * .5);
      g.addColorStop(0, `rgba(240,180,76,${.32 * k})`); g.addColorStop(1, 'rgba(240,180,76,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * .5, 0, TAU); ctx.fill();
      for (let i = 0; i < 48; i++) {
        const a = i / 48 * TAU + ang * .25;
        const len = R * (.55 + .35 * Math.sin(i * 1.7 + ang * 2));
        ctx.strokeStyle = `rgba(240,180,76,${.09 * k})`;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * .08, cy + Math.sin(a) * R * .08); ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); ctx.stroke();
      }
    }
    if (running && !RM) requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', size);
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) requestAnimationFrame(draw); }).observe(pin);
  requestAnimationFrame(draw);

  if (FINE && !RM) pin.addEventListener('pointermove', e => {
    const r = pin.getBoundingClientRect();
    pin.style.setProperty('--mx', (e.clientX - r.left) + 'px'); pin.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- formulário, acordeões, menu (funcionam sem animação) ---------- */
  const form = $('#form'), tel = $('#tel');
  tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  const mark = (el, bad) => el.classList.toggle('invalid', bad);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const interesse = $('input[name="interesse"]:checked', form), perfil = $('input[name="perfil"]:checked', form);
    const nome = $('#nome').value.trim(), fone = tel.value.replace(/\D/g, '');
    mark($('[data-group="interesse"]'), !interesse); mark($('[data-group="perfil"]'), !perfil);
    mark($('#nome').parentElement, nome.length < 2); mark(tel.parentElement, fone.length < 10);
    const bad = $('.invalid', form);
    if (bad) { bad.classList.remove('shake'); void bad.offsetWidth; bad.classList.add('shake'); ($('input', bad) || bad).focus(); return; }
    const conta = $('#conta').value, local = $('#local').value.trim();
    const msg = `Olá, Setec. Gostaria de agendar um diagnóstico privado.\n\nNome: ${nome}\nWhatsApp: ${tel.value}\nInteresse: ${interesse.value}\nPara: ${perfil.value}` + (conta ? `\nConta de luz: ${conta}` : '') + (local ? `\nLocal: ${local}` : '');
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
    form.hidden = true; const done = $('#done'); done.hidden = false; $('#done-wa').href = url; done.focus();
    if (hasGSAP && !RM) gsap.from(done, { y: 30, opacity: 0, duration: .8, ease: 'expo.out' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  form.addEventListener('input', e => e.target.closest('.invalid')?.classList.remove('invalid'));
  form.addEventListener('change', e => e.target.closest('.invalid')?.classList.remove('invalid'));
  $$('[data-interest]').forEach(a => a.addEventListener('click', () => { const r = $(`input[name="interesse"][value="${a.dataset.interest}"]`); if (r) r.checked = true; }));

  $$('.faq details').forEach(d => {
    const s = $('summary', d), body = s.nextElementSibling;
    s.addEventListener('click', e => {
      if (RM || !hasGSAP) return;
      e.preventDefault();
      if (d.open) gsap.to(body, { height: 0, opacity: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'all' }); ScrollTrigger.refresh(); } });
      else {
        $$('.faq details[open]').forEach(o => o !== d && $('summary', o).click());
        d.open = true; gsap.from(body, { height: 0, opacity: 0, duration: .6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
      }
    });
  });

  let lenis = null;
  const btn = $('.top__menu'), menu = $('#menu');
  const setMenu = open => {
    btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) { menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open'))); lenis?.stop(); root.style.overflow = 'hidden'; }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 800); lenis?.start(); root.style.overflow = ''; }
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (!menu.hidden) setMenu(false);
    if (lenis) lenis.scrollTo(t, { offset: -70, duration: 1.6, easing: x => 1 - Math.pow(1 - x, 4) });
    else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));

  /* barra fixa e header */
  const dock = $('#dock'), top = $('#top'), leadSec = $('#diagnostico');
  let leadVisible = false, lastY = 0;
  new IntersectionObserver(([e]) => { leadVisible = e.isIntersecting; }, { threshold: .05 }).observe(leadSec);
  const onScroll = () => {
    const y = scrollY;
    top.classList.toggle('is-scrolled', y > 40);
    top.classList.toggle('is-hidden', y > innerHeight * 1.5 && y > lastY + 2 && menu.hidden);
    if (y < lastY - 2) top.classList.remove('is-hidden');
    lastY = y;
    const on = y > innerHeight * 1.2 && !leadVisible;
    dock.classList.toggle('is-on', on); dock.setAttribute('aria-hidden', String(!on));
    $$('a', dock).forEach(a => a.tabIndex = on ? 0 : -1);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (!hasGSAP || RM) {
    $$('[data-count]').forEach(el => {});
    return;
  }

  /* ================= MOVIMENTO ================= */
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  lenis = new Lenis({ lerp: .09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop(); root.style.overflow = 'hidden';

  /* cursor e botões magnéticos */
  if (FINE) {
    const cur = $('.cursor');
    const cx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); });
    $$('a, button, summary, label, .who__item').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-hover'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-hover'));
    });
    $$('.magnetic').forEach(el => {
      const inner = el.querySelector('span');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: dx * .25, y: dy * .35, duration: .6, ease: 'power3' });
        if (inner) gsap.to(inner, { x: dx * .12, y: dy * .15, duration: .6, ease: 'power3' });
      });
      el.addEventListener('pointerleave', () => { gsap.to([el, inner], { x: 0, y: 0, duration: 1, ease: 'elastic.out(1,.4)' }); });
    });
  }

  /* split do hero */
  const heroSplit = new SplitText('.hero__title .w', { type: 'chars', charsClass: 'ch' });
  gsap.set('.row', { overflow: 'hidden', paddingBottom: '.1em', marginBottom: '-.1em', paddingTop: '.04em' });
  gsap.set(heroSplit.chars, { yPercent: 115 });
  gsap.set('.pill', { width: 0, opacity: 0 });
  gsap.set(['.hero__meta', '.hero__foot > *'], { y: 24, opacity: 0 });
  gsap.set(cv, { opacity: 0 });

  /* preloader */
  const count = $('#count'), loader = $('#loader');
  const counter = { v: 0 };
  const ready = Promise.race([
    Promise.all([document.fonts.ready, new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r))]),
    new Promise(r => setTimeout(r, 3500))
  ]);
  const lt = gsap.timeline();
  lt.from('.loader__mark img', { yPercent: 105, duration: 1, ease: 'expo.out' })
    .from('.loader__word', { yPercent: 100, opacity: 0, duration: .8, ease: 'expo.out' }, '<.1')
    .to(counter, { v: 86, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(counter.v); } }, 0);

  ready.then(() => {
    lt.then(() => {
      const out = gsap.timeline({ onComplete: afterIntro });
      out.to(counter, { v: 100, duration: .45, ease: 'power2.out', onUpdate: () => { count.textContent = Math.round(counter.v); } })
        .to('.loader__mark img', { yPercent: -105, duration: .6, ease: 'expo.in' }, '+=.05')
        .to(['.loader__count', '.loader__word'], { yPercent: -40, opacity: 0, duration: .6, ease: 'expo.in' }, '<')
        .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=.15')
        .to(cv, { opacity: 1, duration: 1.6, ease: 'power2.out' }, '-=.5')
        .to(heroSplit.chars, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .022 }, '-=.9')
        .to('.pill', { width: '1.15em', opacity: 1, duration: 1.2, ease: 'expo.inOut', stagger: .15 }, '-=1')
        .to(['.hero__meta', '.hero__foot > *'], { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .08 }, '-=.9');
    });
  });

  function afterIntro() {
    loader.remove();
    gsap.set('.row', { overflow: 'visible' });
    root.style.overflow = ''; lenis.start();
    setupScroll();
  }

  function setupScroll() {
    const mm = gsap.matchMedia();

    /* HERO: a cápsula da noite vira tela cheia */
    const pill = $('#pill-night'), exp = $('#expand'), pillVid = $('video', pill), expVid = $('video', exp);
    const fromPill = () => {
      const pr = pin.getBoundingClientRect(), r = pill.getBoundingClientRect();
      return `inset(${r.top - pr.top}px ${pr.right - r.right}px ${pr.bottom - r.bottom}px ${r.left - pr.left}px round ${r.height / 2}px)`;
    };
    gsap.set(exp, { clipPath: fromPill(), autoAlpha: 0 });
    const ht = gsap.timeline({
      scrollTrigger: {
        trigger: hero, start: 'top top', end: '+=140%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: self => {
          const vis = self.progress > .003;
          if (vis && exp.style.visibility !== 'visible') { try { expVid.currentTime = pillVid.currentTime; } catch (e) {} }
          gsap.set(exp, { autoAlpha: vis ? 1 : 0 });
        }
      }
    });
    ht.fromTo(exp, { clipPath: fromPill }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ease: 'power3.inOut', duration: 1 }, 0)
      .to(['.r1', '.r2'], { xPercent: -18, opacity: 0, ease: 'power2.in', duration: .55 }, 0)
      .to(['.r3', '.r4'], { xPercent: 18, opacity: 0, ease: 'power2.in', duration: .55 }, 0)
      .to(['.hero__foot', '.hero__meta'], { y: -30, opacity: 0, duration: .35 }, 0)
      .from('.hero__expand-txt span', { yPercent: 80, opacity: 0, stagger: .12, duration: .45, ease: 'power3.out' }, .62)
      .to({}, { duration: .25 });

    /* faixa: velocidade reage ao scroll */
    const track = $('.ticker__track'); track.innerHTML += track.innerHTML;
    const tk = gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    const velo = $('.velo__row');
    const skew = gsap.quickTo(velo, 'skewX', { duration: .6, ease: 'power3' });
    ScrollTrigger.create({
      onUpdate: self => {
        const v = self.getVelocity();
        gsap.to(tk, { timeScale: (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) / 250, 6)), duration: .3, overwrite: true, onComplete: () => gsap.to(tk, { timeScale: v < 0 ? -1 : 1, duration: 1.2 }) });
        skew(gsap.utils.clamp(-12, 12, v / -220));
      }
    });
    gsap.fromTo(velo, { xPercent: 0 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: '.velo', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* seções: a anterior recua enquanto a próxima sobe por cima */
    const order = ['.creds', '.manifesto', '.fronts', '.velo', '.who', '.cases', '.method', '.faq', '.lead', '.hq', '.foot'];
    const desk = matchMedia('(min-width:1080px)').matches;
    order.forEach((sel, i) => {
      if (!i) return;
      const cur = $(sel), prev = $(order[i - 1]);
      if (sel === '.velo' || order[i - 1] === '.velo' || (desk && order[i - 1] === '.who')) return;
      gsap.fromTo(prev, { scale: 1, '--dim': 0 }, {
        scale: .94, '--dim': .6, ease: 'none',
        scrollTrigger: { trigger: cur, start: 'top 55%', end: 'top top', scrub: true }
      });
    });

    /* títulos linha a linha */
    $$('.h2.split').forEach(h => {
      const s = new SplitText(h, { type: 'lines', mask: 'lines', linesClass: 'line' });
      gsap.from(s.lines, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 85%' } });
    });

    /* contadores */
    const nf = new Intl.NumberFormat('pt-BR');
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '', o = { v: 0 };
      gsap.to(o, { v: end, duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = pre + nf.format(Math.round(o.v)) + suf; } });
    });
    gsap.from('.creds__grid > div', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.creds', start: 'top 80%' } });

    /* manifesto acende palavra por palavra */
    const ms = new SplitText('#manifesto', { type: 'words', wordsClass: 'word' });
    gsap.to(ms.words, { color: '#232d30', stagger: .1, ease: 'none', scrollTrigger: { trigger: '#manifesto', start: 'top 80%', end: 'bottom 50%', scrub: true } });

    /* cartões de segurança e energia */
    mm.add('(min-width:720px)', () => {
      gsap.to('#seguranca .card__inner', { scale: .9, filter: 'brightness(.45)', ease: 'none', scrollTrigger: { trigger: '#energia', start: 'top bottom', end: 'top 20%', scrub: true } });
    });
    mm.add('(max-width:719px)', () => {
      $$('.card__inner').forEach(c => gsap.fromTo(c, { clipPath: 'inset(12% 6% 0% 6% round 22px)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', y: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 35%', scrub: true } }));
    });
    $$('.card__title').forEach(t => {
      const s = new SplitText(t, { type: 'chars', mask: 'chars' });
      gsap.from(s.chars, { yPercent: 100, duration: 1, ease: 'expo.out', stagger: .03, scrollTrigger: { trigger: t, start: 'top 85%' } });
    });
    $$('.card__list').forEach(l => gsap.from(l.children, { y: 16, opacity: 0, duration: .8, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: l, start: 'top 90%' } }));

    /* parallax nas imagens */
    $$('.card__img img, .case__img img, .hq__img img').forEach(img => {
      gsap.fromTo(img, { yPercent: -15 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('.case__img, .hq__img').forEach(f => gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0% round 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 85%' } }));
    gsap.utils.toArray('.case__body, .hq__body > :not(h2)').forEach(b => gsap.from(b, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 90%' } }));

    /* para quem: horizontal no desktop */
    mm.add('(min-width:1080px)', () => {
      const rail = $('#who-rail');
      const dist = () => rail.scrollWidth - innerWidth + parseFloat(getComputedStyle(rail).paddingLeft);
      gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.who', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    });
    mm.add('(max-width:1079px)', () => {
      gsap.from('.who__item', { x: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.who__rail', start: 'top 85%' } });
    });

    /* método */
    const steps = $('#steps'), items = $$('li', steps);
    ScrollTrigger.create({
      trigger: steps, start: 'top 70%', end: 'bottom 60%', scrub: true,
      onUpdate: s => { steps.style.setProperty('--p', s.progress.toFixed(3)); items.forEach((li, i) => li.classList.toggle('on', s.progress > i / items.length + .01)); }
    });
    gsap.from(items, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: steps, start: 'top 80%' } });

    /* faq, formulário e rodapé */
    gsap.from('.faq details', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.faq__list', start: 'top 85%' } });
    gsap.from('.form > *', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.form', start: 'top 85%' } });
    gsap.from('.foot__big img', { yPercent: 100, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.foot__big', start: 'top 95%' } });

    ScrollTrigger.refresh();
  }
})();
