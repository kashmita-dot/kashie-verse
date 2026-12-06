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

const glow = document.querySelector('.glow');

document.addEventListener('mousemove', (e) => {
    if (!glow) return;
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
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

const track = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.arrow.prev');
const nextBtn = document.querySelector('.arrow.next');
const dotsBox = document.querySelector('.slider-dots');

if (track) {
    const cards = [...track.querySelectorAll('.project-card')];
    const PER_SLIDE = 4;
    let current = 0;
    let totalSlides = 1;

    function buildSlides() {
        track.innerHTML = '';
        dotsBox.innerHTML = '';

        for (let i = 0; i < cards.length; i += PER_SLIDE) {
            const slide = document.createElement('div');
            slide.className = 'slide';
            cards.slice(i, i + PER_SLIDE).forEach(card => slide.appendChild(card));
            track.appendChild(slide);
        }

        totalSlides = track.children.length;

        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.addEventListener('click', () => goToSlide(i));
            dotsBox.appendChild(dot);
        }

        const hide = totalSlides === 1;
        prevBtn.style.display = nextBtn.style.display = hide ? 'none' : '';
        dotsBox.style.display = hide ? 'none' : '';

        goToSlide(0);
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

    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let dragging = false;
    let lockedDirection = null;

    function onStart(e) {
        const point = e.touches ? e.touches[0] : e;
        startX = point.clientX;
        startY = point.clientY;
        deltaX = 0;
        dragging = true;
        lockedDirection = null;
        track.classList.add('dragging');
    }

    function onMove(e) {
        if (!dragging) return;
        const point = e.touches ? e.touches[0] : e;
        const dx = point.clientX - startX;
        const dy = point.clientY - startY;

        if (!lockedDirection && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
            lockedDirection = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        }
        if (lockedDirection !== 'x') return;

        deltaX = dx;

        const atStart = current === 0 && dx > 0;
        const atEnd = current === totalSlides - 1 && dx < 0;
        const move = (atStart || atEnd) ? dx / 4 : dx;

        track.style.transform = `translateX(calc(-${current * 100}% + ${move}px))`;
    }

    function onEnd() {
        if (!dragging) return;
        dragging = false;
        track.classList.remove('dragging');

        const width = track.parentElement.clientWidth;
        const threshold = Math.min(80, width * 0.15);

        if (lockedDirection === 'x' && Math.abs(deltaX) > threshold) {
            goToSlide(current + (deltaX < 0 ? 1 : -1));
        } else {
            goToSlide(current);
        }
    }

    track.addEventListener('touchstart', onStart, { passive: true });
    track.addEventListener('touchmove', onMove, { passive: true });
    track.addEventListener('touchend', onEnd);
    track.addEventListener('touchcancel', onEnd);

    track.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    track.addEventListener('click', e => {
        if (Math.abs(deltaX) > 10) {
            e.preventDefault();
            e.stopPropagation();
            deltaX = 0;
        }
    }, true);

    buildSlides();
}