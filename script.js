// ===== Falling Petals Canvas =====
const canvas = document.getElementById('petals-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Petal {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // initial spread
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 0.8 + 0.3;
        this.speedX = Math.random() * 0.6 - 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.4 + 0.15;
        this.wobble = Math.random() * Math.PI * 2;
        this.wobbleSpeed = Math.random() * 0.02 + 0.01;
        // Warm pink/rose palette
        const colors = ['#e07a9a', '#ffc2d1', '#c97b94', '#ffd6e0', '#f5c96a'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.wobble += this.wobbleSpeed;
        this.x += this.speedX + Math.sin(this.wobble) * 0.3;
        this.rotation += this.rotSpeed;

        if (this.y > canvas.height + 20) this.reset();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        
        // Draw petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.6, this.size, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

const petals = Array.from({ length: 35 }, () => new Petal());

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animatePetals);
}
animatePetals();


// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.reveal, .reveal-line');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => observer.observe(el));


// ===== Letter lines stagger =====
const letterLines = document.querySelectorAll('.reveal-line');
const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const parent = entry.target.closest('.letter-body');
            if (parent) {
                const lines = parent.querySelectorAll('.reveal-line');
                lines.forEach((line, i) => {
                    setTimeout(() => line.classList.add('visible'), i * 200);
                });
            }
            letterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

if (letterLines.length > 0) {
    letterObserver.observe(letterLines[0]);
}


// ===== Navigation Dots =====
const sections = document.querySelectorAll('.section');
const dots = document.querySelectorAll('.dot');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const index = Array.from(sections).indexOf(entry.target);
            dots.forEach(d => d.classList.remove('active'));
            dots[index]?.classList.add('active');
        }
    });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.section);
        sections[idx]?.scrollIntoView({ behavior: 'smooth' });
    });
});


// ===== Surprise Button =====
const surpriseBtn = document.getElementById('surprise-btn');
const surpriseOverlay = document.getElementById('surprise-overlay');
const closeSurprise = document.getElementById('close-surprise');
const heartsContainer = document.getElementById('surprise-hearts');

surpriseBtn.addEventListener('click', () => {
    surpriseOverlay.classList.remove('hidden');
    spawnHearts();
});

closeSurprise.addEventListener('click', () => {
    surpriseOverlay.classList.add('hidden');
    heartsContainer.innerHTML = '';
});

function spawnHearts() {
    heartsContainer.innerHTML = '';
    const heartEmojis = ['💖', '💗', '💕', '💛', '🌸', '🌷', '✨', '💐', '🤍', '💝'];
    
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.setProperty('--dur', (Math.random() * 3 + 3) + 's');
        heart.style.setProperty('--hdelay', (Math.random() * 2) + 's');
        heart.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        heartsContainer.appendChild(heart);
    }
}


// ===== Sparkle cursor effect on final section =====
const finalSection = document.getElementById('final');
finalSection.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 4px; height: 4px;
            background: ${Math.random() > 0.5 ? '#ffc2d1' : '#f5c96a'};
            border-radius: 50%;
            pointer-events: none;
            z-index: 99;
            animation: sparkleOut 0.8s ease forwards;
        `;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
});

// Add sparkle keyframe dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleOut {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(0) translateY(-20px); opacity: 0; }
    }
`;
document.head.appendChild(style);
