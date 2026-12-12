// Small, dependency-free interactions for the portfolio.
(() => {
  // Mobile menu
  const menu = document.querySelector('.menu');
  const openers = document.querySelectorAll('[data-menu-open]');
  const closers = document.querySelectorAll('[data-menu-close]');
  const setMenu = (open) => {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) menu.querySelector('a, button')?.focus();
  };
  openers.forEach((b) => b.addEventListener('click', () => setMenu(true)));
  closers.forEach((b) => b.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.classList.contains('is-open')) setMenu(false); });

  // Experience accordion
  document.querySelectorAll('.role__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.closest('.role');
      const open = !role.classList.contains('is-open');
      role.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Copy email
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const chip = btn.querySelector('.copy__chip');
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try { await navigator.clipboard.writeText(value); }
      catch {
        const t = document.createElement('textarea'); t.value = value; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch {} t.remove();
      }
      btn.classList.add('is-copied'); if (chip) chip.textContent = 'Copied ✓';
      const live = document.getElementById('copy-status'); if (live) live.textContent = 'Email address copied';
      setTimeout(() => { btn.classList.remove('is-copied'); if (chip) chip.textContent = 'Copy'; }, 1600);
    });
  });

  // CV format picker
  const dialog = document.getElementById('cv-dialog');
  document.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', (e) => {
    if (!dialog?.showModal) return; // fall back to the link's own href
    e.preventDefault(); dialog.showModal();
  }));
  dialog?.querySelectorAll('[data-dialog-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
  dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog?.querySelectorAll('.format').forEach((a) => a.addEventListener('click', () => setTimeout(() => dialog.close(), 150)));

  // Highlight the current section in the desktop nav
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        map.get(en.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
