document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling and active menu link highlight
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  function changeActiveLink() {
    let index = sections.length;
    while (--index && window.scrollY + 80 < sections[index].offsetTop) { }
    navLinks.forEach((link) => link.classList.remove('active'));
    navLinks[index].classList.add('active');
  }

  changeActiveLink();
  window.addEventListener('scroll', changeActiveLink);

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetID = e.target.getAttribute('href').slice(1);
      document.getElementById(targetID).scrollIntoView({ behavior: "smooth" });
    });
  });

  // Contact Form validation
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    const errors = form.querySelectorAll('.error-msg');
    errors.forEach(err => err.textContent = '');
    formMessage.textContent = '';

    // Simple validation
    let isValid = true;
    const name = form.name;
    const email = form.email;
    const subject = form.subject;
    const message = form.message;

    if (!name.value.trim()) {
      showError(name, 'Name is required.');
      isValid = false;
    }

    if (!email.value.trim()) {
      showError(email, 'Email is required.');
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      showError(email, 'Email is invalid.');
      isValid = false;
    }

    if (!subject.value.trim()) {
      showError(subject, 'Subject is required.');
      isValid = false;
    }

    if (!message.value.trim()) {
      showError(message, 'Message is required.');
      isValid = false;
    }

    if (isValid) {
      formMessage.style.color = '#27ae60';
      formMessage.textContent = 'Thank you! Your message has been sent.';
      form.reset();
    }
  });

  function showError(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
  }

  function validateEmail(email) {
    // Simple email regex
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
});
