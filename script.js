'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-navigation');
menu?.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
  menu.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open navigation');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 4300);
}
document.querySelectorAll('[data-resume]').forEach(link => link.addEventListener('click', async event => {
  event.preventDefault();
  try {
    const response = await fetch('assets/resume.pdf', {method:'HEAD'});
    if (!response.ok || !(response.headers.get('content-type') || '').includes('pdf')) throw Error('missing');
    window.open('assets/resume.pdf', '_blank', 'noopener,noreferrer');
  } catch {
    showToast('Add your resume as assets/resume.pdf to enable this button.');
  }
}));
