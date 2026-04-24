const toggleButton = document.querySelector('.navbar__toggle');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    themeToggle.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
});

// Mobile menu toggle
toggleButton.addEventListener('click', () => {
    const menu = document.querySelector('.navbar__menu');
    menu.classList.toggle('navbar__menu--open');
});
