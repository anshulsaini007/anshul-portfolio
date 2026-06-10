// ===== API =====
const API = 'https://anshul-portfolio-4s0z.onrender.com/api';

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2500);
});

// ===== CURSOR =====
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  }, 80);
});
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('active'); follower.classList.add('active'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); follower.classList.remove('active'); });
});

// ===== UNIVERSE BACKGROUND =====
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
canvas.style.opacity = '0.4';

const stars = Array.from({ length: 250 }, () => ({
  x: Math.random() * canvas.width, y: Math.random() * canvas.height,
  r: Math.random() * 1.5 + 0.2, alpha: Math.random(),
  speed: Math.random() * 0.3 + 0.05, twinkle: Math.random() * 0.02 + 0.005
}));

const nebulas = Array.from({ length: 80 }, () => ({
  x: Math.random() * canvas.width, y: Math.random() * canvas.height,
  r: Math.random() * 120 + 40, alpha: Math.random() * 0.04 + 0.01,
  color: Math.random() > 0.5 ? '0,255,242' : '255,0,255',
  speedX: (Math.random() - 0.5) * 0.15, speedY: (Math.random() - 0.5) * 0.15
}));

const shootingStars = [];
function createShootingStar() {
  if (Math.random() > 0.97) {
    shootingStars.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height * 0.5,
      len: Math.random() * 120 + 60, speed: Math.random() * 8 + 4,
      alpha: 1, angle: Math.PI / 4
    });
  }
}

const codeParticles = Array.from({ length: 30 }, () => ({
  x: Math.random() * canvas.width, y: Math.random() * canvas.height,
  text: ['AI','ML','PY','{}','<>','01','DS','NN','SQL','C++','DATA','numpy','pandas'][Math.floor(Math.random() * 13)],
  alpha: Math.random() * 0.12 + 0.03, speed: Math.random() * 0.4 + 0.1,
  size: Math.random() * 10 + 8, color: Math.random() > 0.5 ? '0,255,242' : '255,0,255'
}));

function drawUniverse() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nebulas.forEach(n => {
    const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    grad.addColorStop(0, `rgba(${n.color},${n.alpha})`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    n.x += n.speedX; n.y += n.speedY;
    if (n.x < -n.r) n.x = canvas.width + n.r;
    if (n.x > canvas.width + n.r) n.x = -n.r;
    if (n.y < -n.r) n.y = canvas.height + n.r;
    if (n.y > canvas.height + n.r) n.y = -n.r;
  });
  stars.forEach(s => {
    s.alpha += s.twinkle;
    if (s.alpha > 1 || s.alpha < 0) s.twinkle *= -1;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${Math.abs(s.alpha)})`; ctx.fill();
    s.y += s.speed * 0.1;
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  });
  createShootingStar();
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ctx.beginPath(); ctx.moveTo(ss.x, ss.y);
    ctx.lineTo(ss.x - ss.len * Math.cos(ss.angle), ss.y - ss.len * Math.sin(ss.angle));
    const g = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.len * Math.cos(ss.angle), ss.y - ss.len * Math.sin(ss.angle));
    g.addColorStop(0, `rgba(0,255,242,${ss.alpha})`); g.addColorStop(1, 'transparent');
    ctx.strokeStyle = g; ctx.lineWidth = 1.5; ctx.stroke();
    ss.x += ss.speed; ss.y += ss.speed; ss.alpha -= 0.015;
    if (ss.alpha <= 0) shootingStars.splice(i, 1);
  }
  codeParticles.forEach(p => {
    ctx.font = `${p.size}px Share Tech Mono`;
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fillText(p.text, p.x, p.y);
    p.y -= p.speed;
    if (p.y < -20) { p.y = canvas.height + 20; p.x = Math.random() * canvas.width; }
  });
}
setInterval(drawUniverse, 30);
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== TYPEWRITER =====
const texts = ['AI/ML Engineer', 'Data Analyst', 'DSA Practitioner', 'Python Developer', 'Problem Solver', 'Tech Innovator'];
let tIdx = 0, cIdx = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');
function typeWriter() {
  const current = texts[tIdx];
  typeEl.textContent = isDeleting ? current.substring(0, cIdx - 1) : current.substring(0, cIdx + 1);
  isDeleting ? cIdx-- : cIdx++;
  if (!isDeleting && cIdx === current.length) setTimeout(() => isDeleting = true, 2000);
  else if (isDeleting && cIdx === 0) { isDeleting = false; tIdx = (tIdx + 1) % texts.length; }
  setTimeout(typeWriter, isDeleting ? 60 : 100);
}
setTimeout(typeWriter, 3000);

// ===== AOS =====
AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 100 });

// ===== COUNTERS =====
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = target === 9 ? '.27' : '+';
    let count = 0;
    const inc = target / 50;
    const timer = setInterval(() => {
      count += inc;
      if (count >= target) { el.textContent = target + suffix; clearInterval(timer); }
      else el.textContent = Math.floor(count) + suffix;
    }, 40);
  });
}

// ===== SKILL BARS =====
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const w = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = w; }, 100);
  });
}

// ===== OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === 'about') animateCounters();
      if (entry.target.id === 'skills') animateSkillBars();
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('#about, #skills').forEach(el => observer.observe(el));

// ===== PROJECT FILTER =====
function filterProjects(category) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    const cat = card.getAttribute('data-category');
    card.style.display = (category === 'All' || cat === category) ? 'block' : 'none';
  });
}

// ===== CONTACT FORM =====
async function sendMessage() {
  const btn = document.getElementById('send-btn');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !subject || !message) { alert('Please fill all fields!'); return; }
  btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;
  try {
    const res = await fetch(`${API}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    });
    const data = await res.json();
    if (data.status === 'success') {
      document.getElementById('contact-form').style.display = 'none';
      document.getElementById('form-success').style.display = 'block';
    } else {
      alert('Failed! Please try again.');
      btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
    }
  } catch (err) {
    alert('Server error. Please try again!');
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
  }
}

// ===== ACTIVE NAV =====
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--neon)' : '';
  });
});