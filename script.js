// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
}

// Hero Background Image Slideshow
const heroSlides = document.querySelectorAll('.hero-slide');
let slideIdx = 0;

if (heroSlides.length > 1) {
    setInterval(() => {
        heroSlides[slideIdx].classList.remove('active');
        slideIdx = (slideIdx + 1) % heroSlides.length;
        heroSlides[slideIdx].classList.add('active');
    }, 4500);
}

// Active Nav Highlight on Scroll (No Overlapping)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let currentId = '';

    sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        const height = sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            currentId = sec.getAttribute('id');
        }
    });

    if (currentId) {
        navLinks.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
        });
    }
}, { passive: true });

/* ================= CUSTOM ANIMATED CURSOR ================= */

const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (
    cursorDot &&
    cursorOutline &&
    window.matchMedia('(pointer: fine)').matches
) {

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    // Track Mouse Movement

    document.addEventListener('mousemove', (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';

    });

    // Smooth Cursor Animation

    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    // Hover Effects

    const interactiveElements = document.querySelectorAll(
        'a, button, .skill-card, .project-card, .article-card, .certificate-card'
    );

    interactiveElements.forEach((element) => {

        element.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorOutline.classList.add('hover');
        });

        element.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorOutline.classList.remove('hover');
        });

    });

}

/* ================= SPARKLE TRAIL CURSOR ================= */

if (window.matchMedia('(pointer: fine)').matches) {

    let lastSparkleTime = 0;

    document.addEventListener('mousemove', (e) => {

        const currentTime = Date.now();

        if (currentTime - lastSparkleTime < 45) return;

        lastSparkleTime = currentTime;

        const sparkle = document.createElement('span');

        sparkle.className = 'sparkle';
        sparkle.textContent = '✦';

        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 800);
    });
}
/* ================= CONTINUOUS HORIZONTAL FLOAT FOR TOOLS ================= */

const driftLists = document.querySelectorAll('.tools-list[data-drift]');

if (driftLists.length > 0 && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const maxOffset = 45; // දෙපැත්තට ගමන් කරන උපරිම දුර (px)
    const speed = 0.0014; // ගමන් කරන වේගය (වැඩි කළොත් වේගය වැඩි වේ)

    const items = Array.from(driftLists).map((list) => {
        const state = {
            el: list,
            direction: list.dataset.drift === 'left' ? -1 : 1,
            paused: false,
            phase: 0,
            lastTime: performance.now()
        };

        // Mouse එක ළං කළාම චලනය නතර වෙන්න (Hover pause)
        list.addEventListener('mouseenter', () => {
            state.paused = true;
        });

        list.addEventListener('mouseleave', () => {
            state.paused = false;
            state.lastTime = performance.now();
        });

        return state;
    });

    function animateTools(now) {
        const isMobile = window.innerWidth <= 768;

        items.forEach((item) => {
            if (isMobile) {
                item.el.style.transform = 'translate3d(0, 0, 0)';
                item.lastTime = now;
                return;
            }

            if (!item.paused) {
                const delta = now - item.lastTime;
                item.phase += delta * speed;
                const offsetX = Math.sin(item.phase) * maxOffset * item.direction;
                item.el.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
            }

            item.lastTime = now;
        });

        requestAnimationFrame(animateTools);
    }

    requestAnimationFrame(animateTools);
}