/* =============================================
   MUSKAN MADDHESHIYA PORTFOLIO — script.js
   Dynamic Animations + Interactions Engine
   ============================================= */

'use strict';

// ===== PARTICLE SYSTEM =====
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;
  let mouse = { x: -999, y: -999 };

  const PARTICLE_COUNT = 90;
  const MAX_DIST = 120;
  const COLORS = ['rgba(0,242,254,', 'rgba(121,40,202,', 'rgba(224,64,251,'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.r = Math.random() * 2 + 0.5;
      this.opacity = Math.random() * 0.5 + 0.15;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      // Mouse repulsion
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        this.x += (dx / dist) * 1.5;
        this.y += (dy / dist) * 1.5;
      }
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.opacity + ')';
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,242,254,${(1 - d / MAX_DIST) * 0.15})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  init();
  animate();
})();

// ===== CUSTOM CURSOR =====
(function initCursor() {
  const cursor = document.getElementById('cursor-glow');
  let cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    cx = e.clientX; cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  });
})();

// ===== TYPED HERO TEXT =====
(function initTyped() {
  const el = document.getElementById('typed-role');
  const roles = [
    'C++ & DSA Engineer',
    'Full-Stack Developer',
    'AI Automation Builder',
    'Problem Solver',
    'SDE Intern Seeker ✨',
  ];
  let ri = 0, ci = 0, deleting = false;

  function type() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(type, 2200); return; }
      setTimeout(type, 70);
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      setTimeout(type, 40);
    }
  }
  setTimeout(type, 800);
})();

// ===== HERO CODE ANIMATION =====
(function initHeroCode() {
  const el = document.getElementById('hero-code-anim');
  const lines = [
    '<span style="color:#7928ca">class</span> <span style="color:#00f2fe">Developer</span> {',
    '  <span style="color:#4a9eff">string</span> name = <span style="color:#00e676">"Muskan Maddheshiya"</span>;',
    '  <span style="color:#4a9eff">string</span> degree = <span style="color:#00e676">"B.Tech CSE (2025-2029)"</span>;',
    '  <span style="color:#4a9eff">vector</span>&lt;<span style="color:#4a9eff">string</span>&gt; skills = {',
    '    <span style="color:#00e676">"C++ DSA"</span>, <span style="color:#00e676">"Full-Stack"</span>,',
    '    <span style="color:#00e676">"AI Automation"</span>, <span style="color:#00e676">"OOP"</span>',
    '  };',
    '',
    '  <span style="color:#4a9eff">auto</span> <span style="color:#00f2fe">getImpact</span>() {',
    '    <span style="color:#7928ca">return</span> <span style="color:#4a5568">// </span><span style="color:#f7971e">35% memory ↓</span>',
    '           <span style="color:#4a5568">// </span><span style="color:#f7971e">40% productivity ↑</span>',
    '           <span style="color:#4a5568">// </span><span style="color:#f7971e">50+ algorithms ✓</span>;',
    '  }',
    '};',
    '',
    '<span style="color:#4a5568">// Open for SDE Internships 🚀</span>',
  ];

  let i = 0;
  function addLine() {
    if (i >= lines.length) return;
    const div = document.createElement('div');
    div.innerHTML = lines[i];
    div.style.opacity = '0';
    div.style.transform = 'translateX(-8px)';
    div.style.transition = 'all 0.3s ease';
    el.appendChild(div);
    setTimeout(() => { div.style.opacity = '1'; div.style.transform = 'translateX(0)'; }, 30);
    i++;
    setTimeout(addLine, 180);
  }
  setTimeout(addLine, 400);
})();

// ===== NAVBAR =====
(function initNavbar() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => observer.observe(s));
})();

// ===== SCROLL REVEAL =====
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i * 0.08) + 's';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ===== COUNTER ANIMATION =====
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = target / 55;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current);
          if (current >= target) clearInterval(timer);
        }, 22);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
})();

