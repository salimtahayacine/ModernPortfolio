// ── Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
  ring.style.left = rx - 18 + 'px';
  ring.style.top = ry - 18 + 'px';
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.marginTop = '-12px'; ring.style.marginLeft = '-12px'; });
  el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.marginTop = '0'; ring.style.marginLeft = '0'; });
});

// ── Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
reveals.forEach(r => io.observe(r));

// ── Counter animation
const counters = document.querySelectorAll('.stat-num[data-count]');
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    let cur = 0;
    const step = target / 40;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + (target >= 10 ? '+' : '');
      if (cur >= target) clearInterval(t);
    }, 30);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

// ── Tech wheel
const techs = ['HTML/CSS', 'JavaScript', 'React Native', 'Java', 'Spring Boot', 'SQL Server', 'PostgreSQL', 'WordPress', 'Git', 'Android'];
const wheel = document.querySelector('.tech-wheel');
const center = wheel.querySelector('.tech-center');
const r = 150;
techs.forEach((t, i) => {
  const angle = (i / techs.length) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(angle) * r;
  const y = Math.sin(angle) * r;
  const pill = document.createElement('div');
  pill.className = 'tech-pill';
  pill.textContent = t;
  pill.style.left = `calc(50% + ${x}px - 45px)`;
  pill.style.top = `calc(50% + ${y}px - 16px)`;
  wheel.appendChild(pill);
});

// ── Skill bar fill on intersect
const bars = document.querySelectorAll('.skill-fill');
const bio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const w = e.target.style.getPropertyValue('--w') || '0.9';
      e.target.style.animation = 'none';
      e.target.offsetHeight;
      e.target.style.animation = '';
      e.target.style.transform = `scaleX(${w})`;
      e.target.style.transition = 'transform 1.2s cubic-bezier(.4,0,.2,1)';
      bio.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
bars.forEach(b => { b.style.transform = 'scaleX(0)'; bio.observe(b); });

// ── Active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  navLinks.forEach(a => { a.style.color = a.getAttribute('href') === '#' + current ? 'var(--neon)' : ''; });
}, { passive: true });

// ── Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const iconSun = themeToggle.querySelector('.icon-sun');
const iconMoon = themeToggle.querySelector('.icon-moon');

const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  iconSun.style.display = 'none';
  iconMoon.style.display = 'block';
}

themeToggle.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'light') {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
    iconSun.style.display = 'block';
    iconMoon.style.display = 'none';
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    iconSun.style.display = 'none';
    iconMoon.style.display = 'block';
  }
});
