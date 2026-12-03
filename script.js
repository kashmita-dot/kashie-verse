const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
});

new Typed('.typing', {
    strings: ['Web Developer', 'UI/UX Designer', 'Creative Coder', 'Video Editor'],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1200,  
    loop: true,
    showCursor: false  
});

const items = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('active');
    });
}, { threshold: 0.15 });
items.forEach(el => observer.observe(el));

const glow = document.querySelector(".glow");

document.addEventListener("mousemove", (e) => {
  if (!glow) return;   // stops the error if the element is missing
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

const toTop = document.querySelector('.to-top');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    toTop.classList.toggle('show', scrolled >= pageHeight - 100);
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Sending...';

    try {
        const res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
            form.reset();
            formStatus.textContent = 'Thanks! Your message has been sent.';
        } else {
            formStatus.textContent = 'Oops, something went wrong. Please try again.';
        }
    } catch (err) {
        formStatus.textContent = 'Network error. Please try again.';
    }
});
