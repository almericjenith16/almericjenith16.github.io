const PROJECTS = [
  {
    id: 'grc360',
    title: 'GRC360 — Enterprise GRC Platform',
    category: 'grc-defense',
    categoryLabel: 'GRC & Defense',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    summary:
      'AI-powered Enterprise Governance, Risk & Compliance Management System built with React, TypeScript, FastAPI, and PostgreSQL/SQLAlchemy.',
    repoUrl: 'https://github.com/almericjenith16/grc360',
    command: 'git clone https://github.com/almericjenith16/grc360.git\ncd grc360'
  },
  {
    id: 'phantomguard',
    title: 'PhantomGuard — CyberSentinel AI',
    category: 'grc-defense',
    categoryLabel: 'GRC & Defense',
    stack: ['Python', 'AI Cyber Defense', 'Security Automation'],
    summary:
      'CyberSentinel AI autonomous cyber defense platform engineered for intelligent threat monitoring and defensive automation.',
    repoUrl: 'https://github.com/almericjenith16/PhantomGuard',
    command: 'git clone https://github.com/almericjenith16/PhantomGuard.git\ncd PhantomGuard'
  },
  {
    id: 'investigator-x',
    title: 'INVESTIGATOR X — AI Investigation Platform',
    category: 'grc-defense',
    categoryLabel: 'GRC & Defense',
    stack: ['React', 'TypeScript', 'FastAPI', 'LangGraph', 'Ollama', 'pgvector'],
    summary:
      'Local-first multi-agent AI digital investigation & intelligence platform featuring Cytoscape.js graphs, ECharts telemetry, Polars, LangGraph, and pgvector.',
    repoUrl: 'https://github.com/almericjenith16/investigator-x',
    command: 'git clone https://github.com/almericjenith16/investigator-x.git\ncd investigator-x'
  },
  {
    id: 'soc-lab',
    title: 'Windows SOC Lab',
    category: 'grc-defense',
    categoryLabel: 'GRC & Defense',
    stack: ['Wazuh', 'Sysmon', 'PowerShell', 'Wireshark', 'CrowdSec'],
    summary:
      'Windows-only SOC lab environment combining Wazuh, Sysmon, Event Viewer, PowerShell, Atomic Red Team, Wireshark, and CrowdSec.',
    repoUrl: 'https://github.com/almericjenith16/soc-lab',
    command: 'git clone https://github.com/almericjenith16/soc-lab.git\ncd soc-lab'
  },
  {
    id: 'starkearth',
    title: 'StarkEarth — 3D Gesture Earth',
    category: 'interactive',
    categoryLabel: '3D & Vision',
    stack: ['TypeScript', '3D Particles', 'Hand Gestures'],
    summary:
      'Holographic golden-particle 3D Earth controlled in real time by hand gestures for spatial manipulation and visual telemetry.',
    repoUrl: 'https://github.com/almericjenith16/StarkEarth',
    command: 'git clone https://github.com/almericjenith16/StarkEarth.git\ncd StarkEarth\nnpm install && npm run dev'
  },
  {
    id: 'phishing-url-detector',
    title: 'Phishing URL Detector',
    category: 'detection',
    categoryLabel: 'Analysis & Auditing',
    stack: ['Python', 'URL Heuristics', 'Phishing Analysis'],
    summary:
      'Evaluates URLs in real time for insecure HTTP schemes, embedded @ symbols, excessive hyphens, and high-risk phishing keywords to classify links as safe or suspicious.',
    repoUrl: 'https://github.com/almericjenith16/phishing-url-detector',
    command: 'git clone https://github.com/almericjenith16/phishing-url-detector.git\ncd phishing-url-detector\npython phishing_detector.py'
  },
  {
    id: 'log-intrusion-detector',
    title: 'Log Audit & Brute-Force Analyzer',
    category: 'detection',
    categoryLabel: 'Analysis & Auditing',
    stack: ['Python', 'Log Analysis', 'Burst Detection'],
    summary:
      'Parses authentication logs to audit successful logins and detect time-window brute-force bursts (3 or more failures from the same user and IP within 60 seconds).',
    repoUrl: 'https://github.com/almericjenith16/log-intrusion-detector',
    command: 'git clone https://github.com/almericjenith16/log-intrusion-detector.git\ncd log-intrusion-detector\npython log_analyzer.py'
  },
  {
    id: 'secure-login-web',
    title: 'Secure Login Web Application',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Flask', 'SHA-256', 'HTML', 'CSS'],
    summary:
      'Flask authentication web app that hashes submitted credentials with SHA-256 via hashlib instead of storing plaintext passwords.',
    repoUrl: 'https://github.com/almericjenith16/secure-login-web',
    command: 'git clone https://github.com/almericjenith16/secure-login-web.git\ncd secure-login-web\npip install -r requirements.txt\npython app.py'
  },
  {
    id: 'otp-authentication-system',
    title: 'OTP Authentication System',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', '2FA / OTP', 'Time-Bound Auth'],
    summary:
      'Generates 6-digit one-time passwords with a strict 30-second verification window to protect login workflows against unauthorized access.',
    repoUrl: 'https://github.com/almericjenith16/otp-authentication-system',
    command: 'git clone https://github.com/almericjenith16/otp-authentication-system.git\ncd otp-authentication-system\npython otp_system.py'
  },
  {
    id: 'mini-port-scanner',
    title: 'Mini Port Scanner',
    category: 'network',
    categoryLabel: 'Network & Surface',
    stack: ['Python', 'Sockets', 'Port Scanning'],
    summary:
      'TCP port scanner using socket.connect_ex across a target host and custom port range to enumerate open ports and exposed network services.',
    repoUrl: 'https://github.com/almericjenith16/mini-port-scanner',
    command: 'git clone https://github.com/almericjenith16/mini-port-scanner.git\ncd mini-port-scanner\npython port_scanner.py'
  },
  {
    id: 'file-encryption-tool',
    title: 'File Encryption & Decryption Tool',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Shift Cipher', 'Encryption'],
    summary:
      'Command-line encryption and decryption utility transforming text payloads with a user-supplied numeric secret key.',
    repoUrl: 'https://github.com/almericjenith16/file-encryption-tool',
    command: 'git clone https://github.com/almericjenith16/file-encryption-tool.git\ncd file-encryption-tool\npython encryption_tool.py'
  },
  {
    id: 'login-attempt-limiter',
    title: 'Login Attempt Limiter',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Access Control', 'Account Lockout'],
    summary:
      'Authentication guard enforcing a 3-attempt threshold and locking accounts automatically after repeated failed credential checks.',
    repoUrl: 'https://github.com/almericjenith16/login-attempt-limiter',
    command: 'git clone https://github.com/almericjenith16/login-attempt-limiter.git\ncd login-attempt-limiter\npython login_limiter.py'
  },
  {
    id: 'password-reset-system',
    title: 'Password Reset System',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Verification Code', 'Account Recovery'],
    summary:
      'Password recovery workflow validating registered usernames and verifying a 4-digit reset code before permitting credential updates.',
    repoUrl: 'https://github.com/almericjenith16/password-reset-system',
    command: 'git clone https://github.com/almericjenith16/password-reset-system.git\ncd password-reset-system\npython password_reset.py'
  },
  {
    id: 'password-security-checker',
    title: 'Password Strength Checker',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Password Auditing', 'CLI'],
    summary:
      'CLI password auditor scoring length (8+ characters), uppercase, lowercase, numeric, and special character diversity into Weak, Medium, or Strong.',
    repoUrl: 'https://github.com/almericjenith16/password-security-checker',
    command: 'git clone https://github.com/almericjenith16/password-security-checker.git\ncd password-security-checker\npython password_checker.py'
  },
  {
    id: 'gui-password-checker',
    title: 'GUI Password Strength Checker',
    category: 'auth',
    categoryLabel: 'IAM & Auth',
    stack: ['Python', 'Tkinter', 'Desktop GUI'],
    summary:
      'Interactive Tkinter desktop GUI evaluating password complexity rules and displaying instant strength verdicts.',
    repoUrl: 'https://github.com/almericjenith16/gui-password-checker',
    command: 'git clone https://github.com/almericjenith16/gui-password-checker.git\ncd gui-password-checker\npython gui_password_checker.py'
  }
];

