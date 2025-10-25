// ======== MATRIX RAIN + PARTICLE BACKGROUND ========
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Set canvas size to full window
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Matrix rain + glowing particles setup
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);
const drops = [];
const particles = [];

// Initialize drops
for (let i = 0; i < columns; i++) drops[i] = 1;

// Initialize particles
for (let i = 0; i < 100; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5 + 0.5
    });
}

function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw glowing particles
    particles.forEach(p => {
        ctx.fillStyle = `rgba(0, 255, 0, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    // Draw Matrix rain
    ctx.fillStyle = '#00ff00';
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(draw, 33);

// ======== TYPING EFFECT ========
const nameElement = document.getElementById('name');
const subtitleElement = document.getElementById('subtitle');
const nameText = 'XA1';
const subtitleText = 'Welcome to my digital lair – where creativity meets code!';
let nameIndex = 0, subtitleIndex = 0;

function typeName() {
    if (nameElement && nameIndex < nameText.length) {
        nameElement.textContent += nameText.charAt(nameIndex++);
        setTimeout(typeName, 150);
    } else if (subtitleElement) {
        setTimeout(typeSubtitle, 500);
    }
}
function typeSubtitle() {
    if (subtitleElement && subtitleIndex < subtitleText.length) {
        subtitleElement.textContent += subtitleText.charAt(subtitleIndex++);
        setTimeout(typeSubtitle, 50);
    }
}
window.addEventListener('load', typeName);

// ======== SCROLL ANIMATIONS ========
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ======== BIO TOGGLE ========
function toggleBio() {
    const bio = document.getElementById('extra-bio');
    bio.style.display = bio.style.display === 'none' ? 'block' : 'none';
}

// ======== MOBILE MENU ========
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');

if (hamburger && mobileMenu && closeMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    closeMenu.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
}

// ======== DISCORD LINK ANIMATION ========
const discordLink = document.getElementById('discord-link');
if (discordLink) {
    discordLink.addEventListener('click', (event) => {
        event.preventDefault();
        const username = document.getElementById('discord-username');
        if (username) username.classList.add('type');
    });
}

// ======== FACEBOOK MESSAGE ========
function showFacebookMessage() {
    alert("I don't have Facebook yet!");
}
