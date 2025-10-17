// script.js — small interactions
document.addEventListener('DOMContentLoaded', () => {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle?.addEventListener('click', () => {
    if (nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });

  // project filtering
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.project-card');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(c => {
        if (f === 'all' || c.dataset.type === f) c.style.display = '';
        else c.style.display = 'none';
      });
    });
  });

  // copy email
  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', () => {
    navigator.clipboard?.writeText('snehareddybobbali@gmail.com')
      .then(()=> alert('Email copied to clipboard!'))
      .catch(()=> alert('Could not copy — please copy manually.'));
  });

  // basic form validation + optional local "success" message (if using Formspree remove local prevention)
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    // if you use Formspree, remove the following lines so it actually submits.
    // Here we demonstrate basic client-side behavior:
    // e.preventDefault();
    // alert('Thanks — your message was recorded (demo). Replace Formspree action with your endpoint for real messages.');
  });
});