const grid = document.getElementById('projects-grid');
const countLabel = document.getElementById('project-count');
const searchInput = document.getElementById('project-search');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

const dialog = document.getElementById('project-dialog');
const dialogCategory = document.getElementById('dialog-category');
const dialogTitle = document.getElementById('dialog-title');
const dialogDesc = document.getElementById('dialog-desc');
const dialogTags = document.getElementById('dialog-tags');
const dialogCommand = document.getElementById('dialog-command');
const dialogRepoLink = document.getElementById('dialog-repo-link');

let activeFilter = 'all';
let searchTerm = '';

function renderProjects() {
  const query = searchTerm.trim().toLowerCase();
  const visible = PROJECTS.filter((project) => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    if (!matchesCategory) return false;
    if (!query) return true;
    const haystack = `${project.title} ${project.summary} ${project.stack.join(' ')}`.toLowerCase();
    return haystack.includes(query);
  });

  grid.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'card';
    empty.textContent = 'No projects match your search filter. Try clearing the search box.';
    grid.append(empty);
  } else {
    const fragment = document.createDocumentFragment();
    for (const project of visible) {
      const card = document.createElement('article');
      card.className = 'card project-card';

      const top = document.createElement('div');
      top.className = 'project-top';
      const title = document.createElement('h3');
      title.textContent = project.title;
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = project.categoryLabel;
      top.append(title, badge);

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.summary;

      const tags = document.createElement('ul');
      tags.className = 'tag-list';
      for (const item of project.stack) {
        const li = document.createElement('li');
        li.textContent = item;
        tags.append(li);
      }

      const actions = document.createElement('div');
      actions.className = 'project-actions';

      const repoLink = document.createElement('a');
      repoLink.className = 'btn btn-secondary btn-sm';
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = 'GitHub Repo ↗';

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'btn btn-outline btn-sm';
      previewBtn.textContent = 'Run & Details';
      previewBtn.addEventListener('click', () => openProjectDialog(project));

      actions.append(repoLink, previewBtn);
      card.append(top, desc, tags, actions);
      fragment.append(card);
    }
    grid.append(fragment);
  }

  countLabel.textContent = `Showing ${visible.length} of ${PROJECTS.length} projects`;
}

