/* ═══════════════════════════════════════════
   ANUSHKA TINGARE PORTFOLIO — script.js
   ═══════════════════════════════════════════ */

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  rx += (mx - rx) * 0.10;
  ry += (my - ry) * 0.10;
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
  ring.style.transform   = `translate(${rx - 17}px, ${ry - 17}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .ach-card, .stat-box').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(2.4)';
    ring.style.opacity = '0';
    ring.style.transform += ' scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.opacity = '1';
  });
});

// ── NAVBAR SCROLL EFFECT ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU TOGGLE ──
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}
// Close on nav link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── SKILL BAR ANIMATION ──
const skillsSection = document.getElementById('skills');
const skillBarObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

if (skillsSection) skillBarObserver.observe(skillsSection);

// ── SMOOTH ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--rose)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

// ── STAGGER REVEAL CHILDREN ──
document.querySelectorAll('.skills-grid, .ach-grid, .projects-grid').forEach(grid => {
  const children = grid.querySelectorAll('.skill-card, .ach-card, .project-card');
  children.forEach((child, i) => {
    if (!child.style.transitionDelay) {
      child.style.transitionDelay = `${i * 0.1}s`;
    }
  });
});

// ── HERO PARALLAX ──
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroBg  = document.querySelector('.hero-bg');
  if (heroBg) heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
});

// ── TYPING ANIMATION FOR HERO TAGLINE WORDS ──
const roles = ['Web Developer', 'Engineer', 'Designer'];
let roleIdx = 0;
const badges = document.querySelectorAll('.role-badge');

setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  badges.forEach((b, i) => {
    b.style.opacity = '1';
    b.style.borderColor = i === roleIdx
      ? 'rgba(232,160,160,0.7)'
      : 'rgba(232,160,160,0.3)';
    b.style.background = i === roleIdx
      ? 'rgba(232,160,160,0.14)'
      : 'rgba(232,160,160,0.06)';
  });
}, 1800);

// ── SCROLL HINT HIDE ON SCROLL ──
const scrollHint = document.querySelector('.scroll-hint');
window.addEventListener('scroll', () => {
  if (scrollHint) {
    scrollHint.style.opacity = window.scrollY > 80 ? '0' : '1';
    scrollHint.style.transition = 'opacity 0.5s';
  }
}, { passive: true });

console.log('%c✨ Anushka Tingare Portfolio', 'color:#e8a0a0;font-size:18px;font-weight:bold;font-family:serif;');
console.log('%cBuilt with HTML · CSS · JavaScript', 'color:#7a7a7a;font-size:12px;');
