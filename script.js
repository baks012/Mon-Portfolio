/* ==========================================================
   Portfolio Sory.dev — JavaScript Vanilla (ES6+)
   Sections : 1 Utilitaires · 2 Icônes technos · 3 i18n FR/EN
              4 Filtre projets · 5 Formulaire · 6 Menu mobile
              7 Animations au défilement · 8 Défilement & navigation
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
// Logos dessinés en local (absents de Devicon ou mal rendus) : assets/icons/<slug>.<ext>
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
  nav_home: 'Home', nav_about: 'About', nav_skills: 'Skills', nav_services: 'Services',
  nav_projects: 'Projects', nav_path: 'Background', nav_contact: 'Contact',
  nav_cv: 'Download my CV', aria_nav: 'Navigation', aria_menu: 'Menu', skip: 'Skip to content',
  avail: 'Available for an internship or an assistant developer position',
  hero_hi: "Hi, I'm", h1b: 'Web & Mobile Application Developer',
  sub: 'Young Ivorian developer based in Abidjan, graduate of a Higher National Diploma in Application Development (BTS IDA). I build websites, management applications and databases, from local development to cloud deployment.',
  cta_work: 'View my projects', cta_contact: "Let's collaborate",
  about_t: 'About me',
  about_p1: "Holder of a BTS in Application Development (IDA) from ISNT (Le Plateau, Abidjan), I turn real needs into clear, fast and easy-to-use web solutions.",
  about_p2: "From database design with the Merise method to deployment on Vercel, I pay close attention to code quality, user experience and accessibility. I am currently doing my defence internship at LinuxTech in Abidjan.",
  about_f1b: 'Certified BTS IDA', about_f1s: 'ISNT Le Plateau, Abidjan',
  about_f2b: 'Defence internship', about_f2s: 'LinuxTech, Abidjan — 2026',
  about_f3b: 'Immediately available', about_f3s: 'Internship, fixed-term, permanent, remote',
  about_cv: 'Download my CV',
  skills_t: 'Skills & Technologies',
  skills_sub: 'The tools and technologies I use to build modern, fast and efficient web applications.',
  sk1: 'Front-end', sk1d: 'Responsive, dynamic and accessible interfaces with HTML5, CSS3 and JavaScript (ES6).',
  sk2: 'Back-end', sk2d: 'Server logic, scripts and queries with PHP, C and SQL.',
  sk3: 'Databases & modelling', sk3d: 'Design and management of relational databases with the Merise method (MCD / MLD).',
  sk4: 'UI/UX Design & Video', sk4d: 'Mockups, prototypes and visual editing, from design to video production.',
  sk5: 'Tools & deployment', sk5d: 'Local development, version control and cloud hosting.',
  sk6: 'Systems & IT support', sk6d: 'Operating system installation and computer maintenance.',
  services_t: 'Services I provide',
  services_sub: 'Concrete solutions to bring your ideas to life, from mockup to launch.',
  sv1: 'Showcase websites', sv1d: 'Modern, fast and responsive websites to showcase your business and gain visibility.',
  sv2: 'Custom web applications', sv2d: 'Management tools and business applications tailored to your real needs.',
  sv3: 'E-commerce & WhatsApp', sv3d: 'Online stores with catalogue, cart and direct ordering through WhatsApp.',
  sv4: 'Back-end & databases', sv4d: 'MySQL or PostgreSQL database design and server logic with PHP.',
  sv5: 'UI/UX Design', sv5d: 'Clear mockups and prototypes for a smooth experience on mobile and desktop.',
  sv6: 'Service integration', sv6d: 'Connecting Supabase, forms, messaging and third-party services to your application.',
  sv7: 'Optimization & technical SEO', sv7d: 'Performance, accessibility, responsiveness and best practices for good search visibility.',
  sv8: 'Deployment & hosting', sv8d: 'Launch on Vercel, Git/GitHub setup and version tracking.',
  proj_t: 'Recent projects',
  proj_sub: 'A selection of real projects designed and deployed, from showcase sites to management applications.',
  f_all: 'All', f_web: 'Web & Cloud', f_php: 'PHP & Management', aria_filters: 'Filter projects',
  p1t: '— Sneaker E-commerce Platform',
  p1d: 'Online store tailored to the Ivorian market: interactive catalogue, size selection, dynamic cart with delivery fees per commune (Abidjan & inland), Mobile Money checkout (Wave, Orange Money, MTN MoMo, SasPay) and WhatsApp ordering.',
  p2t: '— Mutual-aid & Local Services Platform',
  p2d: "Commission-free collaborative directory connecting clients and local craftsmen in Côte d'Ivoire. Search by trade and commune, verified provider sign-up, certified reviews and direct WhatsApp contact.",
  p4t: '— Restaurant Showcase & WhatsApp Ordering Site',
  p4d: 'Showcase and ordering website for an Ivorian restaurant: 9-dish menu, search and filters, favourites, cart with offers (welcome code, family menu, free drink), WhatsApp checkout, newsletter, customer reviews section and a Supabase (PostgreSQL) database secured with RLS, deployed on Vercel.',
  p5t: '— 100% Local QR Code Generator',
  p5d: 'Free web tool to create custom QR codes (colors, error correction) with instant preview, high-resolution PNG export and vector SVG. Runs 100% in the browser, with no sign-up and no data sent.',
  p3t: 'Collaborative Project Manager — BTS Defence Project (LinuxTech)',
  p3b: 'Defence project',
  p3d: 'Multi-user web application built during my internship at LinuxTech: secure authentication and role management, tracking of projects, tasks, clients and participations, comment space and protected electronic document management.',
  online: 'View live', code_github: 'GitHub code',
  path_t: 'Background & education',
  path_sub: 'My academic and professional journey, along with my languages and strengths.',
  t1: 'BTS defence internship — LinuxTech, Abidjan', t1d: 'Design of a collaborative project manager.',
  t2: 'Higher National Diploma (BTS) in Application Development (IDA)',
  t3: 'General Baccalaureate, Series D',
  lang_t: 'Languages & strengths',
  l1: '<b>French</b>: fluent',
  l2: '<b>English</b>: technical and professional (reading documentation, writing and basic spoken)',
  l3: 'Daily technology watch', l4: 'Team spirit and perseverance',
  contact_t: 'Contact', contact_sub: 'Have a project in mind? Write to me, I reply quickly.',
  contact_intro_t: "Let's talk about your project",
  contact_intro: 'Always open to discussing new projects, an internship opportunity or an assistant developer position.',
  c_loc: "Abidjan, Côte d'Ivoire",
  f_name: 'Name', f_mail: 'Email', f_msg: 'Message',
  f_ph_name: 'Your name', f_ph_mail: 'you@example.com', f_ph_msg: 'Tell me about your project...',
  send_mail: 'Send by email', send_wa: 'Send by WhatsApp',
  err_summary: 'Please fix the following:',
  err_name: 'Please enter your name.', err_mail: 'Please enter a valid email address.', err_msg: 'Please enter your message.',
  msg_from: 'Message from', mail_subj: 'Portfolio contact',
  form_ok_mail: 'Your email app is opening with the message ready to send.',
  form_ok_wa: 'WhatsApp is opening with your message.',
  aria_foot: 'Footer navigation', aria_lang: 'Language', aria_top: 'Back to top',
  foot: 'Built with HTML, CSS & JavaScript', foot_rights: 'All rights reserved'
};
const FR_EXTRA = {
  err_summary: 'Merci de corriger les points suivants :',
  err_name: 'Veuillez renseigner votre nom.', err_mail: 'Veuillez saisir une adresse email valide.', err_msg: 'Veuillez renseigner votre message.',
  msg_from: 'Message de', mail_subj: 'Contact depuis le portfolio',
  form_ok_mail: 'Votre messagerie s\'ouvre avec le message prêt à envoyer.',
  form_ok_wa: 'WhatsApp s\'ouvre avec votre message.',
  aria_foot: 'Navigation pied de page', aria_lang: 'Langue', aria_top: 'Retour en haut',
  skip: 'Aller au contenu'
};
const FR = {}; // rempli à partir du HTML (texte français d'origine)
const FR_PH = {}; // placeholders français d'origine
let lang = 'fr';

function t(key) { return (lang === 'en' ? EN : { ...FR, ...FR_EXTRA })[key] ?? FR_EXTRA[key] ?? key; }

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  const dict = l === 'en' ? EN : FR;
  $$('[data-i18n]').forEach(el => { el.innerHTML = dict[el.dataset.i18n] ?? el.innerHTML; });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = (l === 'en' ? EN : FR_PH)[el.dataset.i18nPh] ?? el.placeholder; });
  $$('#langBtn [data-l]').forEach(s => s.classList.toggle('on', s.dataset.l === l));
  document.title = l === 'en' ? 'Sory.dev — Web & Mobile Application Developer' : 'Sory.dev — Développeur d\'Applications Web & Mobile';
  store.set('lang', l);
}
function initLang() {
  $$('[data-i18n]').forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
  $$('[data-i18n-ph]').forEach(el => { FR_PH[el.dataset.i18nPh] = el.placeholder; });
  const saved = store.get('lang') || (navigator.language || 'fr').slice(0, 2);
  applyLang(saved === 'en' ? 'en' : 'fr');
  $('#langBtn').addEventListener('click', () => applyLang(lang === 'fr' ? 'en' : 'fr'));
}

/* ---------- 4. Filtre des projets ---------- */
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

