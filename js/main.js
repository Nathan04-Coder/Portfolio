// Small progressive-enhancement layer for navigation, year, and form feedback.
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

const sectionNote = document.querySelector('.section-note');
if (sectionNote) sectionNote.textContent = 'Recent collaborations';

const footerName = document.querySelector('.site-footer p');
if (footerName) footerName.innerHTML = '&copy; <span id="current-year">' + new Date().getFullYear() + '</span> Jonathan Y. Bayutas Jr.';

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Thanks — this demo form is ready to connect to your email service.';
    contactForm.reset();
  });
}
