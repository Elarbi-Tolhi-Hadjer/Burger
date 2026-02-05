/* ========================================
   BURGER HAVEN - Main JavaScript
   ======================================== */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize AOS
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100
});

// DOM Elements
const navbar = document.getElementById('navbar');
const heroBurger = document.getElementById('heroBurger');
const aboutBurger = document.getElementById('aboutBurger');
const menuBurger = document.getElementById('menuBurger');
const splitBurgerLeft = document.getElementById('splitBurgerLeft');
const splitBurgerRight = document.getElementById('splitBurgerRight');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

/* ========================================
   NAVIGATION SCROLL EFFECT
   ======================================== */

function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ========================================
   PARTICLES GENERATION
   ======================================== */

function createParticles(containerId, count = 20) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 3}s`;
        particle.style.animationDuration = `${2 + Math.random() * 2}s`;
        container.appendChild(particle);
    }
}

createParticles('particles', 25);
createParticles('contactParticles', 15);

/* ========================================
   HERO ANIMATIONS
   ======================================== */

// Hero entrance animation
const heroTl = gsap.timeline({ delay: 0.3 });

heroTl
    .from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power2.out'
    })
    .from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    }, '-=0.3')
    .from('.hero-description', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.hero-buttons', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: 'power2.out'
    }, '-=0.3')
    .from(heroBurger, {
        opacity: 0,
        scale: 0.8,
        rotation: -10,
        duration: 1.2,
        ease: 'elastic.out(1, 0.5)'
    }, '-=1');

/* ========================================
   SCROLL TRIGGER ANIMATIONS
   ======================================== */

// About Section - Burger Parallax
gsap.to(aboutBurger, {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    }
});

// Menu Section - Burger Parallax
gsap.to(menuBurger, {
    yPercent: -8,
    rotation: 3,
    ease: 'none',
    scrollTrigger: {
        trigger: '#menu',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    }
});

// Split Burger Animation
gsap.fromTo(splitBurgerLeft, 
    { x: 0, opacity: 0.7 },
    {
        x: -40,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%',
            end: 'center center',
            scrub: 1
        }
    }
);

gsap.fromTo(splitBurgerRight, 
    { x: 0, opacity: 0.7 },
    {
        x: 40,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%',
            end: 'center center',
            scrub: 1
        }
    }
);

// Section Title Animations
gsap.utils.toArray('.section-subtitle').forEach(subtitle => {
    gsap.from(subtitle, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: subtitle,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});

gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Feature Cards Animation
gsap.from('.feature-card', {
    opacity: 1,
    y: 50,
    scale: 0.9,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(1.5)',
    scrollTrigger: {
        trigger: '.feature-card',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
    }
});

// Contact Info Items Animation
gsap.from('.contact-info-item', {
    opacity: 1,
    x: -5,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.contact-info-list',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    }
});

// Contact Form Animation
gsap.from('.contact-form', {
    opacity: 1,
    y: 50,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    }
});

/* ========================================
   NAV LINK SMOOTH SCROLL
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
            
            // Smooth scroll to target
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ========================================
   CONTACT FORM HANDLING
   ======================================== */

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const btnText = submitBtn.querySelector('.btn-text');
        const btnIcon = submitBtn.querySelector('i');
        const originalText = btnText.textContent;
        
        // Show loading state
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';
        btnIcon.className = 'spinner-border spinner-border-sm';
        
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Show success state
        btnText.textContent = 'Message Sent!';
        btnIcon.className = 'bi bi-check-lg';
        submitBtn.classList.add('btn-success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.disabled = false;
            btnText.textContent = originalText;
            btnIcon.className = 'bi bi-send';
            submitBtn.classList.remove('btn-success');
        }, 3000);
    });
}

/* ========================================
   MENU ITEM INTERACTIONS
   ======================================== */

document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        gsap.to(this.querySelector('.menu-item-content'), {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    item.addEventListener('mouseleave', function() {
        gsap.to(this.querySelector('.menu-item-content'), {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Add to cart button click
document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(245, 158, 11, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Show toast notification
        showToast('Added to cart!');
    });
});

// Ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ========================================
   TOAST NOTIFICATION
   ======================================== */

function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <i class="bi bi-check-circle-fill"></i>
        <span>${message}</span>
    `;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #f59e0b, #dc2626);
        color: #000;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(245, 158, 11, 0.3);
        z-index: 9999;
        animation: slideInToast 0.4s ease forwards;
    `;
    
    document.body.appendChild(toast);
    
    // Remove after delay
    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// Toast animations
const toastStyle = document.createElement('style');
toastStyle.textContent = `
    @keyframes slideInToast {
        from {
            transform: translateX(100px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutToast {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(toastStyle);

/* ========================================
   INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
   ======================================== */

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ========================================
   PARALLAX EFFECT FOR BACKGROUND ELEMENTS
   ======================================== */

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, { passive: true });

/* ========================================
   INITIALIZE ON DOM READY
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();
    
    console.log('🍔 Burger Haven loaded successfully!');
});

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
