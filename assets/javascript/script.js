// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Auto-advance slides every 5 seconds
setInterval(nextSlide, 5000);

// Navbar active state update on scroll
$(window).scroll(function () {
    var scrollDistance = $(window).scrollTop();

    // Add/remove class based on scroll position
    if (scrollDistance > 50) {
        $('.navbar').addClass('navbar-scroll');
    } else {
        $('.navbar').removeClass('navbar-scroll');
    }
});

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
        }
    });
});

// Create animated sprinkles
function createSprinkles() {
    const sprinklesContainer = document.querySelector('.sprinkles');
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];

    setInterval(() => {
        const sprinkle = document.createElement('div');
        sprinkle.className = 'sprinkle';
        sprinkle.style.left = Math.random() * 100 + '%';
        sprinkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        sprinkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        sprinkle.style.transform = `rotate(${Math.random() * 360}deg)`;

        sprinklesContainer.appendChild(sprinkle);

        setTimeout(() => {
            sprinkle.remove();
        }, 5000);
    }, 500);
}

// Navbar background change on scroll
// function updateNavbar() {
//     const navbar = document.querySelector('.navbar');
//     if (window.scrollY > 50) {
//         navbar.classList.add("scrolled");
//     } else {
//         navbar.classList.remove("scrolled");
//     }
// }
// Event listeners
window.addEventListener('scroll', () => {
    animateOnScroll();
    // updateNavbar();
});

window.addEventListener('load', () => {
    animateOnScroll();
    createSprinkles();
});

// Create sprinkles for each donut
function createSprinkles() {
    const colors = ['#ff6b9d', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'];
    const sprinkleContainers = document.querySelectorAll('.sprinkles-container');

    sprinkleContainers.forEach(container => {
        for (let i = 0; i < 8; i++) {
            const sprinkle = document.createElement('div');
            sprinkle.className = 'sprinkle';
            sprinkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            sprinkle.style.left = `${50 + Math.random() * 30 - 15}%`;
            sprinkle.style.top = `${50 + Math.random() * 30 - 15}%`;
            sprinkle.style.setProperty('--x', `${(Math.random() - 0.5) * 100}px`);
            sprinkle.style.setProperty('--y', `${(Math.random() - 0.5) * 100}px`);
            sprinkle.style.setProperty('--r', `${Math.random() * 360}deg`);
            sprinkle.style.animationDelay = `${Math.random() * 1}s`;
            container.appendChild(sprinkle);
        }
    });
}

// Create floating particles
function createParticles() {
    const donutCards = document.querySelectorAll('.donut-card');

    donutCards.forEach(card => {
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 3}s`;
            particle.style.animationDuration = `${3 + Math.random() * 2}s`;
            card.appendChild(particle);
        }
    });
}

// Add click effect to donuts
function addDonutClickEffect() {
    const donutImages = document.querySelectorAll('.donut-img');

    donutImages.forEach(img => {
        img.addEventListener('click', function () {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'donutBreak 0.6s ease-out';
            }, 10);

            // Create explosion effect
            const wrapper = this.parentElement;
            const explosion = document.createElement('div');
            explosion.style.position = 'absolute';
            explosion.style.top = '50%';
            explosion.style.left = '50%';
            explosion.style.transform = 'translate(-50%, -50%)';
            explosion.style.fontSize = '150px';
            explosion.textContent = '💥';
            explosion.style.animation = 'explode 0.6s ease-out forwards';
            wrapper.appendChild(explosion);

            setTimeout(() => {
                explosion.remove();
            }, 600);
        });
    });
}

// Add CSS for dynamic animations
const style = document.createElement('style');
style.textContent = `
            @keyframes donutBreak {
                0% { transform: scale(1) rotate(0deg); }
                50% { transform: scale(1.3) rotate(180deg); }
                100% { transform: scale(1) rotate(360deg); }
            }
            
            @keyframes explode {
                0% { 
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0);
                }
                50% { 
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
                100% { 
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(1.5);
                }
            }
        `;
document.head.appendChild(style);

// Initialize everything
window.addEventListener('load', function () {
    createSprinkles();
    createParticles();
    addDonutClickEffect();

    // Add smooth scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.8s forwards';
            }
        });
    });

    document.querySelectorAll('.donut-card').forEach(card => {
        observer.observe(card);
    });
});
// Add click effects to order buttons
document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        if (this.classList.contains('online')) {
            e.preventDefault();
            alert('Redirecting to our online ordering system...');
        }
    });
});