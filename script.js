/* ==========================================================
   Portfolio Sory.dev — JavaScript Vanilla (ES6+)
   Sections : 1 Utilitaires · 2 Icônes technos · 3 i18n FR/EN · 4 Thème
              5 Filtre projets · 6 Formulaire · 7 Menu mobile
              8 Animations au défilement · 9 Défilement & navigation
   ========================================================== */
'use strict';

/* ---------- 1. Utilitaires ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } }
};
const WA_NUMBER = '2250556967845';
const EMAIL = 'sorybakayoko012@gmail.com';

/* ---------- 2. Icônes technologies (Devicon via CDN jsDelivr) ---------- */
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';
// Logos dessinés en local (absents de Devicon ou mal rendus) : assets/icons/<slug>.svg
const LOCAL_ICONS = {
  phpmyadmin: 'png', msaccess: 'png', xampp: 'png', windev: 'png', vmware: 'png', virtualbox: 'png', kali: 'png', // logos fournis
  merise: 'svg', sql: 'svg', davinci: 'svg', illustrator: 'svg', indesign: 'svg', ubuntu: 'svg'               // logos dessinés
};
const WIDE_ICONS = new Set(['windev']); // logos larges (texte) : affichés en hauteur fixe
function buildChips() {
  $$('[data-tech]').forEach(ul => {
    ul.innerHTML = '';
    ul.dataset.tech.split(',').forEach(item => {
      const [slug, label] = item.split(':');
      const li = document.createElement('li');
      const img = new Image();
      img.alt = ''; img.loading = 'lazy';
      img.src = LOCAL_ICONS[slug] ? `assets/icons/${slug}.${LOCAL_ICONS[slug]}` : `${DEVICON}/${slug}/${slug}-original.svg`;
      if (WIDE_ICONS.has(slug)) img.className = 'wide';
      // Repli : si le logo n'existe pas, on affiche une pastille avec l'initiale
      img.onerror = () => {
        const fb = document.createElement('span');
        fb.className = 'fb'; fb.textContent = label.trim()[0];
        img.replaceWith(fb);
      };
      li.append(img, document.createTextNode(label));
      ul.append(li);
    });
  });
}

/* ---------- 3. Bilingue FR / EN ---------- */
const EN = {
  nav_home: 'Home', nav_skills: 'Skills', nav_projects: 'Projects', nav_path: 'Background', nav_contact: 'Contact',
  nav_cv: 'Download my CV (PDF)',
  avail: 'Available for an internship / assistant developer position',
  h1a: 'Bakayoko Sory — ', h1b: 'Web & Mobile Application Developer',
  sub: 'Recent graduate of a Higher National Diploma in Application Development (BTS IDA) in Abidjan. I build web solutions, management applications and structured databases, from local development to cloud deployment.',
  cta_wa: 'Chat on WhatsApp', cta_work: 'See my work',
  stat1: 'Certified (ISNT)', stat2t: 'Immediate', stat2: 'Availability: Internship, Fixed-term, Permanent, Remote',
  skills_t: 'Technical Skills', sk1: 'Languages', sk2: 'Databases & Modelling', sk3: 'Environment & Deployment',
  sk4: 'UI/UX Design & Video', sk5: 'Systems & IT Support', sk5n: 'OS installation & IT maintenance',
  proj_t: 'Featured Projects & Work', f_all: 'All', f_web: 'Web & Cloud', f_php: 'PHP & Management',
  p1t: '— Sneaker E-commerce Platform',
  p1d: 'Online store tailored to the Ivorian market: interactive catalogue, size selection, dynamic cart with delivery fees per commune (Abidjan & inland), Mobile Money checkout (Wave, Orange Money, MTN MoMo, SasPay) and WhatsApp ordering.',
  p2t: '— Mutual-aid & Local Services Platform',
  p2d: 'Commission-free collaborative directory connecting clients and local craftsmen in Côte d\'Ivoire. Search by trade and commune, verified provider sign-up, certified reviews and direct WhatsApp contact.',
  p4t: '— Restaurant Showcase & WhatsApp Ordering Site',
  p4d: 'Showcase and ordering website for an Ivorian restaurant: 9-dish menu, search and filters, favourites, cart with offers (welcome code, family menu, free drink), WhatsApp checkout, newsletter and a Supabase (PostgreSQL) database secured with RLS, deployed on Vercel.',
  p5t: '— 100% Local QR Code Generator',
  p5d: 'Free web tool to create custom QR codes (colors, error correction) with instant preview, high-resolution PNG export and vector SVG. Runs 100% in the browser, with no sign-up and no data sent.',
  p3t: 'Collaborative Project Manager — BTS Defence Project (LinuxTech)', p3b: 'Defence Project',
  p3d: 'Multi-user web application built during my internship at LinuxTech: secure authentication and role management, tracking of projects, tasks, clients and participations, comment space and protected electronic document management.',
  online: 'Live',
  path_t: 'Education & Soft Skills',
  t1: 'BTS defence internship — LinuxTech, Abidjan', t1d: 'Design of a collaborative project manager.',
  t2: 'Higher National Diploma (BTS) in Application Development (IDA)',
  t3: 'General Baccalaureate, Series D',
  lang_t: 'Languages & Strengths',
  l1: '<b>French</b>: fluent',
  l2: '<b>English</b>: technical and professional (reading documentation, writing and basic spoken)',
  l3: 'Daily technology watch', l4: 'Team spirit and perseverance',
  contact_t: 'Contact', f_name: 'Name', f_mail: 'Email', f_msg: 'Message',
  send_mail: 'Send by email', send_wa: 'Send by WhatsApp', foot: 'Built with HTML, CSS & JavaScript',
  err_fields: 'Please fill in your name and message.', err_mail: 'Please enter a valid email address.',
  msg_from: 'Message from', mail_subj: 'Portfolio contact',
  form_ok_mail: 'Your email app is opening with the message ready to send.',
  form_ok_wa: 'WhatsApp is opening with your message.',
  aria_lang: 'Language', aria_theme: 'Theme', aria_filters: 'Filter projects', aria_top: 'Back to top',
  skip: 'Skip to content'
};
const FR_EXTRA = {
  err_fields: 'Veuillez renseigner votre nom et votre message.', err_mail: 'Veuillez saisir une adresse email valide.',
  msg_from: 'Message de', mail_subj: 'Contact depuis le portfolio',
  form_ok_mail: 'Votre messagerie s\'ouvre avec le message prêt à envoyer.',
  form_ok_wa: 'WhatsApp s\'ouvre avec votre message.',
  aria_lang: 'Langue', aria_theme: 'Thème', aria_filters: 'Filtrer les projets', aria_top: 'Retour en haut',
  skip: 'Aller au contenu'
};
const FR = {}; // rempli à partir du HTML (texte français d'origine)
let lang = 'fr';

