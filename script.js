const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.hidden = true;
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  mobileMenu.hidden = expanded;
});
document.querySelector('.site-nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(max-width: 600px)').addEventListener('change', (event) => {
  if (!event.matches) closeMenu();
});

const notice = document.querySelector('.placeholder-notice');
function updateNotice() {
  const count = document.querySelectorAll('.placeholder').length;
  notice.textContent = count ? `This page contains ${count} unfilled placeholders. Do not publish.` : '';
  notice.hidden = count === 0;
}

document.querySelectorAll('.case-photo').forEach((photo) => {
  function showPlaceholder() {
    if (!photo.isConnected) return;
    const block = document.createElement('div');
    block.className = 'placeholder image-placeholder';
    block.textContent = `[[PHOTO: ${photo.getAttribute('src')} — ${photo.dataset.suggestion}]]`;
    photo.replaceWith(block);
    updateNotice();
  }
  photo.addEventListener('error', showPlaceholder, { once: true });
  const probe = new Image();
  probe.addEventListener('error', showPlaceholder, { once: true });
  probe.src = photo.getAttribute('src');
  if (photo.complete && photo.naturalWidth === 0) showPlaceholder();
});
updateNotice();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const chartObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.3) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.chart-grid').forEach((grid) => {
    grid.classList.add('charts-ready');
    chartObserver.observe(grid);
  });
}

function openHashDetails() {
  let id;
  try { id = decodeURIComponent(window.location.hash.slice(1)); }
  catch { return; }
  const target = document.getElementById(id);
  let details = target?.closest('details');
  while (details) {
    details.open = true;
    details = details.parentElement?.closest('details');
  }
}
openHashDetails();
window.addEventListener('hashchange', openHashDetails);
