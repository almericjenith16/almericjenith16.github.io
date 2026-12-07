const PROJECTS = [
  {
    id: 'phishing-url-detector',
    title: 'Phishing URL Detector',
    category: 'detection',
    categoryLabel: 'Detection & Analysis',
    stack: ['Python', 'URL Heuristics', 'Phishing Analysis'],
    summary:
      'Evaluates URLs in real time for insecure HTTP schemes, embedded @ symbols, excessive hyphens, and high-risk phishing keywords to classify links as safe or suspicious.',
    repoUrl: 'https://github.com/almericjenith16/phishing-url-detector',
    command:
      'git clone https://github.com/almericjenith16/phishing-url-detector.git\ncd phishing-url-detector\npython phishing_detector.py'
  },
  {
    id: 'log-intrusion-detector',
    title: 'Log Intrusion Detector',
    category: 'detection',
    categoryLabel: 'Detection & Analysis',
    stack: ['Python', 'Log Analysis', 'Brute-Force Detection'],
    summary:
      'Parses authentication logs to audit successful logins and detect time-window brute-force attacks (3 or more failures from the same user and IP within 60 seconds).',
    repoUrl: 'https://github.com/almericjenith16/log-intrusion-detector',
    command:
      'git clone https://github.com/almericjenith16/log-intrusion-detector.git\ncd log-intrusion-detector\npython log_analyzer.py'
  },
  {
    id: 'secure-login-web',
    title: 'Secure Login Web Application',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Flask', 'SHA-256', 'HTML', 'CSS'],
    summary:
      'Flask authentication web app that hashes submitted credentials with SHA-256 via hashlib instead of storing plaintext passwords.',
    repoUrl: 'https://github.com/almericjenith16/secure-login-web',
    command:
      'git clone https://github.com/almericjenith16/secure-login-web.git\ncd secure-login-web\npip install -r requirements.txt\npython app.py'
  },
  {
    id: 'otp-authentication-system',
    title: 'OTP Authentication System',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', '2FA / OTP', 'Time-Bound Auth'],
    summary:
      'Generates 6-digit one-time passwords with a strict 30-second verification window to protect login workflows against unauthorized access.',
    repoUrl: 'https://github.com/almericjenith16/otp-authentication-system',
    command:
      'git clone https://github.com/almericjenith16/otp-authentication-system.git\ncd otp-authentication-system\npython otp_system.py'
  },
  {
    id: 'mini-port-scanner',
    title: 'Mini Port Scanner',
    category: 'network',
    categoryLabel: 'Network & Recon',
    stack: ['Python', 'Sockets', 'Port Scanning'],
    summary:
      'TCP port scanner using socket.connect_ex across a target host and custom port range to enumerate open ports and exposed network surface.',
    repoUrl: 'https://github.com/almericjenith16/mini-port-scanner',
    command:
      'git clone https://github.com/almericjenith16/mini-port-scanner.git\ncd mini-port-scanner\npython port_scanner.py'
  },
  {
    id: 'file-encryption-tool',
    title: 'File Encryption & Decryption Tool',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Shift Cipher', 'Encryption'],
    summary:
      'Command-line encryption and decryption utility transforming text payloads with a user-supplied numeric secret key.',
    repoUrl: 'https://github.com/almericjenith16/file-encryption-tool',
    command:
      'git clone https://github.com/almericjenith16/file-encryption-tool.git\ncd file-encryption-tool\npython encryption_tool.py'
  },
  {
    id: 'login-attempt-limiter',
    title: 'Login Attempt Limiter',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Brute-Force Defense', 'Account Lockout'],
    summary:
      'Authentication guard enforcing a 3-attempt threshold and locking accounts automatically after repeated failed credential checks.',
    repoUrl: 'https://github.com/almericjenith16/login-attempt-limiter',
    command:
      'git clone https://github.com/almericjenith16/login-attempt-limiter.git\ncd login-attempt-limiter\npython login_limiter.py'
  },
  {
    id: 'password-reset-system',
    title: 'Password Reset System',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Verification Code', 'Account Recovery'],
    summary:
      'Password recovery workflow validating registered usernames and verifying a 4-digit reset code before permitting credential updates.',
    repoUrl: 'https://github.com/almericjenith16/password-reset-system',
    command:
      'git clone https://github.com/almericjenith16/password-reset-system.git\ncd password-reset-system\npython password_reset.py'
  },
  {
    id: 'password-security-checker',
    title: 'Password Strength Checker',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Password Auditing', 'CLI'],
    summary:
      'CLI password auditor scoring length (8+ characters), uppercase, lowercase, numeric, and special character diversity into Weak, Medium, or Strong.',
    repoUrl: 'https://github.com/almericjenith16/password-security-checker',
    command:
      'git clone https://github.com/almericjenith16/password-security-checker.git\ncd password-security-checker\npython password_checker.py'
  },
  {
    id: 'gui-password-checker',
    title: 'GUI Password Strength Checker',
    category: 'auth',
    categoryLabel: 'Auth & Cryptography',
    stack: ['Python', 'Tkinter', 'Desktop GUI'],
    summary:
      'Interactive Tkinter desktop GUI evaluating password complexity rules and displaying instant strength verdicts.',
    repoUrl: 'https://github.com/almericjenith16/gui-password-checker',
    command:
      'git clone https://github.com/almericjenith16/gui-password-checker.git\ncd gui-password-checker\npython gui_password_checker.py'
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
const copyCmdBtn = document.getElementById('copy-cmd');
const copyCmdStatus = document.getElementById('copy-cmd-status');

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
    empty.className = 'card cyber-corners';
    empty.textContent = 'No projects match your search filter. Try clearing the search box.';
    grid.append(empty);
  } else {
    const fragment = document.createDocumentFragment();
    for (const project of visible) {
      const card = document.createElement('article');
      card.className = 'card project-card cyber-corners';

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
      previewBtn.textContent = 'Inspect & Run';
      previewBtn.addEventListener('click', () => openProjectDialog(project));

      actions.append(repoLink, previewBtn);
      card.append(top, desc, tags, actions);
      fragment.append(card);
    }
    grid.append(fragment);
  }

  countLabel.textContent = `Showing ${visible.length} of ${PROJECTS.length} security tools`;
}