function t(key) { return (lang === 'en' ? EN : { ...FR, ...FR_EXTRA })[key] ?? FR_EXTRA[key] ?? key; }

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => { el.innerHTML = (l === 'en' ? EN : FR)[el.dataset.i18n] ?? el.innerHTML; });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('#langBtn [data-l]').forEach(s => s.classList.toggle('on', s.dataset.l === l));
  document.title = l === 'en' ? 'Sory.dev — Web & Mobile Application Developer' : 'Sory.dev — Développeur d\'Applications Web & Mobile';
  store.set('lang', l);
}
function initLang() {
  $$('[data-i18n]').forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
  const saved = store.get('lang') || (navigator.language || 'fr').slice(0, 2);
  applyLang(saved === 'en' ? 'en' : 'fr');
  $('#langBtn').addEventListener('click', () => applyLang(lang === 'fr' ? 'en' : 'fr'));
}

/* ---------- 4. Mode clair / sombre ---------- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = $('#themeColor'); if (meta) meta.content = theme === 'dark' ? '#090D16' : '#F8FAFC';
  $('#themeBtn').innerHTML = `<i data-lucide="${theme === 'dark' ? 'sun' : 'moon'}"></i>`;
  if (window.lucide) lucide.createIcons();
  store.set('theme', theme);
}
function initTheme() {
  const prefersDark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(store.get('theme') || (prefersDark ? 'dark' : 'light'));
  $('#themeBtn').addEventListener('click', () =>
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
}

/* ---------- 5. Filtre des projets ---------- */
function initFilters() {
  const buttons = $$('.f'), cards = $$('.project');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn); });
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.hidden = !show;
      if (show) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
    });
  }));
}

/* ---------- 6. Formulaire (mailto: ou WhatsApp, sans back-end) ---------- */
function initForm() {
  const err = $('#formErr'), ok = $('#formOk');
  const showErr = m => { ok.hidden = true; err.textContent = m; err.hidden = false; };
  $$('#contactForm input, #contactForm textarea').forEach(el =>
    el.addEventListener('input', () => { err.hidden = true; ok.hidden = true; }));
  $$('[data-send]').forEach(btn => btn.addEventListener('click', () => {
    const name = $('#fName').value.trim(), mail = $('#fMail').value.trim(), msg = $('#fMsg').value.trim();
    err.hidden = true; ok.hidden = true;
    if (!name || !msg) return showErr(t('err_fields'));
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return showErr(t('err_mail'));
    const body = `${msg}\n\n— ${name}${mail ? ' (' + mail + ')' : ''}`;
    ok.textContent = t(btn.dataset.send === 'mail' ? 'form_ok_mail' : 'form_ok_wa');
    ok.hidden = false;
    if (btn.dataset.send === 'mail') {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('mail_subj') + ' — ' + name)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t('msg_from') + ' ' + name + ' :\n' + msg + (mail ? '\n' + mail : ''))}`, '_blank', 'noopener');
    }
  }));
}

/* ---------- 7. Menu mobile ---------- */
function initMenu() {
  const nav = $('.nav'), btn = $('#menuBtn'), links = $('#navLinks');
  if (!nav || !btn || !links) return;
  const setOpen = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  addEventListener('resize', () => { if (innerWidth > 960) setOpen(false); });
}

/* ---------- 8. Animations au défilement ---------- */
function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });
  $$('.bento > *, .section > *').forEach((el, i) => {
    el.classList.add('reveal');
    if (el.parentElement.classList.contains('bento')) el.style.setProperty('--d', Math.min(i * 70, 280) + 'ms');
    io.observe(el);
  });
}

/* ---------- 9. Défilement : progression, lien actif, retour en haut ---------- */
function initScroll() {
  const bar = $('#progressBar'), nav = $('.nav'), top = $('#toTop');
  const ids = ['accueil', 'competences', 'projets', 'parcours', 'contact'];
  const links = ids.map(id => $(`.links a[href="#${id}"]`));
  const sections = ids.map(id => document.getElementById(id));
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (top) top.classList.toggle('show', y > 560);
    let active = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= 130) active = i; });
    if (y + innerHeight >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
    links.forEach((a, i) => {
      if (!a) return;
      a.classList.toggle('active', i === active);
      if (i === active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  if (top) top.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  update();
}

/* ---------- Initialisation ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  buildChips();
  initLang();
  initTheme();
  initMenu();
  initReveal();
  initScroll();
  initFilters();
  initForm();
  if (window.lucide) lucide.createIcons();
});
