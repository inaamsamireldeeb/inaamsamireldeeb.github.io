/* Progressive enhancement only: every page is readable and navigable without this file.
   Nothing typed by a visitor is stored or sent anywhere by this script. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);

  /* ---- header: compact state + mobile menu + practice areas dropdown ---- */
  const header = $('[data-header]');
  const totop = $('[data-totop]');
  const menuBtn = $('[data-menubtn]');
  const nav = $('[data-nav]');
  if (nav) {
    const navList = $('.nav-list', nav);
    const english = location.pathname === '/en' || location.pathname.startsWith('/en/');
    const reviewsHref = english ? '/en/reviews.html' : '/reviews.html';
    if (navList && !$$('a', navList).some((a) => a.getAttribute('href') === reviewsHref)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      item.append(link);
      link.className = 'navlink';
      link.href = reviewsHref;
      link.textContent = english ? 'Client Reviews' : 'آراء العملاء';
      if (location.pathname === reviewsHref) link.setAttribute('aria-current', 'page');
      icon.setAttribute('class', 'ico nav-ico');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('focusable', 'false');
      path.setAttribute('d', 'M12 3.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9z');
      icon.append(path);
      link.prepend(icon);
      const position = $$('a', navList).find((a) => a.getAttribute('href') === (english ? '/en/how-we-work.html' : '/how-we-work.html'));
      if (position && position.parentElement) position.parentElement.after(item);
      else navList.append(item);
    }
  }
  const sub = $('[data-sub]');
  const subBtn = $('[data-subbtn]');
  const desktop = matchMedia('(min-width: 1180px)');
  const background = () => $$('body > main, body > footer, body > .totop');

  const setSub = (open) => {
    sub.classList.toggle('is-open', open);
    subBtn.setAttribute('aria-expanded', String(open));
  };
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-lock', open);
    background().forEach((el) => { el.inert = open; });
    if (!open) setSub(false);
  };
  const menuOpen = () => nav.classList.contains('is-open');

  menuBtn.addEventListener('click', () => setMenu(!menuOpen()));
  subBtn.addEventListener('click', () => setSub(!sub.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { setMenu(false); setSub(false); } });
  document.addEventListener('click', (e) => {
    if (!sub.contains(e.target)) setSub(false);
    if (menuOpen() && !header.contains(e.target)) setMenu(false);
  });
  sub.addEventListener('focusout', (e) => { if (desktop.matches && e.relatedTarget && !sub.contains(e.relatedTarget)) setSub(false); });
  if (matchMedia('(hover: hover)').matches) {
    sub.addEventListener('mouseenter', () => { if (desktop.matches) setSub(true); });
    sub.addEventListener('mouseleave', () => { if (desktop.matches && !sub.contains(document.activeElement)) setSub(false); });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (sub.classList.contains('is-open')) {
      const inside = sub.contains(document.activeElement);
      setSub(false);
      if (inside) subBtn.focus();
    } else if (menuOpen()) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  desktop.addEventListener('change', () => setMenu(false));
  addEventListener('pageshow', () => setMenu(false));

  /* ---- scroll: compact header, back to top, reading progress ---- */
  const bar = $('[data-progress]');
  const article = $('[data-article]');
  let queued = false;
  const onScroll = () => {
    queued = false;
    const y = scrollY;
    if (!menuOpen()) header.classList.toggle('is-compact', y > 40);
    if (totop) totop.classList.toggle('is-on', y > innerHeight);
    if (bar && article) {
      const r = article.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      bar.style.transform = `scaleX(${done})`;
    }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---- language switch keeps the current section, category and query ---- */
  $$('[data-lang]').forEach((a) => {
    const base = a.getAttribute('href');
    const keep = () => {
      const hash = location.hash === '#main' || location.hash === '#en' ? '' : location.hash;
      a.setAttribute('href', base + location.search + hash);
    };
    ['pointerdown', 'focus', 'click'].forEach((type) => a.addEventListener(type, keep));
  });

  /* ---- old links: services.html?g=grp-formation ---- */
  const g = params.get('g');
  if (g && /^grp-[a-z]+$/.test(g) && !location.hash) {
    const target = document.getElementById(g);
    if (target) {
      history.replaceState(null, '', `${location.pathname}#${g}`);
      // wait for fonts and images so the position does not shift after scrolling
      const jump = () => target.scrollIntoView({ behavior: 'instant', block: 'start' });
      const settle = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(jump);
      if (document.readyState === 'complete') settle(); else addEventListener('load', settle, { once: true });
    }
  }

  /* ---- copy buttons ---- */
  const copy = async (value, button) => {
    const label = $('span', button) || button;
    const original = label.dataset.original || (label.dataset.original = label.textContent);
    let ok = false;
    try { await navigator.clipboard.writeText(value); ok = true; } catch {
      const t = document.createElement('textarea');
      t.value = value; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      t.remove(); button.focus();
    }
    const message = ok ? document.body.dataset.copied : document.body.dataset.copyfail;
    label.textContent = message;
    live.textContent = message;
    setTimeout(() => { label.textContent = original; live.textContent = ''; }, 2500);
  };
  const live = document.createElement('p');
  live.className = 'sr'; live.setAttribute('role', 'status');
  document.body.appendChild(live);
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => copy(b.dataset.copy, b)));

  $$('[data-print]').forEach((b) => b.addEventListener('click', () => print()));

  /* ---- article: table of contents ---- */
  const toc = $('[data-toc]');
  if (toc) {
    const wide = matchMedia('(min-width: 900px)');
    const sync = () => { toc.open = wide.matches; };
    sync();
    wide.addEventListener('change', sync);
    toc.addEventListener('click', (e) => { if (e.target.closest('a') && !wide.matches) toc.open = false; });
    if ('IntersectionObserver' in window) {
      const links = new Map($$('a', toc).map((a) => [a.hash.slice(1), a]));
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a, id) => a.classList.toggle('is-active', id === en.target.id));
        });
      }, { rootMargin: '-90px 0px -70% 0px' });
      $$('.art-body h2').forEach((h) => io.observe(h));
    }
  }

  /* ---- article list: search and filter ---- */
  const filters = $('[data-filters]');
  if (filters) {
    const input = $('input', filters);
    const chips = $$('[data-filter]', filters);
    const posts = $$('.posts [data-post]');
    const status = $('[data-status]');
    const empty = $('[data-empty]');
    // ignore Arabic diacritics and letter variants so "الاختراق" matches "الإختراق"
    const norm = (s) => s.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();
    const haystack = posts.map((p) => norm(p.textContent));
    let category = 'all';
    const apply = (push = true) => {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      posts.forEach((p, i) => {
        const match = (category === 'all' || p.dataset.cat === category) && words.every((w) => haystack[i].includes(w));
        p.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
      const digits = document.documentElement.lang === 'ar' ? String(shown).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(shown);
      status.textContent = words.length || category !== 'all' ? filters.dataset.count.replace('{n}', digits) : '';
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === category)));
      if (push) {
        const q = new URLSearchParams();
        if (category !== 'all') q.set('cat', category);
        if (input.value.trim()) q.set('q', input.value.trim());
        history.replaceState(null, '', location.pathname + (q.toString() ? `?${q}` : ''));
      }
    };
    const fromUrl = () => {
      const q = new URLSearchParams(location.search);
      category = chips.some((c) => c.dataset.filter === q.get('cat')) ? q.get('cat') : 'all';
      input.value = q.get('q') || '';
      apply(false);
    };
    input.addEventListener('input', () => apply());
    chips.forEach((c) => c.addEventListener('click', () => { category = c.dataset.filter; apply(); }));
    $('[data-reset]').addEventListener('click', () => { input.value = ''; category = 'all'; apply(); input.focus(); });
    addEventListener('popstate', fromUrl);
    fromUrl();
  }

  /* ---- contact: prepare a message; the visitor sends it from their own app ---- */
  const form = $('[data-form]');
  if (!form) return;
  const m = JSON.parse(form.dataset.msgs);
  const f = form.elements;
  const summary = $('[data-summary]', form);
  const ready = $('[data-ready]', form);
  const open = $('[data-ready-open]', form);
  let message = '';

  $$('button[type=submit]', form).forEach((b) => { b.disabled = false; });
  const area = params.get('service') || params.get('area');
  if (area && [...f.category.options].some((o) => o.value === area)) f.category.value = area;

  // Arabic-Indic and Persian digits -> 0-9
  const digits = (s) => s.replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x0660).replace(/[\u06F0-\u06F9]/g, (d) => d.charCodeAt(0) - 0x06F0);
  const phoneValue = () => digits(f.phone.value).replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '').trim().replace(/^00/, '+');
  const validPhone = (v) => /^\+?[0-9\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15;
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const rules = {
    name: () => (f.name.value.trim().length >= 2 ? '' : m.errName),
    phone: () => (validPhone(phoneValue()) ? '' : m.errPhone),
    email: () => {
      const v = f.email.value.trim();
      if (!v) return f.method.value === 'email' ? m.errEmailNeeded : '';
      return validEmail(v) ? '' : m.errEmail;
    },
  };
  const check = (key) => {
    const input = f[key];
    const text = rules[key]();
    const err = document.getElementById(`${key}-err`);
    err.textContent = text;
    err.hidden = !text;
    const described = [document.getElementById(`${key}-hint`) ? `${key}-hint` : '', text ? `${key}-err` : ''].filter(Boolean).join(' ');
    if (described) input.setAttribute('aria-describedby', described); else input.removeAttribute('aria-describedby');
    if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return !text;
  };
  form.addEventListener('input', (e) => {
    ready.hidden = true;
    if (e.target.getAttribute('aria-invalid')) check(e.target.name);
    if (!$('[aria-invalid]', form)) summary.textContent = '';
  });

  const compose = () => {
    const methodInput = $('input[name=method]:checked', form);
    const lines = [
      [m.name, f.name.value.trim()],
      [m.phone, phoneValue()],
      [m.email, f.email.value.trim()],
      [m.category, f.category.value ? f.category.selectedOptions[0].textContent : ''],
      [m.method, methodInput ? methodInput.nextElementSibling.textContent : ''],
    ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const details = f.details.value.trim();
    if (details) lines.push('', `${m.details}:`, details);
    return lines.join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const channel = e.submitter && e.submitter.value === 'mail' ? 'mail' : 'wa';
    const bad = Object.keys(rules).filter((k) => !check(k));
    if (bad.length) {
      ready.hidden = true;
      summary.textContent = m.errSummary;
      f[bad[0]].focus();
      return;
    }
    summary.textContent = '';
    message = compose();
    const href = channel === 'wa'
      ? `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(message)}`
      : `mailto:${form.dataset.mail}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(message)}`;
    // with analytics on, keep the message out of the link address so it cannot be collected
    open.onclick = null;
    if (document.querySelector('script[data-ga]')) {
      open.href = channel === 'wa' ? `https://wa.me/${form.dataset.wa}` : `mailto:${form.dataset.mail}`;
      open.onclick = (ev) => { ev.preventDefault(); if (channel === 'wa') window.open(href, '_blank', 'noopener'); else location.href = href; };
    } else open.href = href;
    open.textContent = channel === 'wa' ? m.openWa : m.openMail;
    if (channel === 'wa') { open.target = '_blank'; open.rel = 'noopener noreferrer'; } else { open.removeAttribute('target'); }
    $('[data-ready-text]', form).textContent = channel === 'wa' ? m.readyWa : m.readyMail;
    ready.hidden = false;
    ready.focus();
  });
  $('[data-ready-copy]', form).addEventListener('click', (e) => copy(message, e.currentTarget));
})();
