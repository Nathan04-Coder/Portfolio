// Small progressive-enhancement layer for navigation, year, and contact actions.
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
if (year) year.textContent = '2026';

const footerName = document.querySelector('.site-footer p');
if (footerName) footerName.innerHTML = '&copy; 2026 Jonathan Y. Bayutas Jr.';

const contactEmail = 'jonathanbayutas811@gmail.com';
const gmailComposeUrl = ({ subject = '', body = '' } = {}) => {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    tf: '1',
    to: contactEmail,
    subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
};
const copyEmailButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');

if (copyEmailButton && copyStatus) {
  copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = contactEmail;
      fallback.setAttribute('readonly', '');
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand('copy');
      fallback.remove();
    }

    copyStatus.textContent = 'Copied!';
    window.setTimeout(() => { copyStatus.textContent = ''; }, 1800);
  });
}

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = `Portfolio contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    formStatus.textContent = 'Opening Gmail…';
    window.location.href = gmailComposeUrl({ subject, body });
  });
}

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
  skillsSection.classList.add('skills-observe');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    skillsSection.classList.add('skills-visible');
  } else {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        skillsSection.classList.add('skills-visible');
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    skillsObserver.observe(skillsSection);
  }
}
