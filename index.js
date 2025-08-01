// index.js

// Typing animation for name
const name = "Luiz Fernando";
const typingElement = document.getElementById("typing-name");
let nameIndex = 0;

function typeWriter() {
    if (nameIndex < name.length) {
        typingElement.textContent += name.charAt(nameIndex);
        nameIndex++;
        setTimeout(typeWriter, 150);
    }
}

// Start typing animation after page load
window.addEventListener('load', () => {
    setTimeout(typeWriter, 1000);
});

// Code background animation
const codeSnippets = [
    'function createAwesome() {',
    '  return "Hello World!";',
    '}',
    'const passion = true;',
    'if (coding) {',
    '  happiness++;',
    '}',
    'let dreams = [];',
    'dreams.push("success");',
    'console.log("Learning...");',
    'const skills = ["JS", "Python", "React"];',
    'while(learning) {',
    '  grow();',
    '}',
    'export default Developer;',
    '// Never stop coding',
    'async function buildFuture() {',
    '  await learn();',
    '  return success;',
    '}',
    'const motivation = 100;'
];

function createCodeLine() {
    const codeLine = document.createElement('div');
    codeLine.className = 'code-line';
    codeLine.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    codeLine.style.top = Math.random() * 100 + 'vh';
    codeLine.style.animationDelay = Math.random() * 5 + 's';
    document.getElementById('codeBackground').appendChild(codeLine);

    // Remove element after animation
    setTimeout(() => {
        if (codeLine.parentNode) {
            codeLine.parentNode.removeChild(codeLine);
        }
    }, 15000);
}

// Create new code lines periodically
setInterval(createCodeLine, 2000);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            closeMobileMenu();
        }
    });
});

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.remove('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMobileMenu();
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Navigation bar background on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    const scrollTop = document.getElementById('scrollTop');
    
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 10, 10, 0.95)';
        scrollTop.classList.add('visible');
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.9)';
        scrollTop.classList.remove('visible');
    }
});

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add some interactive effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Terminal cursor blinking effect
setInterval(() => {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
    }
});

// Skills animation on scroll
const skillItems = document.querySelectorAll('.skill-item');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInRight 0.6s ease forwards';
        }
    });
}, { threshold: 0.5 });

skillItems.forEach(item => {
    skillObserver.observe(item);
});

// Add loading screen
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg - Konami code
let konamiCode = [];
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konami.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konami.join(',')) {
        // Trigger easter egg action
    }
});