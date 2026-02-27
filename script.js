document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Typing Effect for Hero Tagline ---
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const textToType = "Dominate. Destroy. Survive.";
        let charIndex = 0;
        
        function typeText() {
            if (charIndex < textToType.length) {
                typingElement.innerHTML += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeText, 100); // Speed of typing
            }
        }
        
        // Start typing after a short delay
        setTimeout(typeText, 500);
    }

    // --- 2. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    function checkReveal() {
        const triggerBottom = window.innerHeight / 5 * 4; // 80% down the screen
        
        revealElements.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            
            if (itemTop < triggerBottom) {
                item.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Trigger initially

    // --- 4. Animated Statistics Counters ---
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.innerText = target.toLocaleString();
                }
            };
            updateCounter();
        });
    }

    // Check if stats are in view to animate
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        window.addEventListener('scroll', () => {
            if (!hasAnimatedStats) {
                const sectionTop = statsSection.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (sectionTop < windowHeight * 0.8) {
                    animateCounters();
                    hasAnimatedStats = true;
                }
            }
        });
        
        // Check on load in case user refreshed while at stats section
        const sectionTop = statsSection.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight * 0.8 && !hasAnimatedStats) {
            animateCounters();
            hasAnimatedStats = true;
        }
    }

    // --- 5. Floating Particles Background ---
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray = [];
        const numberOfParticles = 50; // Adjust for density

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                // Red to orange/yellow hues
                const colors = ['rgba(255, 0, 0, 0.5)', 'rgba(255, 50, 0, 0.5)', 'rgba(200, 0, 0, 0.5)', 'rgba(255, 204, 0, 0.5)'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Wrap around edges
                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });
    }

    // --- 6. Button Click Sound Effect (Optional visual ripple instead of actual sound to avoid browser block without interaction) ---
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Ripple effect
            let x = e.offsetX;
            let y = e.offsetY;
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.style.position = 'absolute';
            ripples.style.background = '#fff';
            ripples.style.transform = 'translate(-50%, -50%)';
            ripples.style.pointerEvents = 'none';
            ripples.style.borderRadius = '50%';
            ripples.style.animation = 'ripple-anim 1s linear';
            ripples.style.opacity = '0.5';
            
            // Add keyframes dynamically if not exists
            if (!document.getElementById('ripple-style')) {
                const style = document.createElement('style');
                style.id = 'ripple-style';
                style.innerHTML = `
                    @keyframes ripple-anim {
                        0% { width: 0; height: 0; opacity: 0.5; }
                        100% { width: 500px; height: 500px; opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            this.appendChild(ripples);
            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });

    // --- 7. Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Very simple mobile menu logic for the prototype
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(0,0,0,0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid var(--secondary-color)';
            }
        });
    }

});
