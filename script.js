// Add 'js' so the CSS can safely animate elements only when JavaScript is enabled.
document.documentElement.classList.add('js');

const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Update the header style after scrolling.
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 20);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// Open and close the mobile navigation.
navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navMenu.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

// Close the menu after a navigation link is chosen.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

// Reveal sections and cards as they enter the viewport.
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

// Set the footer year automatically.
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: validates fields and sends the message to the portfolio owner's email.
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formStatus.textContent = 'Please complete all required fields with valid information.';
    contactForm.reportValidity();
    return;
  }

  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  formStatus.textContent = 'Sending your message...';

  const data = new FormData(contactForm);
  const formData = Object.fromEntries(data.entries());
  formData._replyto = formData.email;

  try {
    const response = await fetch(contactForm.action.replace('/dilanjohndrell@gmail.com', '/ajax/dilanjohndrell@gmail.com'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (!response.ok || result.success === false) {
      throw new Error(result.message || 'The message could not be sent.');
    }

    contactForm.reset();
    formStatus.textContent = 'Message sent successfully. Thank you!';
  } catch (error) {
    formStatus.textContent = 'Unable to send right now. Please email dilanjohndrell@gmail.com directly.';
  } finally {
    submitButton.disabled = false;
  }
});

// Back-to-top links: scroll reliably to the beginning of the page.
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });

    if (navMenu) {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });
});
