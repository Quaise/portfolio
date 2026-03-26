/**
 * QUAISE MALLICK PORTFOLIO – SCRIPT.JS
 * Particle canvas, typing effect, scroll animations,
 * cursor glow, skill bars, navbar, contact form
 */

// ──────────────────────────────────────────
// 1. CUSTOM CURSOR
// ──────────────────────────────────────────
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left  = mouseX + 'px';
  cursorDot.style.top   = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Scale ring on interactive elements
document.querySelectorAll('a, button, .btn, .skill-tag, .project-card, .cert-card, .achievement-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.transform  = 'translate(-50%,-50%) scale(2)';
    cursorRing.style.width  = '56px';
    cursorRing.style.height = '56px';
    cursorRing.style.borderColor = 'rgba(123,47,255,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.transform  = 'translate(-50%,-50%) scale(1)';
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(0,212,255,0.5)';
  });
});

// ──────────────────────────────────────────
// 2. PARTICLE / NEURAL CANVAS
// ──────────────────────────────────────────
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');

let W, H, particles;

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.size = Math.random() * 2 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.2;
    this.color = Math.random() > 0.5 ? '0,212,255' : '123,47,255';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

const PARTICLE_COUNT = 90;
particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

function drawConnections() {
  const MAX_DIST = 130;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MAX_DIST) {
        const alpha = (1 - dist / MAX_DIST) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Mouse pull effect
let mx = W / 2, my = H / 2;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  particles.forEach(p => {
    const dx = mx - p.x;
    const dy = my - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 100) {
      p.vx += dx * 0.0003;
      p.vy += dy * 0.0003;
      p.vx = Math.max(-1, Math.min(1, p.vx));
      p.vy = Math.max(-1, Math.min(1, p.vy));
    }
  });
});

// ──────────────────────────────────────────
// 3. TYPING EFFECT
// ──────────────────────────────────────────
const typingTexts = [
  'Building Intelligent Systems',
  'Computer Vision Projects',
  'Machine Learning Solutions',
  'NLP & Sentiment Analysis',
  'Full-Stack AI Applications',
];

let textIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
let typingEl   = document.getElementById('typingText');

function typeLoop() {
  const current = typingTexts[textIndex];
  if (isDeleting) {
    typingEl.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      textIndex  = (textIndex + 1) % typingTexts.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 35);
  } else {
    typingEl.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 2000);
      return;
    }
    setTimeout(typeLoop, 70);
  }
}
typeLoop();

// ──────────────────────────────────────────
// 4. NAVBAR – scroll + mobile hamburger
// ──────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans.forEach(s => s.style.background = navLinks.classList.contains('open') ? 'var(--purple)' : 'var(--cyan)');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const id = entry.target.getAttribute('id');
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ──────────────────────────────────────────
// 5. SCROLL REVEAL ANIMATIONS
// ──────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger siblings
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ──────────────────────────────────────────
// 6. SKILL BAR ANIMATION
// ──────────────────────────────────────────
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        const width = fill.dataset.width;
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => barObserver.observe(el));

// ──────────────────────────────────────────
// 7. CONTACT FORM
// ──────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '<span class="btn-glow"></span>Message Transmitted ✅';
  btn.style.background = 'linear-gradient(135deg, #00ffcc, #00d4ff)';
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = '';
    contactForm.reset();
  }, 3000);
});

// ──────────────────────────────────────────
// 8. BUTTON RIPPLE + GLOW on hover
// ──────────────────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty('--gx', x + '%');
    btn.style.setProperty('--gy', y + '%');
  });
});

// ──────────────────────────────────────────
// 9. GLOWING NEON COUNTER ANIMATION (stats)
// ──────────────────────────────────────────
function animateValue(el, start, end, duration, suffix = '') {
  let startTime = null;
  const step = timestamp => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (start + (end - start) * eased).toFixed(suffix === '%' ? 0 : 2) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cgpa = entry.target.querySelector('.stat-number:nth-child(1)');
      // Only animate if not already done
      if (entry.target.dataset.animated) return;
      entry.target.dataset.animated = 'true';
      const nums = entry.target.querySelectorAll('.stat-number');
      // CGPA stat
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) statsObserver.observe(aboutStats);

// ──────────────────────────────────────────
// 10. SMOOTH HOVER TILT on Project Cards
// ──────────────────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const rotY = ((x - cx) / cx) * 5;
    const rotX = -((y - cy) / cy) * 5;
    card.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ──────────────────────────────────────────
// 11. ACHIEVEMENT CARD 3D TILT
// ──────────────────────────────────────────
document.querySelectorAll('.achievement-card, .cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotY = ((x / rect.width)  - 0.5) * 8;
    const rotX = -((y / rect.height) - 0.5) * 8;
    card.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ──────────────────────────────────────────
// 12. ACTIVE NAV STYLE
// ──────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--cyan); } .nav-link.active::after { width: 100%; }`;
document.head.appendChild(style);

// ──────────────────────────────────────────
// 13. PAGE LOAD ENTRANCE
// ──────────────────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

console.log(
  '%c Quaise Mallick Portfolio %c Built with ❤️ + ☕ ',
  'background:#00d4ff;color:#050510;font-size:14px;font-weight:bold;padding:6px 12px;border-radius:4px 0 0 4px;',
  'background:#7b2fff;color:#fff;font-size:14px;padding:6px 12px;border-radius:0 4px 4px 0;'
);
