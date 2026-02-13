// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.nav-container');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.width = '95%';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.width = '90%';
    }
});

// Typewriter Effect
const typewriter = document.getElementById('typewriter');
const roles = [
    'Frontend Developer',
    'Fullstack Developer',
    'AI Specialist',
    'UI/UX Designer',
    'Python Developer'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typewriter.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriter.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at the end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Counter Animation for Stats
const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target') || parseFloat(counter.innerText);
            // If it's a fixed value in HTML, we need to handle it differently
            // For this portfolio, since they are static in HTML, let's just trigger a small effect
            counter.style.opacity = '1';
            counter.style.transform = 'translateY(0)';
        };
        updateCount();
    });
};

// Scroll Reveal Logic
const reveal = () => {
    const reveals = document.querySelectorAll('.fade-in, .glass, .stat-card, .skills-category-card, .project-modern-card, .cert-card, .timeline-item');

    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    // Set initial styles for reveal
    document.querySelectorAll('.fade-in, .glass, .stat-card, .skills-category-card, .project-modern-card, .cert-card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    });

    type();
    reveal();
});

window.addEventListener('scroll', reveal);

// Smooth Scrolling with Offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navHeight = 100;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
