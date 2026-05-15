// A2Nova — Header interactions

const header = document.querySelector('.site-header');
const hamburger = document.querySelector('.hamburger');

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = header.classList.toggle('menu-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.querySelector('.mobile-menu').setAttribute('aria-hidden', !isOpen);
  });
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!header.contains(e.target)) {
    header.classList.remove('menu-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', false);
  }
});

// Elevate header on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 0.5rem 2rem rgba(0,0,0,0.5)';
    header.style.background = 'rgba(8, 15, 36, 0.97)';
  } else {
    header.style.boxShadow = 'none';
    header.style.background = 'rgba(8, 15, 36, 0.88)';
  }
}, { passive: true });
