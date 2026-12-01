/* ==========================================================
   Portfolio Sory.dev — JavaScript Vanilla (ES6+)
   Sections : 1 Utilitaires · 2 Icônes technos · 3 i18n FR/EN
              4 Thème · 5 Filtre projets · 6 Formulaire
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
  msg_from: 'Message from', mail_subj: 'Portfolio contact'
};
const FR_EXTRA = {
  err_fields: 'Veuillez renseigner votre nom et votre message.', err_mail: 'Veuillez saisir une adresse email valide.',
  msg_from: 'Message de', mail_subj: 'Contact depuis le portfolio'
};
const FR = {}; // rempli à partir du HTML (texte français d'origine)
let lang = 'fr';

function t(key) { return (lang === 'en' ? EN : { ...FR, ...FR_EXTRA })[key] ?? FR_EXTRA[key] ?? key; }

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => { el.innerHTML = (l === 'en' ? EN : FR)[el.dataset.i18n] ?? el.innerHTML; });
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
    buttons.forEach(b => b.classList.toggle('active', b === btn));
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
  const err = $('#formErr');
  const showErr = m => { err.textContent = m; err.hidden = false; };
  $$('[data-send]').forEach(btn => btn.addEventListener('click', () => {
    const name = $('#fName').value.trim(), mail = $('#fMail').value.trim(), msg = $('#fMsg').value.trim();
    err.hidden = true;
    if (!name || !msg) return showErr(t('err_fields'));
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return showErr(t('err_mail'));
    const body = `${msg}\n\n— ${name}${mail ? ' (' + mail + ')' : ''}`;
    if (btn.dataset.send === 'mail') {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('mail_subj') + ' — ' + name)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t('msg_from') + ' ' + name + ' :\n' + msg + (mail ? '\n' + mail : ''))}`, '_blank', 'noopener');
    }
  }));
}

/* ---------- Initialisation ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  buildChips();
  initLang();
  initTheme();
  initFilters();
  initForm();
  if (window.lucide) lucide.createIcons();
});
