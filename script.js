// Change Navigation Style on Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(8, 8, 8, 0.85)';
        nav.style.backdropFilter = 'blur(10px)';
        nav.style.padding = '1rem 8%';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.padding = '1.5rem 8%';
    }
});

// Form Submission Alert
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    contactForm.reset();
});