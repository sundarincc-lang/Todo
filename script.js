const toggleButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const yearEl = document.getElementById('year');
const status = document.getElementById('status');
const form = document.getElementById('contact-form');
const themeToggle = document.getElementById('theme-toggle');

yearEl.textContent = new Date().getFullYear();

toggleButton.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = 'Thanks! Your message has been sent (simulated).';
  status.style.color = '#7cff98';
  setTimeout(() => {
    status.textContent = '';
    form.reset();
  }, 2500);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});