/* ---------- 5. Formulaire (mailto: ou WhatsApp, sans back-end) ---------- */
function initForm() {
  const form = $('#contactForm'), err = $('#formErr'), ok = $('#formOk');
  if (!form) return;
  const fields = [
    { el: $('#fName'), msg: el => el.value.trim() ? '' : t('err_name') },
    { el: $('#fMail'), msg: el => { const v = el.value.trim(); return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : t('err_mail'); } },
    { el: $('#fMsg'), msg: el => el.value.trim() ? '' : t('err_msg') }
  ];
  const setErr = (el, m) => {
    const box = document.getElementById(el.id + 'Err');
    if (box) box.textContent = m;
    if (m) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  };
  const clear = () => { err.hidden = true; ok.hidden = true; };
  fields.forEach(({ el }) => el.addEventListener('input', () => { setErr(el, ''); clear(); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    clear();
    const invalid = [];
    fields.forEach(({ el, msg }) => { const m = msg(el); setErr(el, m); if (m) invalid.push([el, m]); });
    if (invalid.length) {
      err.textContent = '';
      const strong = document.createElement('strong');
      strong.textContent = t('err_summary');
      const ul = document.createElement('ul');
      invalid.forEach(([el, m]) => {
        const li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + el.id; a.textContent = m;
        a.addEventListener('click', ev => { ev.preventDefault(); el.focus(); });
        li.append(a); ul.append(li);
      });
      err.append(strong, ul);
      err.hidden = false;
      err.focus();
      return;
    }
    const send = e.submitter?.dataset.send || 'mail';
    const name = $('#fName').value.trim(), mail = $('#fMail').value.trim(), msg = $('#fMsg').value.trim();
    const body = `${msg}\n\n— ${name}${mail ? ' (' + mail + ')' : ''}`;
    ok.textContent = t(send === 'mail' ? 'form_ok_mail' : 'form_ok_wa');
    ok.hidden = false;
    if (send === 'mail') {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('mail_subj') + ' — ' + name)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t('msg_from') + ' ' + name + ' :\n' + msg + (mail ? '\n' + mail : ''))}`, '_blank', 'noopener');
    }
  });
}

/* ---------- 6. Menu mobile ---------- */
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

/* ---------- 7. Animations au défilement ---------- */
function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });
  $$('.hero-copy, .hero-visual, .section-head, .about-frame, .about-copy, .skills, .services, .projects, .two, .contact-grid').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', Math.min((i % 4) * 80, 240) + 'ms');
    io.observe(el);
  });
}

/* ---------- 8. Défilement : progression, lien actif, retour en haut ---------- */
function initScroll() {
  const bar = $('#progressBar'), nav = $('.nav'), top = $('#toTop');
  const ids = ['accueil', 'apropos', 'competences', 'services', 'projets', 'parcours', 'contact'];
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
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= 140) active = i; });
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
  initMenu();
  initReveal();
  initScroll();
  initFilters();
  initForm();
  if (window.lucide) lucide.createIcons();
});
