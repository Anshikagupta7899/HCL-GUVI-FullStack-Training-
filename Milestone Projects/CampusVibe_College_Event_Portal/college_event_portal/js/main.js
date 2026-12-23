// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
}

// Event category filters
const filterButtons = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.event-list .event-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    eventCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    });
  });
});

// Front-end demo registration form validation
const registrationForm = document.querySelector('#registrationForm');
if (registrationForm) {
  registrationForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(registrationForm);
    const message = document.querySelector('#formMessage');
    message.textContent = `Thanks, ${data.get('name')}! Your demo registration is complete.`;
    registrationForm.reset();
  });
}

// Front-end demo contact form
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#contactMessage').textContent = 'Thank you! Your demo message has been recorded on this page.';
    contactForm.reset();
  });
}