// Smooth scroll to contact
function scrollToContact() {
  document.getElementById('contact').scrollIntoView({
    behavior: 'smooth'
  });
}

/* ===============================
   DARK / LIGHT MODE (FIXED)
================================ */

// Set default theme on page load
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.remove('light');
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light');
  }
});

// Toggle theme
function toggleTheme() {
  if (document.body.classList.contains('dark-mode')) {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light');
    localStorage.setItem('theme', 'light');
  } else {
    document.body.classList.remove('light');
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  }
}

/* ===============================
   CONTACT FORM VALIDATION
================================ */
function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const status = document.getElementById('status');

  if (!name || !email || !msg) {
    status.style.color = 'red';
    status.innerText = 'Please fill all fields';
    return false;
  }

  status.style.color = 'green';
  status.innerText = 'Message sent successfully!';
  return false; // prevent page reload
}

/* ===============================
   SCROLL ANIMATION
================================ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.animate').forEach(el => observer.observe(el));