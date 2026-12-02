const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = [...document.querySelectorAll('.nav-link')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navMenu.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
  navMenu.classList.toggle('is-open', !isExpanded);
});

navMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const sectionLinks = new Map(navLinks.map((link) => [link.hash.slice(1), link]));
const sections = [...sectionLinks.keys()].map((id) => document.getElementById(id)).filter(Boolean);
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-28% 0px -62% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

const roleElement = document.querySelector('.typed-role');
const roles = ['Full Stack Developer', 'Software Developer', 'Tech Entrepreneur'];
if (reducedMotion) {
  roleElement.textContent = roles[0];
} else {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;
  const typeNext = () => {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    roleElement.textContent = role.slice(0, characterIndex);
    let delay = deleting ? 38 : 72;
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 280;
    } else if (characterIndex >= roles[roleIndex].length) {
      deleting = true;
      delay = 1500;
    }
    window.setTimeout(typeNext, delay);
  };
  window.setTimeout(typeNext, 1600);
}

const topButton = document.querySelector('.to-top');
const updateTopButton = () => topButton.classList.toggle('is-visible', window.scrollY > 560);
window.addEventListener('scroll', updateTopButton, { passive: true });
updateTopButton();
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' }));
document.querySelector('.back-top').addEventListener('click', () => closeMenu());

document.querySelectorAll('[data-project-link]').forEach((link) => {
  link.addEventListener('click', () => {
    const status = document.querySelector('#form-status');
    const subject = document.querySelector('#subject');
    subject.value = `Question about ${link.dataset.projectLink}`;
    status.textContent = `No public ${link.dataset.projectLink.toLowerCase()} link has been added yet. The contact form is ready if you'd like to ask about it.`;
    status.classList.remove('is-error', 'is-success');
  });
});

document.querySelectorAll('[data-social]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') !== '#contact') return;
    event.preventDefault();
    const status = document.querySelector('#form-status');
    status.textContent = `${link.dataset.social} profile link has not been added yet. Please use the contact form below.`;
    status.classList.remove('is-error', 'is-success');
    document.querySelector('#contact').scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
  });
});

document.querySelector('[data-contact="email"]').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('#contact-form').scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
  document.querySelector('#name').focus({ preventScroll: true });
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const formFields = [...contactForm.querySelectorAll('input, textarea')];

function validateField(field) {
  const valid = field.checkValidity();
  field.setAttribute('aria-invalid', String(!valid));
  return valid;
}

formFields.forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validateField(field);
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalidFields = formFields.filter((field) => !validateField(field));
  if (invalidFields.length) {
    formStatus.textContent = 'Please check the highlighted fields. Add a valid email and a message of at least 10 characters.';
    formStatus.classList.add('is-error');
    formStatus.classList.remove('is-success');
    invalidFields[0].focus();
    return;
  }

  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`${data.get('subject')} — from ${data.get('name')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  formStatus.textContent = 'Opening your email app with this message. Add Thiruvalluvar’s email address as the recipient to send it.';
  formStatus.classList.remove('is-error');
  formStatus.classList.add('is-success');
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());