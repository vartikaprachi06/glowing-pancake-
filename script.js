// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// CTA Button click effect
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        // Show alert and smooth scroll to next section
        setTimeout(() => {
            const birthDay = document.querySelector('.birthday-section');
            if (birthDay) {
                birthDay.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    });
}

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-section');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// Animate terminal text on load
window.addEventListener('load', () => {
    const terminalTexts = document.querySelectorAll('.terminal-text');
    terminalTexts.forEach((text, index) => {
        text.style.animation = `typewriter 0.5s ease forwards`;
        text.style.animationDelay = `${index * 0.2}s`;
    });
});

// Counter animation for numbers
function animateCounter(element, target, duration = 1000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate secret message paragraphs on scroll
const secretMessage = document.querySelector('.secret-message');
if (secretMessage) {
    const observer2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const paragraphs = entry.target.querySelectorAll('p');
                paragraphs.forEach((p, index) => {
                    p.style.animation = `fadeIn 0.8s ease forwards`;
                    p.style.animationDelay = `${index * 0.2}s`;
                });
                observer2.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer2.observe(secretMessage);
}

// Mobile menu toggle (if needed)
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Close menu if open (for mobile)
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Add hover effects to plan items
document.querySelectorAll('.plan-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Detect scroll direction for navbar
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scroll DOWN - hide navbar (optional)
        // navbar.style.top = '-100px';
    } else {
        // Scroll UP
        // navbar.style.top = '0';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add emoji floating animation
const createFloatingEmoji = () => {
    const emojis = ['🐱', '💜', '❤️', '🎂', '💖'];
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = Math.random() * 100 + '%';
    emoji.style.top = '-50px';
    emoji.style.fontSize = '2rem';
    emoji.style.zIndex = '-1';
    emoji.style.pointerEvents = 'none';
    emoji.style.opacity = '0.3';
    emoji.style.animation = 'float 6s linear forwards';
    
    document.body.appendChild(emoji);
    
    setTimeout(() => emoji.remove(), 6000);
};

// Add float animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Occasionally create floating emojis (optional - can be commented out if too much)
// setInterval(createFloatingEmoji, 3000);

// Log a special message
console.log('%c🐱 Happy Birthday! 💜', 'color: #DDA0DD; font-size: 20px; font-weight: bold;');
console.log('%cThis website was made with love ❤️', 'color: #FFB6C1; font-size: 14px;');