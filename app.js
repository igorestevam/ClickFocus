(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* Menu mobile */
  const burger = $('#burger');
  const menu = $('#menu');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
  };
  burger.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* Diálogos (lightbox) */
  let openDlg = null;
  let lastFocus = null;
  const show = (dlg, from) => {
    if (openDlg) hide();
    lastFocus = from || document.activeElement;
    dlg.hidden = false;
    openDlg = dlg;
    document.body.classList.add('no-scroll');
    $('.lb__x', dlg).focus();
  };
  const hide = () => {
    if (!openDlg) return;
    openDlg.hidden = true;
    openDlg = null;
    document.body.classList.remove('no-scroll');
    lastFocus && lastFocus.focus && lastFocus.focus();
  };
  $$('.lb, .demo').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.lb__x')) hide(); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { hide(); if (!menu.hidden) setMenu(false); }
    if (e.key === 'Tab' && openDlg) {
      const f = $$('button, a[href], input, select', openDlg);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Abre o WhatsApp com a mensagem pronta */
  const WHATSAPP = '5527992249680';
  // Vai no fim de toda mensagem: quem recebe sabe de qual site veio, e quem envia sabe com quem está falando.
  const WHATSAPP_ORIGIN = '\n\n(Enviado pelo site da Prumo, criado pela ClickFocus)';
  const openWhats = (msg) => {
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg + WHATSAPP_ORIGIN), '_blank', 'noopener');
  };

  /* Filtro da galeria */
  const chips = $$('.chip');
  const works = $$('.work');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
    works.forEach(w => w.classList.toggle('is-hidden', f !== 'todos' && w.dataset.cat !== f));
  }));

  /* Lightbox do projeto */
  const lb = $('#lb');
  let current = null;
  works.forEach(w => w.addEventListener('click', () => {
    current = w;
    const img = $('img', w);
    const big = $('#lb-img');
    big.src = img.src.replace(/w=\d+&h=\d+/, 'w=1200&h=1000');
    big.alt = img.alt;
    $('#lb-title').textContent = w.dataset.title;
    $('#lb-meta').textContent = w.dataset.meta;
    $('#lb-mat').textContent = w.dataset.mat;
    $('#lb-time').textContent = w.dataset.time;
    show(lb, w);
  }));
  $('#lb-wa').addEventListener('click', () => {
    if (!current) return;
    const from = current;
    openWhats(`Olá! Vi o projeto "${current.dataset.title}" no site da Prumo e quero um orçamento para algo parecido.`, from);
  });

  /* Orçamento */
  const form = $('#quote');
  const preview = $('#preview');
  const buildMsg = () => {
    const amb = $$('input[name="amb"]:checked', form).map(i => i.value);
    const nome = form.nome.value.trim();
    const local = form.local.value.trim();
    const lines = [`Olá! ${nome ? `Sou ${nome} e ` : ''}quero um orçamento de móveis planejados.`];
    lines.push(`Ambientes: ${amb.length ? amb.join(', ') : 'ainda vou definir'}`);
    lines.push(`Imóvel: ${form.fase.value}`);
    if (local) lines.push(`Local: ${local}`);
    if (form.acab && form.acab.value !== 'Ainda não sei') lines.push(`Acabamento: ${form.acab.value}`);
    return lines.join('\n');
  };
  const refresh = () => { preview.textContent = buildMsg() + WHATSAPP_ORIGIN; };
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  refresh();
  form.addEventListener('submit', e => { e.preventDefault(); openWhats(buildMsg(), $('button[type="submit"]', form)); });

  $$('[data-wa]').forEach(el => el.addEventListener('click', e => {
    if (window.innerWidth > 980) return; // no computador, rola até o formulário
    e.preventDefault();
    openWhats(el.dataset.wa, el);
  }));

  /* Acabamentos: arraste (ou toque) e o ambiente inteiro troca de acabamento */
  const fx = $('#acabamentos');
  if (fx) {
    const FIN = [
      { k: 'carvalho', word: 'Carvalho', name: 'Carvalho natural', short: 'Carvalho',
        desc: 'Madeira clara e acolhedora. Amplia a cozinha e fica linda com tampo branco e metais dourados.',
        match: 'tampo branco, piso claro e latão',
        c: { bg: '#E9DFCF', ink: '#2A2118', mute: 'rgba(42,33,24,.66)', acc: '#8E6A3E', wall: '#F6F0E6', floor: '#CDBFA9', hd: '#B48A4E', cava: 'rgba(0,0,0,.28)' } },
      { k: 'freijo', word: 'Freijó', name: 'Freijó', short: 'Freijó',
        desc: 'Amadeirado dourado, o queridinho dos painéis ripados. Aquece o ambiente sem deixar escuro.',
        match: 'verde-oliva, off-white e couro',
        c: { bg: '#2E2318', ink: '#F4E8D6', mute: 'rgba(244,232,214,.7)', acc: '#E0AE6B', wall: '#EDE2D0', floor: '#9C8263', hd: '#1E1A16', cava: 'rgba(0,0,0,.4)' } },
      { k: 'nogueira', word: 'Nogueira', name: 'Nogueira', short: 'Nogueira',
        desc: 'Tom escuro e sofisticado, com veio bem marcado. Fica elegante em cozinhas amplas, salas e suítes.',
        match: 'mármore claro, preto fosco e LED quente',
        c: { bg: '#15100C', ink: '#F2E7DB', mute: 'rgba(242,231,219,.66)', acc: '#C99263', wall: '#DDD2C5', floor: '#6E5A48', hd: '#C9A06A', cava: 'rgba(0,0,0,.5)' } },
      { k: 'laca', word: 'Laca', name: 'Laca off-white', short: 'Laca',
        desc: 'Superfície lisa, sem veio, para quem quer leveza e um visual que não sai de moda.',
        match: 'madeira natural, palhinha e inox',
        c: { bg: '#F3F1EC', ink: '#151515', mute: 'rgba(21,21,21,.62)', acc: '#8A7F70', wall: '#E3DFD7', floor: '#BDB4A6', hd: '#9C9890', cava: 'rgba(0,0,0,.16)' } },
      { k: 'grafite', word: 'Grafite', name: 'Grafite fosco', short: 'Grafite',
        desc: 'Escuro, discreto e moderno. Disfarça marcas do dia a dia e valoriza puxadores em latão.',
        match: 'latão, madeira clara e quartzo branco',
        c: { bg: '#0F1012', ink: '#F2F2F0', mute: 'rgba(242,242,240,.64)', acc: '#BE955C', wall: '#D2CDC5', floor: '#7D776F', hd: '#C9A06A', cava: 'rgba(0,0,0,.55)' } }
    ];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const G = window.gsap && !reduce ? window.gsap : null;
    const stage = $('#fx-stage');
    const scene = $('#fx-scene');
    const doors = $$('.fx-door', fx);
    const panels = $$('.fx-pn', fx);
    const parts = $$('.fx__p', fx);
    const sws = $$('.fx__sw', fx);
    const word = $('#fx-word');
    const nameEl = $('#fx-name');
    const hint = $('#fx-hint');
    const acab = $('#acab');
    const src = (kind, k) => 'assets/acabamentos/' + (kind === 'puxador' ? 'puxador-latao' : kind + '-' + k) + '.webp';
    let cur = 0;
    let busy = false;

    // pré-carrega as peças de todos os acabamentos para a troca não piscar
    FIN.forEach(f => ['amostra', 'ripa'].forEach(kind => { const i = new Image(); i.src = src(kind, f.k); }));

    const setVars = c => Object.keys(c).forEach(n => fx.style.setProperty('--fx-' + n, c[n]));
    const setText = (f, i) => {
      $('#fx-idx').textContent = String(i + 1).padStart(2, '0');
      $('#fx-desc').textContent = f.desc;
      $('#fx-match').textContent = f.match;
      $('#fx-cta-t').textContent = 'Quero minha cozinha em ' + f.short;
      sws.forEach((s, j) => { const on = j === i; s.classList.toggle('is-on', on); s.setAttribute('aria-pressed', String(on)); });
      const nav = sws[i].parentNode;
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: sws[i].offsetLeft - (nav.clientWidth - sws[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    const paint = (el, k) => el.setAttribute('fill', 'url(#tx-' + k + ')');
    panels.forEach(p => paint(p, FIN[0].k));

    // cada peça flutua no seu próprio ritmo
    const floats = [];
    const baseRot = [-14, 8, -6, -12, 16];
    const startFloat = () => {
      if (!G) return;
      floats.forEach(t => t.kill()); floats.length = 0;
      parts.forEach((p, i) => {
        floats.push(G.to(p, { y: (i % 2 ? '+=' : '-=') + (8 + i * 3), rotation: baseRot[i] + (i % 2 ? 5 : -4), duration: 2.6 + i * .55, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      });
    };
    if (G) parts.forEach((p, i) => G.set(p, { rotation: baseRot[i] }));
    startFloat();

    const hideHint = () => {
      if (!hint || hint.hidden) return;
      if (G) G.to(hint, { autoAlpha: 0, duration: .3, onComplete: () => { hint.hidden = true; } });
      else hint.hidden = true;
    };

    // ---- Camadas para animar só com a GPU (fluido no celular) ----
    // As portas saem do SVG e viram <div>s com a textura de fundo: girar uma div é só
    // compor uma camada pronta, enquanto girar um <g> do SVG redesenha a cena inteira
    // com as texturas a cada quadro.
    const frame = document.createElement('div');
    frame.className = 'fx__frame';
    scene.parentNode.insertBefore(frame, scene);
    frame.appendChild(scene);
    const layer = document.createElement('div');
    layer.className = 'fx__doors';
    layer.setAttribute('aria-hidden', 'true');
    frame.appendChild(layer);
    const num = (el, a) => +el.getAttribute(a);
    const pct = (v, total) => (v / total * 100) + '%';
    const hDoors = doors.map(g => {
      const rects = Array.from(g.querySelectorAll('rect'));
      const b = rects[0];
      const X = num(b, 'x'), Y = num(b, 'y'), W = num(b, 'width'), H = num(b, 'height');
      const d = document.createElement('div');
      d.className = 'fx__door';
      Object.assign(d.style, { left: pct(X, 800), top: pct(Y, 600), width: pct(W, 800), height: pct(H, 600) });
      d.dataset.x = X;
      rects.forEach(r => {
        const x = num(r, 'x'), y = num(r, 'y'), w = num(r, 'width'), h = num(r, 'height');
        const c = document.createElement('i');
        const cls = r.getAttribute('class') || '';
        Object.assign(c.style, { left: pct(x - X, W), top: pct(y - Y, H), width: pct(w, W), height: pct(h, H) });
        if (cls.includes('fx-pn')) { c.className = 'fx__tex'; c.style.setProperty('--x', x); c.style.setProperty('--y', y); }
        else if (cls.includes('fx-sh')) c.className = 'fx__sh';
        else if (cls.includes('fx-hd')) c.className = 'fx__hd';
        else if (cls.includes('fx-cava')) c.className = 'fx__cava';
        else { c.style.background = r.getAttribute('fill') || 'transparent'; c.style.opacity = r.getAttribute('fill-opacity') || 1; }
        d.appendChild(c);
      });
      layer.appendChild(d);
      g.remove();
      return d;
    });
    // objetos do nicho ficam por cima das portas, numa segunda camada de SVG
    const deco = scene.querySelector(':scope > g[aria-hidden="true"]');
    if (deco) {
      const top = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      top.setAttribute('viewBox', '0 0 800 600');
      top.setAttribute('class', 'fx__top');
      top.setAttribute('aria-hidden', 'true');
      top.appendChild(deco);
      frame.appendChild(top);
    }
    const tex = k => 'url(assets/acabamentos/textura-' + k + '.webp)';
    const paintDoor = (d, k) => d.style.setProperty('--tx', tex(k));
    hDoors.forEach(d => paintDoor(d, FIN[0].k));
    // fundo da seção: uma camada com a cor nova aparece por cima (só opacidade)
    const bgNext = document.createElement('div');
    bgNext.className = 'fx__bgnext';
    bgNext.setAttribute('aria-hidden', 'true');
    fx.insertBefore(bgNext, fx.firstChild);
    const setColors = c => Object.keys(c).forEach(n => { if (n !== 'bg') fx.style.setProperty('--fx-' + n, c[n]); });

    const go = (to, dir) => {
      const n = (to + FIN.length) % FIN.length;
      if (n === cur || busy) return;
      dir = dir || (n > cur ? 1 : -1);
      const f = FIN[n];
      cur = n;
      if (acab) { acab.value = f.name; acab.dispatchEvent(new Event('change', { bubbles: true })); }
      hideHint();
      setText(f, n);

      if (!G) {
        setVars(f.c); hDoors.forEach(d => paintDoor(d, f.k));
        word.textContent = f.word; nameEl.textContent = f.name;
        parts.forEach(p => { p.src = src(p.dataset.kind, f.k); });
        return;
      }
      busy = true;
      floats.forEach(t => t.kill());
      const tl = G.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => { busy = false; startFloat(); } });
      // o universo inteiro muda junto: fundo (camada por cima), texto, parede, piso e puxadores (transição de CSS)
      setColors(f.c);
      bgNext.style.backgroundColor = f.c.bg;
      tl.fromTo(bgNext, { opacity: 0 }, { opacity: 1, duration: .9 }, 0)
        .add(() => { fx.style.setProperty('--fx-bg', f.c.bg); G.set(bgNext, { opacity: 0 }); }, .9);
      // palavra gigante e nome deslizam na direção do gesto
      tl.to([word, nameEl], { xPercent: -24 * dir, autoAlpha: 0, duration: .35, ease: 'power2.in' }, 0)
        .add(() => { word.textContent = f.word; nameEl.textContent = f.name; })
        .fromTo([word, nameEl], { xPercent: 24 * dir }, { xPercent: 0, autoAlpha: 1, duration: .6, ease: 'power3.out', stagger: .05 });
      // portas giram uma a uma, em onda, no sentido do arraste
      const order = hDoors.slice().sort((a, b) => (a.dataset.x - b.dataset.x) * dir);
      order.forEach((d, i) => {
        const t0 = .05 + i * .045;
        tl.to(d, { scaleX: 0, duration: .22, ease: 'power2.in' }, t0)
          .add(() => paintDoor(d, f.k), t0 + .22)
          .to(d, { scaleX: 1, duration: .32, ease: 'power2.out' }, t0 + .22);
      });
      // peças flutuantes saem por um lado e as novas entram pelo outro
      parts.forEach((p, i) => {
        const r = baseRot[i];
        const t0 = i * .04;
        tl.to(p, { x: -220 * dir, y: (i % 2 ? -40 : 40), rotation: r - 60 * dir, autoAlpha: 0, duration: .45, ease: 'power2.in' }, t0)
          .add(() => { p.src = src(p.dataset.kind, f.k); }, t0 + .45)
          .fromTo(p, { x: 220 * dir, y: (i % 2 ? 40 : -40), rotation: r + 60 * dir }, { x: 0, y: 0, rotation: r, autoAlpha: 1, duration: .8, ease: 'back.out(1.4)' }, t0 + .45);
      });
    };

    sws.forEach(s => s.addEventListener('click', () => go(+s.dataset.i)));
    $$('.fx__arrow', fx).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.go, +b.dataset.go)));
    fx.addEventListener('keydown', e => {
      if (e.target.closest('input, select, textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, -1); }
    });

    // arrastar com o mouse ou deslizar com o dedo (rolagem vertical continua livre)
    let x0 = null, y0 = 0, dx = 0, pid = null, horiz = null;
    stage.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; horiz = null; pid = e.pointerId;
    });
    stage.addEventListener('pointermove', e => {
      if (x0 === null || e.pointerId !== pid) return;
      dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (horiz === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        horiz = Math.abs(dx) > Math.abs(dy);
        if (horiz) { try { stage.setPointerCapture(pid); } catch (_) {} stage.classList.add('is-drag'); }
      }
      if (horiz && G) G.set(frame, { x: dx * .18 });
    });
    const end = e => {
      if (x0 === null || e.pointerId !== pid) return;
      const was = horiz; x0 = null; stage.classList.remove('is-drag');
      if (G) G.to(frame, { x: 0, duration: .5, ease: 'power3.out' });
      if (was && Math.abs(dx) > 50) { const d = dx < 0 ? 1 : -1; go(cur + d, d); }
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);

    $('#fx-cta').addEventListener('click', e => {
      openWhats('Olá! Vi o acabamento ' + FIN[cur].name + ' no site da Prumo e quero um orçamento de cozinha planejada nesse tom.', e.currentTarget);
    });
  }


  /* Depoimentos: carrossel 01 / 03 */
  const tCards = $$('.tst__card');
  if (tCards.length) {
    let ti = 0, tTimer;
    const tShow = n => {
      ti = (n + tCards.length) % tCards.length;
      tCards.forEach((c, k) => c.classList.toggle('is-on', k === ti));
      $('#tst-i').textContent = String(ti + 1).padStart(2, '0');
    };
    const tAuto = () => { clearInterval(tTimer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tTimer = setInterval(() => tShow(ti + 1), 7000); };
    $$('[data-tgo]').forEach(b => b.addEventListener('click', () => { tShow(ti + +b.dataset.tgo); tAuto(); }));
    tAuto();
  }

  /* Números: contagem ao aparecer (o valor final já está no HTML) */
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fmt = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
    const cio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, d = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1400;
      cio.unobserve(el);
      const tick = t => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(end * e, d);
        if (k < 1) requestAnimationFrame(tick); else el.textContent = fmt(end, d);
      };
      requestAnimationFrame(tick);
    }), { threshold: .4 });
    counters.forEach(c => cio.observe(c));
  }

  /* Revelação suave ao rolar */
  const targets = $$('.head, .work, .perk, .step, .versus__col, .quote__form, details, .stat, .tst');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(t => t.classList.add('rv'));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(t => io.observe(t));
  }
})();
