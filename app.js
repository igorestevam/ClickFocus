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

  /* Acabamentos: arraste (ou toque) e a foto da cozinha troca de acabamento; o botão abre os armários */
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
    const photo = $('#fx-photo');
    const sws = $$('.fx__sw', fx);
    const word = $('#fx-word');
    const nameEl = $('#fx-name');
    const hint = $('#fx-hint');
    const openBtn = $('#fx-open');
    const erro = $('#fx-erro');
    const acab = $('#acab');
    let cur = 0;
    let aberta = false;

    const setText = (f, i) => {
      $('#fx-idx').textContent = String(i + 1).padStart(2, '0');
      $('#fx-desc').textContent = f.desc;
      $('#fx-match').textContent = f.match;
      $('#fx-cta-t').textContent = 'Quero minha cozinha em ' + f.short;
      sws.forEach((s, j) => { const on = j === i; s.classList.toggle('is-on', on); s.setAttribute('aria-pressed', String(on)); });
      const nav = sws[i].parentNode;
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: sws[i].offsetLeft - (nav.clientWidth - sws[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    const hideHint = () => {
      if (!hint || hint.hidden) return;
      if (G) G.to(hint, { autoAlpha: 0, duration: .3, onComplete: () => { hint.hidden = true; } });
      else hint.hidden = true;
    };

    // ---- Foto da cozinha ----
    // No celular em pé entra outro enquadramento (-v), renderizado para 4:5, e não um recorte.
    const vertical = matchMedia('(max-width: 620px)');
    const QUADROS = [1, 2, 3, 4];
    const lado = () => (vertical.matches ? 'v' : 'h');
    // AVIF se o navegador já escolheu AVIF no <picture>; senão, WebP.
    const ext = () => (/\.webp$/.test(photo.querySelector('img').currentSrc) ? 'webp' : 'avif');
    let tipo = '';
    const foto = (k, op) => 'assets/cozinha/' + k + '-' + (op ? 'aberta' : 'fechada') + '-' + lado() + '.' + tipo;
    const quadro = (k, n) => 'assets/cozinha/' + k + '-porta' + n + '-' + lado() + '.webp';
    const cache = {};
    const load = u => cache[u] || (cache[u] = new Promise((ok, no) => {
      const i = new Image();
      i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(u));
      i.onerror = () => { delete cache[u]; no(new Error(u)); };
      i.src = u;
    }));
    const put = (u, cls, x) => {
      const i = new Image();
      i.alt = 'Cozinha planejada em ' + FIN[cur].name.toLowerCase() + ', com os armários ' + (aberta ? 'abertos' : 'fechados');
      i.draggable = false;
      i.src = u;
      if (cls) { i.className = cls; if (x) i.style.setProperty('--x', x); }
      photo.appendChild(i);
      const limpa = () => { while (photo.firstChild !== i) photo.firstChild.remove(); i.className = ''; };
      if (cls && !reduce) i.addEventListener('animationend', limpa, { once: true });
      else limpa();
    };
    const espera = ms => new Promise(r => setTimeout(r, ms));
    let vez = 0;
    let falhou = false;
    // modo: 'troca' (acabamento, dir = lado de onde vem), 'porta' (abre ou fecha) ou '' (sem animação)
    const show = async (modo, dir) => {
      const eu = ++vez;
      const k = FIN[cur].k;
      const u = foto(k, aberta);
      falhou = false;
      erro.textContent = '';
      try { await load(u); } catch (_) {
        if (eu !== vez) return;
        falhou = true;
        erro.textContent = 'A foto não carregou. Toque de novo para tentar.';
        return;
      }
      if (eu !== vez) return;
      if (modo === 'porta' && !reduce) {
        const qs = await Promise.all(QUADROS.map(n => load(quadro(k, n)))).catch(() => null);
        if (eu !== vez) return;
        if (qs) {
          if (!aberta) qs.reverse();
          for (const q of qs) { put(q, ''); await espera(80); if (eu !== vez) return; }
          put(u, '');
        } else put(u, 'is-fade');
        return;
      }
      put(u, modo ? 'is-in' : '', dir > 0 ? '88%' : '12%');
    };
    // As outras fotos só são baixadas quando a seção está chegando na tela.
    const prepara = () => {
      if (navigator.connection && navigator.connection.saveData) return;
      FIN.forEach(f => load(foto(f.k, aberta)).catch(() => {}));
      preparaPortas();
    };
    const preparaPortas = () => {
      if (navigator.connection && navigator.connection.saveData) return;
      const k = FIN[cur].k;
      load(foto(k, !aberta)).catch(() => {});
      if (!reduce) QUADROS.forEach(n => load(quadro(k, n)).catch(() => {}));
    };
    let perto = false;
    const chegou = () => { if (perto) return; perto = true; tipo = ext(); prepara(); };
    const base = photo.querySelector('img');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        if (base.complete && base.currentSrc) chegou();
        else { base.addEventListener('load', chegou, { once: true }); base.addEventListener('error', chegou, { once: true }); }
      }, { rootMargin: '300px' });
      io.observe(photo);
    }
    vertical.addEventListener('change', () => { if (photo.querySelector('picture')) return; show(''); });

    // fundo da seção: uma camada com a cor nova aparece por cima (só opacidade)
    const bgNext = document.createElement('div');
    bgNext.className = 'fx__bgnext';
    bgNext.setAttribute('aria-hidden', 'true');
    fx.insertBefore(bgNext, fx.firstChild);
    const setColors = c => Object.keys(c).forEach(n => { if (n !== 'bg') fx.style.setProperty('--fx-' + n, c[n]); });

    let tl = null;
    const go = (to, dir) => {
      const n = (to + FIN.length) % FIN.length;
      if (n === cur) { if (falhou) show('troca', dir || 1); return; }
      dir = dir || (n > cur ? 1 : -1);
      const f = FIN[n];
      if (!tipo) tipo = ext();
      cur = n;
      if (acab) { acab.value = f.name; acab.dispatchEvent(new Event('change', { bubbles: true })); }
      hideHint();
      setText(f, n);
      setColors(f.c);
      show('troca', dir);
      preparaPortas();

      if (!G) {
        fx.style.setProperty('--fx-bg', f.c.bg);
        word.textContent = f.word; nameEl.textContent = f.name;
        return;
      }
      if (tl) tl.progress(1); // quem troca rápido não espera a animação anterior
      bgNext.style.backgroundColor = f.c.bg;
      tl = G.timeline({ onComplete: () => { tl = null; } });
      tl.fromTo(bgNext, { opacity: 0 }, { opacity: 1, duration: .8, ease: 'power3.inOut' }, 0)
        .add(() => { fx.style.setProperty('--fx-bg', f.c.bg); G.set(bgNext, { opacity: 0 }); }, .8)
        // palavra gigante e nome deslizam na direção do gesto
        .to([word, nameEl], { xPercent: -24 * dir, autoAlpha: 0, duration: .3, ease: 'power2.in' }, 0)
        .add(() => { word.textContent = f.word; nameEl.textContent = f.name; }, .3)
        .fromTo([word, nameEl], { xPercent: 24 * dir }, { xPercent: 0, autoAlpha: 1, duration: .5, ease: 'power3.out', stagger: .05, immediateRender: false }, .3);
    };

    // no computador, o WhatsApp flutuante sai da frente enquanto a seção ocupa o meio da tela
    const flutua = $('.wa-float');
    if (flutua && 'IntersectionObserver' in window) {
      new IntersectionObserver(es => flutua.classList.toggle('is-off', es[es.length - 1].isIntersecting), { rootMargin: '-50% 0px -50% 0px' }).observe(fx);
    }

    openBtn.hidden = false;
    openBtn.addEventListener('click', () => {
      if (!tipo) tipo = ext();
      if (!falhou) aberta = !aberta;
      openBtn.textContent = aberta ? 'Fechar os armários' : 'Abrir os armários';
      hideHint();
      show('porta');
    });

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
      if (horiz && G) G.set(photo, { x: dx * .18 });
    });
    const end = e => {
      if (x0 === null || e.pointerId !== pid) return;
      const was = horiz; x0 = null; stage.classList.remove('is-drag');
      if (G) G.to(photo, { x: 0, duration: .5, ease: 'power3.out' });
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
