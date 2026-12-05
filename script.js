/* ==========================================================================
   THEME TOGGLE (DARK / LIGHT)
   ========================================================================== */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   ACTIVE NAV LINK ON SCROLL
   ========================================================================== */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
  let current = '';
  const scrollPos = window.scrollY + 120;

  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

/* ==========================================================================
   COPY EMAIL BUTTON
   ========================================================================== */
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      const original = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    } catch {
      btn.textContent = 'Failed';
    }
  });
});

/* ==========================================================================
   PROJECT FILTER TABS
   ========================================================================== */
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.getAttribute('data-filter');

    filterTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

/* ==========================================================================
   CERTIFICATIONS EXPAND / COLLAPSE
   ========================================================================== */
const certsGrid = document.getElementById('certsGrid');
const toggleCertsBtn = document.getElementById('toggleCertsBtn');

if (certsGrid && toggleCertsBtn) {
  toggleCertsBtn.addEventListener('click', () => {
    const expanded = certsGrid.classList.toggle('expanded');
    toggleCertsBtn.textContent = expanded ? 'Show less' : 'Show all 15';
  });
}

/* ==========================================================================
   CONTACT FORM (MAILTO FALLBACK)
   ========================================================================== */
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('form-feedback');

if (contactForm && feedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg = document.getElementById('fmsg').value.trim();

    if (!name || !email || !msg) {
      feedback.textContent = 'Please fill in your name, email, and message.';
      feedback.style.color = 'var(--danger)';
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${msg}\n\nFrom: ${name} (${email})`);
    window.open(`mailto:abhayyadav19955@gmail.com?subject=${subject}&body=${body}`);

    feedback.textContent = 'Opening your email client...';
    feedback.style.color = 'var(--green)';
    contactForm.reset();
  });
}
