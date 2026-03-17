// ── Scroll-triggered animations ──────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.feature-card, .step, .testimonial, .plan, .section-header'
).forEach((el) => observer.observe(el));

// ── Mobile nav toggle ──────────────────────
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

if (toggle) {
  toggle.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.cssText = open
      ? ''
      : 'display:flex;flex-direction:column;position:fixed;top:68px;left:0;right:0;background:var(--surface-2);padding:24px;gap:16px;border-bottom:1px solid var(--border);z-index:99';
    navCta.style.cssText = open
      ? ''
      : 'display:flex;flex-direction:column;position:fixed;top:calc(68px + 160px);left:0;right:0;background:var(--surface-2);padding:0 24px 24px;z-index:99';
  });
}

// ── Smooth close nav on link click ─────────
document.querySelectorAll('.nav-links a').forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.style.cssText = '';
    navCta.style.cssText = '';
  });
});

// ── Nav background on scroll ───────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.background =
    window.scrollY > 10
      ? 'rgba(13,13,20,0.95)'
      : 'rgba(13,13,20,0.8)';
}, { passive: true });
