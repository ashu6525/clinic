const header = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

const fadeIns = document.querySelectorAll('.fade-in');
fadeIns.forEach((el) => observer.observe(el));

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you. We will contact you shortly.');
    contactForm.reset();
  });
}
