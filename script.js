// --- Dark/Light Mode Theme Toggle ---
const themeToggleBtn = document.getElementById('theme-toggle');
// Check for pre-existing system or local storage preferences
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeToggleBtn.textContent = '☀️ Light';
    }
}

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = '🌙 Dark';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = '☀️ Light';
    }
});

// --- Contact Form Submission Validation ---
const contactForm = document.getElementById('contact-form');
// Small utility: toast notifications
function showToast(text, timeout = 3000) {
    const toastRoot = document.getElementById('toast');
    if (!toastRoot) return;
    const el = document.createElement('div');
    el.className = 'item';
    el.textContent = text;
    toastRoot.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 400);
    }, timeout);
}

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        showToast('Please fill out all fields before submitting.');
        return;
    }

    // Basic email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showToast('Please enter a valid email address.');
        return;
    }

    // Sending is disabled in this copy. Configure an endpoint to enable sending.
    showToast(`Thanks, ${name}! Message recorded locally (sending disabled).`);
    contactForm.reset();
});

// --- Project Details Modal ---
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalLink = document.getElementById('modal-link');
const modalClose = document.querySelector('.modal-close');

document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const title = btn.dataset.title || 'Project';
        const desc = btn.dataset.desc || '';
        const link = btn.dataset.link || '#';
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalLink.href = link;
        modal.setAttribute('aria-hidden', 'false');
    });
});

modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.setAttribute('aria-hidden', 'true'); });

// --- Back to top button ---
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTop.classList.add('show'); else backToTop.classList.remove('show');
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// --- Reveal on scroll ---
function setupReveal() {
    const targets = document.querySelectorAll('.about-text, .project-card, .section-title, .form');
    targets.forEach(t => t.classList.add('reveal'));
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.15 });
    targets.forEach(t => obs.observe(t));
}
document.addEventListener('DOMContentLoaded', setupReveal);