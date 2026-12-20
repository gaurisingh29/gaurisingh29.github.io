(() => {
  'use strict';
  const root = document.documentElement;
  const themeToggle = document.querySelector('#theme-toggle');
  const themeIcon = document.querySelector('#theme-icon');
  function updateThemeButton() {
    const dark = root.dataset.theme === 'dark';
    themeIcon.textContent = dark ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#171e19' : '#f7f5ee';
  }
  updateThemeButton();
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('gauri-theme', root.dataset.theme); } catch (_) {}
    updateThemeButton();
  });
  const menu = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#nav');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const buttons = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.project-card');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    let visible = 0;
    cards.forEach(card => {
      const show = btn.dataset.filter === 'all' || card.dataset.category.split(' ').includes(btn.dataset.filter);
      card.hidden = !show;
      if (show) visible++;
    });
    document.querySelector('#filter-status').textContent = visible + ' projects displayed';
  }));
  const portrait = document.querySelector('#profile-photo');
  if (portrait) {
    const fallback = () => { portrait.hidden = true; };
    portrait.addEventListener('error', fallback);
    if (portrait.complete && !portrait.naturalWidth) fallback();
  }
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('reveal'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: .08 });
    document.querySelectorAll('.section, .contact-panel').forEach(el => revealObserver.observe(el));
  }
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
