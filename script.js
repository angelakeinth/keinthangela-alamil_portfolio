// Dark mode toggle: remember preference in localStorage
const toggle = document.getElementById('darkModeToggle');
if (localStorage.getItem('darkMode') === 'on') {
  document.body.classList.add('dark-mode');
  if (toggle) toggle.checked = true;
}

if (toggle) {
  toggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('darkMode', 'on');
    } else {
      localStorage.setItem('darkMode', 'off');
    }
  });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (!targetId.startsWith('#') || targetId === '#') return;
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Optional: simple active nav link on scroll
const sections = document.querySelectorAll('main section, header');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (pageYOffset >= top) {
      current = section.getAttribute('id') || '';
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll);
onScroll();