// Top-layer dialog entry/exit animation support
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element?.open) return;
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1000))
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  element.close();
}

function openProjectDialog(project) {
  dialog.removeAttribute('data-closing');
  dialogCategory.textContent = project.categoryLabel;
  dialogTitle.textContent = project.title;
  dialogDesc.textContent = project.summary;
  dialogCommand.textContent = project.command;
  dialogRepoLink.href = project.repoUrl;

  dialogTags.innerHTML = '';
  for (const tag of project.stack) {
    const li = document.createElement('li');
    li.textContent = tag;
    dialogTags.append(li);
  }

  dialog.showModal();
}

dialog?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(dialog);
});

dialog?.querySelectorAll('form[method="dialog"]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });
});

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    for (const other of filterButtons) {
      const selected = other === btn;
      other.classList.toggle('is-active', selected);
      other.setAttribute('aria-pressed', String(selected));
    }
    renderProjects();
  });
}

searchInput.addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderProjects();
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function syncThemeLabel() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  if (themeLabel) {
    themeLabel.textContent = current === 'dark' ? 'Light' : 'Dark';
  }
}
syncThemeLabel();

themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch {
    // ignore storage errors
  }
  syncThemeLabel();
});

// Print resume PDF
document.getElementById('print-resume')?.addEventListener('click', () => {
  window.print();
});

// Copy email
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('almericjenith@gmail.com');
    if (copyStatus) copyStatus.textContent = 'Copied almericjenith@gmail.com to clipboard.';
  } catch {
    if (copyStatus) copyStatus.textContent = 'Email: almericjenith@gmail.com';
  }
});

// Interactive Hero Spotlight + 3D Profile Card Tilt
function initSpotlight() {
  const stage = document.querySelector('.spotlight-stage');
  const tiltCard = document.querySelector('.tilt-card');
  if (!stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let rect = stage.getBoundingClientRect();
  const ro = new ResizeObserver(() => {
    rect = stage.getBoundingClientRect();
  });
  ro.observe(stage);

  stage.addEventListener('pointermove', (e) => {
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    stage.style.setProperty('--mouse-x', `${x.toFixed(2)}%`);
    stage.style.setProperty('--mouse-y', `${y.toFixed(2)}%`);
  });

  if (tiltCard) {
    tiltCard.addEventListener('pointermove', (e) => {
      const box = tiltCard.getBoundingClientRect();
      const nx = (e.clientX - box.left) / box.width - 0.5;
      const ny = (e.clientY - box.top) / box.height - 0.5;
      tiltCard.style.setProperty('--tilt-y', `${(nx * 7).toFixed(2)}deg`);
      tiltCard.style.setProperty('--tilt-x', `${(-ny * 7).toFixed(2)}deg`);
    });
    tiltCard.addEventListener('pointerleave', () => {
      tiltCard.style.setProperty('--tilt-y', '0deg');
      tiltCard.style.setProperty('--tilt-x', '0deg');
    });
  }
}

// Fallback for Scroll Progress Indicator when native scroll() timeline is unsupported
function initScrollProgressFallback() {
  const progress = document.getElementById('scroll-progress');
  if (!progress) return;
  if (CSS.supports('animation-timeline', 'scroll()') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}

// Fallback for Scroll-Driven Card Reveals when native view() timeline is unsupported
function initScrollRevealFallback() {
  if (
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  document.documentElement.classList.add('js-reveal-ready');
  const targets = document.querySelectorAll('.section-head, .flagship-card, .timeline-card, .record-card, .skill-card, .cert-card, .edu-card, .contact-panel, .interested-card');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 }
  );

  for (const el of targets) {
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.95) {
      el.classList.add('reveal-visible');
    } else {
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
  }
}

renderProjects();
initSpotlight();
initScrollProgressFallback();
initScrollRevealFallback();
