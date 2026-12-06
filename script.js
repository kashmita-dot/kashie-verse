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

/* ===== Projects slider (4 projects per slide) ===== */
const PROJECTS_PER_SLIDE = 4;
const track = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.arrow.prev');
const nextBtn = document.querySelector('.arrow.next');
const dotsBox = document.querySelector('.slider-dots');

if (track) {
    const cards = [...track.querySelectorAll('.project-card')];

    // group the cards into slides of 4
    track.innerHTML = '';
    for (let i = 0; i < cards.length; i += PROJECTS_PER_SLIDE) {
        const slide = document.createElement('div');
        slide.className = 'slide';
        cards.slice(i, i + PROJECTS_PER_SLIDE).forEach(card => slide.appendChild(card));
        track.appendChild(slide);
    }

    const totalSlides = track.children.length;
    let current = 0;

    // dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.addEventListener('click', () => goToSlide(i));
        dotsBox.appendChild(dot);
    }

    function goToSlide(index) {
        current = Math.max(0, Math.min(index, totalSlides - 1));
        track.style.transform = `translateX(-${current * 100}%)`;
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === totalSlides - 1;
        [...dotsBox.children].forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prevBtn.addEventListener('click', () => goToSlide(current - 1));
    nextBtn.addEventListener('click', () => goToSlide(current + 1));
    goToSlide(0);

    // hide controls if everything fits on one slide
    if (totalSlides === 1) {
        prevBtn.style.visibility = nextBtn.style.visibility = 'hidden';
        dotsBox.style.display = 'none';
    }
}