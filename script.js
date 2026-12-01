// Mobile navigation and small site interactions.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

document.querySelectorAll('.year').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

// Configure this address before publishing the website.
// Example: const CONTACT_EMAIL = 'hello@example.com';
const CONTACT_EMAIL = 'your-email@example.com';
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.querySelector('#form-feedback');

    if (!CONTACT_EMAIL || CONTACT_EMAIL === 'your-email@example.com') {
      feedback.textContent = 'The form is ready, but the site owner must first add a real email address to CONTACT_EMAIL in script.js.';
      feedback.classList.add('is-warning');
      return;
    }

    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Website enquiry: ${data.get('subject')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nTopic: ${data.get('subject')}\n\nMessage:\n${data.get('message')}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    feedback.textContent = 'Your email application should open with the enquiry prepared. Review it and send it from your email application.';
    feedback.classList.remove('is-warning');
  });
}
