// sven. — tuingereedschap
// Vul hier het e-mailadres in waar berichten uit het contactformulier naartoe moeten.
const CONTACT_EMAIL = '[E-MAIL]';

// Header: donkere achtergrond na scrollen, en het mobiele menu
const header = document.querySelector('header');
const menuButton = header.querySelector('button[aria-controls="mobiel-menu"]');
const mobileMenu = document.querySelector('#mobiel-menu');
const solid = ['bg-ink-deep/92', 'backdrop-blur-md'];

function updateHeader() {
  const on = window.scrollY > 40 || !mobileMenu.hidden;
  header.classList.toggle('bg-transparent', !on);
  solid.forEach((name) => header.classList.toggle(name, on));
}

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  updateHeader();
}

menuButton.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Rustig infaden van onderdelen tijdens het scrollen
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.dataset.reveal = 'shown';
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    element.dataset.reveal = 'hidden';
    observer.observe(element);
  });
}

// Contactformulier: particulier of zakelijk
const form = document.querySelector('#contact form');
const companyField = form.querySelector('[data-company]');
const messageField = form.querySelector('textarea[name="message"]');
const radios = form.querySelectorAll('input[name="customerType"]');

function setCustomerType(type) {
  radios.forEach((radio) => {
    const active = radio.value === type;
    radio.checked = active;
    const label = radio.closest('label');
    ['bg-cream', 'text-ink'].forEach((name) => label.classList.toggle(name, active));
    ['text-cream/70', 'hover:text-cream'].forEach((name) => label.classList.toggle(name, !active));
  });
  companyField.hidden = type !== 'zakelijk';
  messageField.placeholder = type === 'zakelijk'
    ? 'Vertel kort waar je naar op zoek bent'
    : 'Een vraag, of laat weten welke set je aanspreekt';
}

radios.forEach((radio) => radio.addEventListener('change', () => setCustomerType(radio.value)));
document.querySelectorAll('#zakelijk a[href="#contact"]').forEach((link) => link.addEventListener('click', () => setCustomerType('zakelijk')));
document.querySelectorAll('#collectie a[href="#contact"]').forEach((link) => link.addEventListener('click', () => setCustomerType('particulier')));

// Versturen: opent het e-mailprogramma van de bezoeker met het bericht ingevuld.
// Deze losse versie heeft geen server, dus berichten worden niet opgeslagen.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  if (data.get('website')) return; // ingevuld door een bot
  const zakelijk = data.get('customerType') === 'zakelijk';
  const lines = [
    `Type: ${zakelijk ? 'Zakelijk' : 'Particulier'}`,
    `Naam: ${data.get('name')}`,
    `E-mail: ${data.get('email')}`,
    zakelijk && data.get('company') ? `Bedrijf: ${data.get('company')}` : null,
    '',
    data.get('message') || '',
  ].filter((line) => line !== null);
  const subject = `Bericht via de website (${zakelijk ? 'zakelijk' : 'particulier'})`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
});
