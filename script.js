// Highlight the current section in the sidebar
(function () {
  const links = document.querySelectorAll('.side-nav a');
  const byId = {};
  links.forEach(a => { byId[a.getAttribute('href').slice(1)] = a; });
  const sections = document.querySelectorAll('main .section');
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(a => a.classList.remove('active'));
        const link = byId[entry.target.id];
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => observer.observe(s));
})();

// Publication filters
(function () {
  const buttons = document.querySelectorAll('.filters button');
  const pubs = document.querySelectorAll('.pub');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      pubs.forEach(p => { p.hidden = !(f === 'all' || p.dataset.type === f); });
    });
  });
})();

// Show the CV button only when assets/cv.pdf exists
(function () {
  const cv = document.getElementById('cv-btn');
  if (!cv || location.protocol === 'file:') return;
  fetch(cv.getAttribute('href'), { method: 'HEAD' })
    .then(r => { if (r.ok) cv.hidden = false; })
    .catch(() => {});
})();