// ===== PROFICIENCY BAR ANIMATION =====
(function initBars() {
  const bars = document.querySelectorAll('.bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
})();

// ===== SKILLS GRID =====
(function initSkills() {
  const grid = document.getElementById('skills-grid');
  SKILLS_DATA.forEach(skill => {
    const span = document.createElement('span');
    span.className = 'skill-tag';
    span.textContent = skill.name;
    span.dataset.category = skill.category;
    grid.appendChild(span);
  });

  document.querySelectorAll('.skill-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.skill-filters .filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      document.querySelectorAll('.skill-tag').forEach(tag => {
        const match = filter === 'all' || tag.dataset.category === filter;
        if (match) {
          tag.classList.remove('hidden');
        } else {
          tag.classList.add('hidden');
        }
      });
    });
  });
})();

// ===== PROJECTS GRID =====
(function initProjects() {
  const grid = document.getElementById('projects-grid');
  PROJECTS_DATA.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.category = p.category;
    card.innerHTML = `
      <div class="project-header">
        <span class="project-icon">${p.icon}</span>
        <div class="project-links">
          <a href="${p.github}" class="project-link" onclick="event.stopPropagation()">GitHub</a>
          <span class="project-link" onclick="event.stopPropagation();openProjectModal('${p.id}')">Details</span>
        </div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.shortDesc}</p>
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>`;
    card.addEventListener('click', () => openProjectModal(p.id));
    grid.appendChild(card);
  });

  document.querySelectorAll('.project-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.project-filters .filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
        if (match) {
          card.style.display = '';
          requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = ''; });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 350);
        }
      });
    });
  });
})();

// ===== CERTIFICATIONS =====
(function initCerts() {
  const container = document.getElementById('certs-container');
  CERTS_DATA.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'cert-card glass-card reveal';
    card.innerHTML = `
      <span class="cert-icon">${cert.icon}</span>
      <div>
        <div class="cert-name">${cert.name}</div>
        <div class="cert-org">${cert.org}</div>
      </div>
      <span class="cert-badge">${cert.badge}</span>`;
    container.appendChild(card);
  });
  // Re-observe newly added reveal elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  container.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ===== PROJECT MODAL =====
function openProjectModal(id) {
  const p = PROJECTS_DATA.find(x => x.id === id);
  if (!p) return;
  const content = document.getElementById('project-modal-content');
  content.innerHTML = `
    <div class="pm-header">
      <span class="pm-icon">${p.icon}</span>
      <div>
        <div class="pm-title gradient-text">${p.title}</div>
        <div class="pm-subtitle">${p.shortDesc}</div>
      </div>
    </div>
    <div class="pm-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    <div class="pm-section">
      <h4>Key Highlights</h4>
      <ul>${p.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
    </div>
    <div class="pm-section">
      <h4>Code Snippet</h4>
      <div class="pm-code"><pre>${p.code}</pre></div>
    </div>
    <div class="pm-section">
      <h4>Impact Metrics</h4>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        ${p.metrics.map(m => `<span class="tag" style="font-size:0.8rem;padding:6px 14px;">${m}</span>`).join('')}
      </div>
    </div>`;
  openModal('project-modal');
}

// ===== RESUME MODAL =====
function openResumeModal(e) {
  e.preventDefault();
  openModal('resume-modal');
}

// ===== MODAL HELPERS =====
function openModal(id) {
  const m = document.getElementById(id);
  m.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('project-modal');
    closeModal('resume-modal');
  }
});

// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text, el) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✅ Copied: ${text}`);
    const hint = el.querySelector('.copy-hint');
    if (hint) { hint.textContent = 'Copied!'; setTimeout(() => hint.textContent = 'Click to copy', 2000); }
  }).catch(() => showToast('❌ Could not copy. Please copy manually.'));
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-btn-text');
  const success = document.getElementById('form-success');
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    success.style.display = 'block';
    e.target.reset();
    setTimeout(() => { btn.textContent = 'Send Message'; success.style.display = 'none'; }, 5000);
  }, 1400);
}

