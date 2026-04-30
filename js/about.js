// About Page JavaScript

// Simple animation for stats on scroll
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // Check if it's a number or percentage
                const isPercentage = finalValue.includes('%');
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                
                if (!isNaN(numericValue)) {
                    animateNumber(target, numericValue, isPercentage);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Animate number counting
function animateNumber(element, target, isPercentage) {
    let current = 0;
    const duration = 1000;
    const step = target / (duration / 16);
    
    function update() {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current) + (isPercentage ? '%' : '+');
            requestAnimationFrame(update);
        } else {
            element.textContent = target + (isPercentage ? '%' : '+');
        }
    }
    
    update();
}

// Initialize
document.addEventListener('DOMContentLoaded', animateStats);