// Top-layer dialog entry/exit fallback for browsers lacking discrete display/overlay transitions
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
  if (copyCmdStatus) copyCmdStatus.textContent = '';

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

copyCmdBtn?.addEventListener('click', async () => {
  const cmd = dialogCommand?.textContent || '';
  if (!cmd) return;
  try {
    await navigator.clipboard.writeText(cmd);
    if (copyCmdStatus) copyCmdStatus.textContent = 'Commands copied to clipboard.';
  } catch {
    if (copyCmdStatus) copyCmdStatus.textContent = 'Copy failed — select commands manually.';
  }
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

searchInput?.addEventListener('input', (event) => {
  searchTerm = event.target.value;
  renderProjects();
});

// Interactive Cyber Terminal
const terminalOutput = document.getElementById('terminal-output');
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalChips = Array.from(document.querySelectorAll('.chip-btn'));

const TERMINAL_COMMANDS = {
  help: 'Commands: whoami | ctf | skills | tools | edu | contact | clear',
  whoami: 'Almeric Jenith I (@almericjenith16) — B.E. ECE 2028 @ SIET (CGPA 7.6), Coimbatore, IN.',
  ctf: '1st TomCTF | 1st Aura CTF (+Internship) | 4th Dooms CTF | 5th Axio CTF 2026 | Finalist Null Origin & Lunar CTF.',
  skills: 'Domains: NetSec, AppSec, Recon | Tools: Burp Suite, Wireshark, Nmap, Kali | Code: Python, Java, Flask.',
  tools: '10 Public Repos: Phishing URL Detector, Log Intrusion Detector, Secure Login (SHA-256), OTP 2FA, Mini Port Scanner +5 more.',
  edu: 'B.E. ECE (2028) CGPA 7.6 | HSC 86% | SSLC 78% | Certs: Java (CSC Academy), NCC C Certificate.',
  contact: 'Email: almericjenith@gmail.com | Phone: +91 9363533361 | GitHub: /almericjenith16'
};

function runTerminalCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd || !terminalOutput) return;

  if (cmd === 'clear') {
    terminalOutput.innerHTML = '';
    return;
  }

  const line = document.createElement('p');
  line.className = 'term-line';
  const prompt = document.createElement('span');
  prompt.className = 'term-prompt';
  prompt.textContent = '$';
  line.append(prompt, ` ${rawCmd.trim()}`);

  const res = document.createElement('p');
  res.className = 'term-res';
  res.textContent =
    TERMINAL_COMMANDS[cmd] ||
    `Unknown command "${cmd}". Type "help" for available commands.`;

  terminalOutput.append(line, res);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    runTerminalCommand(chip.dataset.cmd || '');
  });
});

terminalForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!terminalInput) return;
  runTerminalCommand(terminalInput.value);
  terminalInput.value = '';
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
  localStorage.setItem('portfolio-theme', next);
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

// Scroll Progress Fallback for browsers without animation-timeline: scroll()
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!CSS.supports('animation-timeline', 'scroll()') && !motionQuery.matches) {
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progress.style.transform = `scaleX(${ratio})`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
}

// Ambient Red-Black Cyber Constellation Canvas with Pause FX control (WCAG 2.2.2)
const canvas = document.getElementById('cyber-canvas');
const fxToggle = document.getElementById('fx-toggle');
const ctx = canvas?.getContext?.('2d');
let fxPaused = motionQuery.matches || localStorage.getItem('portfolio-fx') === 'paused';
let animFrameId = null;
let nodes = [];

function syncFxState() {
  document.documentElement.setAttribute('data-fx', fxPaused ? 'paused' : 'active');
  if (fxToggle) {
    fxToggle.textContent = fxPaused ? 'Resume FX' : 'Pause FX';
  }
}

function resizeCanvas() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(36, Math.max(16, Math.floor(window.innerWidth / 45)));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 1
  }));
}

function drawFrame() {
  if (!ctx || !canvas || fxPaused) return;
  const theme = document.documentElement.getAttribute('data-theme') || 'dark';
  if (theme !== 'dark') {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    animFrameId = requestAnimationFrame(drawFrame);
    return;
  }

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0 || a.x > w) a.vx *= -1;
    if (a.y < 0 || a.y > h) a.vy *= -1;

    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 30, 56, 0.55)';
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 19600) {
        const alpha = (1 - Math.sqrt(distSq) / 140) * 0.22;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(255, 30, 56, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  animFrameId = requestAnimationFrame(drawFrame);
}

function startFx() {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (!fxPaused && ctx) {
    resizeCanvas();
    animFrameId = requestAnimationFrame(drawFrame);
  }
}

syncFxState();
startFx();

window.addEventListener('resize', () => {
  if (!fxPaused) resizeCanvas();
});

fxToggle?.addEventListener('click', () => {
  fxPaused = !fxPaused;
  localStorage.setItem('portfolio-fx', fxPaused ? 'paused' : 'active');
  syncFxState();
  if (fxPaused) {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
  } else {
    startFx();
  }
});

renderProjects();