// ===== INTERACTIVE TERMINAL =====
(function initTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');

  // Initialize with help output
  appendResult('help', getHelpOutput());

  const COMMANDS = {
    help: getHelpOutput,
    whoami: () => `<p class="t-success">Muskan Maddheshiya</p>
      <p><span class="t-key">Role    :</span> <span class="t-val">B.Tech CSE Student & SDE Aspirant</span></p>
      <p><span class="t-key">College :</span> <span class="t-val">ABES Engineering College, Ghaziabad (2025-2029)</span></p>
      <p><span class="t-key">Focus   :</span> <span class="t-val">C++, Python, DSA, Full-Stack Web Development</span></p>
      <p><span class="t-key">Status  :</span> <span class="t-success">🟢 Seeking SDE Internship Opportunities</span></p>`,

    skills: () => `<p class="t-heading">── TECHNICAL SKILLS ──────────────────</p>
      <p><span class="t-key">Languages  :</span> <span class="t-val">C++, Python, JavaScript, HTML5, CSS3, SQL</span></p>
      <p><span class="t-key">Core CS    :</span> <span class="t-val">Data Structures & Algorithms (DSA), OOP, Complexity Optimization</span></p>
      <p><span class="t-key">Web Stack  :</span> <span class="t-val">Responsive Web Design, Git, GitHub, VS Code, REST APIs, Web Fundamentals</span></p>
      <p><span class="t-key">AI & Tools :</span> <span class="t-val">Google AI Essentials, Microsoft 365 Copilot, Code Refactoring, Automated Debugging</span></p>`,

    projects: () => {
      let out = `<p class="t-heading">── FEATURED PROJECTS ─────────────────</p>`;
      PROJECTS_DATA.forEach((p, i) => {
        out += `<p><span class="t-key">[${i + 1}] ${p.icon} ${p.title}</span></p>
        <p style="padding-left:24px;color:#4a6080">${p.shortDesc.slice(0, 80)}...</p>`;
      });
      out += `<p class="t-warn">→ Click any project card above for full details</p>`;
      return out;
    },

    contact: () => `<p class="t-heading">── CONTACT INFO ──────────────────────</p>
      <p><span class="t-key">Email    :</span> <span class="t-val">muskanmaddheshiya03@gmail.com</span></p>
      <p><span class="t-key">Phone    :</span> <span class="t-val">+91-9214573890</span></p>
      <p><span class="t-key">Location :</span> <span class="t-val">Ghaziabad, Uttar Pradesh, India</span></p>
      <p class="t-success">→ Scroll to the Contact section to send a message!</p>`,

    education: () => `<p class="t-heading">── EDUCATION ─────────────────────────</p>
      <p><span class="t-key">Degree  :</span> <span class="t-val">B.Tech Computer Science & Engineering</span></p>
      <p><span class="t-key">College :</span> <span class="t-val">ABES Engineering College, Ghaziabad</span></p>
      <p><span class="t-key">Year    :</span> <span class="t-val">2025 – 2029</span></p>`,

    certs: () => {
      let out = `<p class="t-heading">── CERTIFICATIONS ────────────────────</p>`;
      CERTS_DATA.forEach(c => {
        out += `<p>${c.icon} <span class="t-key">${c.name}</span> — <span class="t-val">${c.org}</span> <span class="t-success">${c.badge}</span></p>`;
      });
      return out;
    },

    'dsa-demo': () => `<p class="t-heading">── DSA COMPLEXITY ANALYSIS ───────────</p>
      <p><span class="t-key">C++ Algorithmic Suite :</span> Optimized from <span class="t-warn">O(N²)</span> to <span class="t-success">O(N log N)</span> runtime complexity</p>
      <p><span class="t-key">Memory Optimization   :</span> Reduced memory overhead by <span class="t-success">35%</span> using custom memory allocations</p>
      <p><span class="t-key">Nykaa Cart State      :</span> Real-time client-side updates under <span class="t-success">50ms</span> interaction latency</p>
      <p><span class="t-key">Local server To-Do    :</span> CRUD processing time under <span class="t-success">100ms</span> response latency</p>
      <p class="t-success">→ All project details match Muskan's verified SDE credentials</p>`,

    clear: () => { clearTerminal(); return null; },

    ls: () => `<p><span class="t-key">about.md    skills.json    projects/    certs/    contact.html</span></p>`,

    echo: (args) => args.length ? `<p class="t-val">${args.join(' ')}</p>` : `<p class="t-warn">Usage: echo &lt;message&gt;</p>`,

    date: () => `<p class="t-val">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>`,

    motto: () => `<p class="t-success" style="font-style:italic;">"Code with purpose. Optimize with precision. Build with passion."</p><p class="t-val" style="margin-top:4px">— Muskan Maddheshiya</p>`,
  };

  function getHelpOutput() {
    return `<p class="t-heading">── AVAILABLE COMMANDS ────────────────</p>
      <p><span class="t-key">whoami      </span>  Who is Muskan?</p>
      <p><span class="t-key">skills      </span>  View technical skillset</p>
      <p><span class="t-key">projects    </span>  List all projects</p>
      <p><span class="t-key">contact     </span>  Get contact information</p>
      <p><span class="t-key">education   </span>  Academic background</p>
      <p><span class="t-key">certs       </span>  View certifications</p>
      <p><span class="t-key">dsa-demo    </span>  DSA complexity showcase</p>
      <p><span class="t-key">motto       </span>  Engineering philosophy</p>
      <p><span class="t-key">ls          </span>  List portfolio files</p>
      <p><span class="t-key">date        </span>  Current time (IST)</p>
      <p><span class="t-key">echo [msg]  </span>  Echo a message</p>
      <p><span class="t-key">clear       </span>  Clear terminal</p>`;
  }

  let cmdHistory = [];
  let historyIdx = -1;

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const raw = input.value.trim();
      if (!raw) return;
      cmdHistory.unshift(raw);
      historyIdx = -1;

      // Print the command
      const lineEl = document.createElement('p');
      lineEl.className = 'term-line';
      lineEl.innerHTML = `<span class="term-prompt">muskan@portfolio:~$</span> <span class="term-cmd">${escHtml(raw)}</span>`;
      output.appendChild(lineEl);

      const [cmd, ...args] = raw.toLowerCase().split(' ');
      const handler = COMMANDS[cmd];
      let result;
      if (handler) {
        result = handler(args);
      } else {
        result = `<p class="t-warn">Command not found: <span class="t-key">${escHtml(raw)}</span>. Type <span class="t-key">help</span> for available commands.</p>`;
      }

      if (result !== null && result !== undefined) {
        appendResult(null, result);
      }

      input.value = '';
      scrollToBottom();
    } else if (e.key === 'ArrowUp') {
      historyIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      input.value = cmdHistory[historyIdx] || '';
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      historyIdx = Math.max(historyIdx - 1, -1);
      input.value = historyIdx >= 0 ? cmdHistory[historyIdx] : '';
      e.preventDefault();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.value.toLowerCase();
      const match = Object.keys(COMMANDS).find(k => k.startsWith(partial));
      if (match) input.value = match;
    }
  });

  function appendResult(cmd, html) {
    const div = document.createElement('div');
    div.className = 'term-result';
    div.innerHTML = html;
    output.appendChild(div);
    scrollToBottom();
  }

  function scrollToBottom() {
    output.scrollTop = output.scrollHeight;
  }

  function escHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Click terminal area to focus input
  document.querySelector('.terminal-window').addEventListener('click', () => input.focus());
})();

// ===== CLEAR TERMINAL =====
function clearTerminal() {
  const output = document.getElementById('terminal-output');
  output.innerHTML = '';
}

// ===== STAGGERED CARD ANIMATIONS =====
(function staggerCards() {
  const groups = [
    { selector: '.about-card', delay: 0.1 },
    { selector: '.project-card', delay: 0.08 },
    { selector: '.stat-card', delay: 0.07 },
  ];
  groups.forEach(({ selector, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.animationDelay = (i * delay) + 's';
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.6s ${i * delay}s cubic-bezier(0.4,0,0.2,1), transform 0.6s ${i * delay}s cubic-bezier(0.4,0,0.2,1)`;

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      observer.observe(el);
    });
  });
})();

// ===== SMOOTH PARALLAX ON SCROLL =====
(function initParallax() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero-content');
    if (hero) hero.style.transform = `translateY(${scrollY * 0.08}px)`;
  });
})();

// ===== GLASSMORPHISM TILT ON HOVER =====
(function initTilt() {
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-4px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
