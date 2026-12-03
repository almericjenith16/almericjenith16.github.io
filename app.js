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
    command: 'git clone https://github.com/almericjenith16/phishing-url-detector.git\ncd phishing-url-detector\npython phishing_detector.py'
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
    command: 'git clone https://github.com/almericjenith16/log-intrusion-detector.git\ncd log-intrusion-detector\npython log_analyzer.py'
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
    command: 'git clone https://github.com/almericjenith16/secure-login-web.git\ncd secure-login-web\npip install -r requirements.txt\npython app.py'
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
    command: 'git clone https://github.com/almericjenith16/otp-authentication-system.git\ncd otp-authentication-system\npython otp_system.py'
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
    command: 'git clone https://github.com/almericjenith16/mini-port-scanner.git\ncd mini-port-scanner\npython port_scanner.py'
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
    command: 'git clone https://github.com/almericjenith16/file-encryption-tool.git\ncd file-encryption-tool\npython encryption_tool.py'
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
    command: 'git clone https://github.com/almericjenith16/login-attempt-limiter.git\ncd login-attempt-limiter\npython login_limiter.py'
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
    command: 'git clone https://github.com/almericjenith16/password-reset-system.git\ncd password-reset-system\npython password_reset.py'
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
    command: 'git clone https://github.com/almericjenith16/password-security-checker.git\ncd password-security-checker\npython password_checker.py'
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

function openProjectDialog(project) {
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

// Optional profile photo loader (if profile.jpg is placed in repo root)
const profilePhoto = document.getElementById('profile-photo');
const avatarFallback = document.getElementById('avatar-fallback');
if (profilePhoto && avatarFallback) {
  profilePhoto.addEventListener('load', () => {
    profilePhoto.hidden = false;
    avatarFallback.hidden = true;
  });
  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    profilePhoto.hidden = false;
    avatarFallback.hidden = true;
  }
}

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

renderProjects();
