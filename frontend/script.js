// ===== API BASE URL =====
const API = 'https://tumhara-render-url.onrender.com/api';
// ===== CANVAS OPACITY FIX =====
document.getElementById('matrix-canvas').style.opacity = '1';

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2500);
});

// ===== CUSTOM CURSOR =====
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

document.querySelectorAll('a, button, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    follower.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    follower.classList.remove('active');
  });
});

// ===== UNIVERSE BACKGROUND =====
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Stars
const stars = Array.from({ length: 200 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5 + 0.2,
  alpha: Math.random(),
  speed: Math.random() * 0.3 + 0.05,
  twinkle: Math.random() * 0.02 + 0.005
}));

// Nebula particles
const nebulas = Array.from({ length: 80 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 120 + 40,
  alpha: Math.random() * 0.04 + 0.01,
  color: Math.random() > 0.5 ? '0,255,242' : '255,0,255',
  speedX: (Math.random() - 0.5) * 0.15,
  speedY: (Math.random() - 0.5) * 0.15
}));

// Shooting stars
const shootingStars = [];
function createShootingStar() {
  if (Math.random() > 0.97) {
    shootingStars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.5,
      len: Math.random() * 120 + 60,
      speed: Math.random() * 8 + 4,
      alpha: 1,
      angle: Math.PI / 4
    });
  }
}

// Floating code particles
const codeParticles = Array.from({ length: 25 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  text: ['AI', 'ML', 'PY', '{}', '<>', '01', 'DS', 'NN', 'SQL', 'C++'][Math.floor(Math.random() * 10)],
  alpha: Math.random() * 0.12 + 0.03,
  speed: Math.random() * 0.4 + 0.1,
  size: Math.random() * 10 + 8,
  color: Math.random() > 0.5 ? '0,255,242' : '255,0,255'
}));

function drawUniverse() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw nebulas
  nebulas.forEach(n => {
    const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    grad.addColorStop(0, `rgba(${n.color},${n.alpha})`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();
    n.x += n.speedX;
    n.y += n.speedY;
    if (n.x < -n.r) n.x = canvas.width + n.r;
    if (n.x > canvas.width + n.r) n.x = -n.r;
    if (n.y < -n.r) n.y = canvas.height + n.r;
    if (n.y > canvas.height + n.r) n.y = -n.r;
  });

  // Draw stars
  stars.forEach(s => {
    s.alpha += s.twinkle;
    if (s.alpha > 1 || s.alpha < 0) s.twinkle *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${Math.abs(s.alpha)})`;
    ctx.fill();
    s.y += s.speed * 0.1;
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  });

  // Draw shooting stars
  createShootingStar();
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ctx.beginPath();
    ctx.moveTo(ss.x, ss.y);
    ctx.lineTo(ss.x - ss.len * Math.cos(ss.angle), ss.y - ss.len * Math.sin(ss.angle));
    const grad = ctx.createLinearGradient(
      ss.x, ss.y,
      ss.x - ss.len * Math.cos(ss.angle),
      ss.y - ss.len * Math.sin(ss.angle)
    );
    grad.addColorStop(0, `rgba(0,255,242,${ss.alpha})`);
    grad.addColorStop(1, 'transparent');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ss.x += ss.speed;
    ss.y += ss.speed;
    ss.alpha -= 0.015;
    if (ss.alpha <= 0) shootingStars.splice(i, 1);
  }

  // Draw code particles
  codeParticles.forEach(p => {
    ctx.font = `${p.size}px Share Tech Mono`;
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fillText(p.text, p.x, p.y);
    p.y -= p.speed;
    p.alpha += Math.sin(Date.now() * 0.001) * 0.002;
    if (p.y < -20) {
      p.y = canvas.height + 20;
      p.x = Math.random() * canvas.width;
    }
  });
}

setInterval(drawUniverse, 30);

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== TYPEWRITER =====
const texts = [
  'AI/ML Engineer',
  'Data Analyst',
  'DSA Practitioner',
  'Python Developer',
  'Problem Solver',
  'Tech Innovator'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typeWriter() {
  const current = texts[textIndex];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typeEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
  }

  setTimeout(typeWriter, isDeleting ? 60 : 100);
}

setTimeout(typeWriter, 3000);

// ===== AOS INIT =====
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 100
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-count') === '9' ? '.27' : '+';
    let count = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(count) + suffix;
      }
    }, 40);
  });
}

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === 'about') animateCounters();
      if (entry.target.id === 'skills') animateSkillBars();
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('#about, #skills').forEach(el => observer.observe(el));

// ===== LOAD PROFILE =====
async function loadProfile() {
  try {
    const res = await fetch(`${API}/profile`);
    const data = await res.json();
    if (data.status === 'success') {
      document.getElementById('about-bio').textContent = data.data.bio;
    }
  } catch (err) {
    document.getElementById('about-bio').textContent =
      'Detail-oriented Computer Science student with strong foundations in Python, C++, SQL, and Data Structures. Skilled in AI/ML concepts and data-driven problem solving.';
  }
}

// ===== LOAD SKILLS =====
async function loadSkills() {
  try {
    const res = await fetch(`${API}/skills`);
    const data = await res.json();
    const container = document.getElementById('skills-container');
    container.innerHTML = '';

    const categoryIcons = {
      'Languages': 'fas fa-code',
      'Frontend': 'fas fa-palette',
      'Backend': 'fas fa-server',
      'Database': 'fas fa-database',
      'ML/AI': 'fas fa-brain',
      'Tools': 'fas fa-tools'
    };

    Object.entries(data.data).forEach(([category, skills], index) => {
      const card = document.createElement('div');
      card.className = 'skill-category';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', index * 100);
      card.innerHTML = `
        <h3><i class="${categoryIcons[category] || 'fas fa-star'}" style="margin-right:0.5rem"></i>${category}</h3>
        ${skills.map(skill => `
          <div class="skill-item">
            <div class="skill-info">
              <span>${skill.name}</span>
              <span>${skill.proficiency}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-fill" data-width="${skill.proficiency}"></div>
            </div>
          </div>
        `).join('')}
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error('Skills load error:', err);
  }
}

function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width + '%';
  });
}

// ===== LOAD PROJECTS =====
let allProjects = [];

async function loadProjects(filter = 'All') {
  try {
    const res = await fetch(`${API}/projects`);
    const data = await res.json();
    allProjects = data.data;
    renderProjects(filter);
  } catch (err) {
    console.error('Projects load error:', err);
  }
}

function renderProjects(filter) {
  const container = document.getElementById('projects-container');
  const filtered = filter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === filter);

  container.innerHTML = '';

  filtered.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', index * 100);
    card.innerHTML = `
      <span class="project-tag">${project.category}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-techs">
        ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
      <div class="project-links">
        ${project.githubLink ? `<a href="${project.githubLink}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : '<span style="color:var(--text-dim);font-size:0.85rem"><i class="fab fa-github"></i> Private</span>'}
        ${project.liveLink ? `<a href="${project.liveLink}" target="_blank"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
      </div>
    `;
    container.appendChild(card);
  });

  AOS.refresh();
}

// Filter Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.getAttribute('data-filter'));
  });
});

// ===== CONTACT FORM =====
async function sendMessage() {
  const btn = document.getElementById('send-btn');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !subject || !message) {
    alert('Please fill all fields!');
    return;
  }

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
      alert('Failed to send message. Please try again!');
      btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
    }
  } catch (err) {
    alert('Server error. Please try again!');
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
  }
}

// ===== ACTIVE NAV LINK =====
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--neon)';
    }
  });
});

// ===== INIT =====
loadProfile();
loadSkills();
loadProjects();