// Global variables
let currentSlide = 0;
let slides = [];

// Global functions for HTML onclick
window.changeSlide = function(direction) {
    if (slides.length === 0) {
        slides = document.querySelectorAll('.carousel-slide');
    }
    
    currentSlide += direction;
    
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    
    showSlide(currentSlide);
}

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

// Champion modal functions
window.openChampionModal = function(championName) {
    const modal = document.getElementById('champion-modal');
    const content = document.getElementById('modal-champion-content');
    
    // Champion data
    const champions = {
        ezreal: {
            name: 'Ezreal',
            image: 'assets/NC1.webp',
            description: 'Fires a shockwave at the current target, dealing magic damage and physical damage.'
        },
        twistedfate: {
            name: 'Twisted Fate',
            image: 'assets/NC2.webp',
            description: 'Upgrades the Odyssey Starship to deal 15% of its damage as true damage and draw random rewards each round.'
        },
        leesin: {
            name: 'Lee Sin',
            image: 'assets/NC3.webp',
            description: 'Upon entering combat, Lee Sin selects a stance. Each stance grants him a unique ability.'
        },
        zac: {
            name: 'Zac',
            image: 'assets/NC4.webp',
            description: 'Heals himself and deals magic damage to enemies within 1 hex.'
        },
        janna: {
            name: 'Janna',
            image: 'assets/NC5.webp',
            description: 'Grants a shield to the 2 lowest Health allies and sends out butterflies that deal magic damage to 2 enemies.'
        },
        viego: {
            name: 'Viego',
            image: 'assets/NC6.webp',
            description: 'His attack deals magic damage. His next three attacks unleash a devastating combo.'
        }
    };
    
    const champion = champions[championName];
    if (champion) {
        content.innerHTML = `
            <div class="modal-champion-image">
                <img src="${champion.image}" alt="${champion.name}">
            </div>
            <h2>${champion.name}</h2>
            <div class="champion-ability">
                <p>${champion.description}</p>
            </div>
        `;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

window.closeChampionModal = function() {
    const modal = document.getElementById('champion-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    slides = document.querySelectorAll('.carousel-slide');
    setupNavigation();
    setupCarousel();
    setupModal();
});

// Navigation setup
function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar resizing on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveLink();
    });
    
    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Update active navigation link
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = '';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = section.id;
        }
    });
    
    // Highlight last item when at bottom
    if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 50) {
        currentSection = 'community';
    }
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// Carousel setup
function setupCarousel() {
    if (slides.length === 0) return;
    
    // Show first slide
    showSlide(0);
    
    // Auto advance every 4 seconds
    setInterval(() => {
        changeSlide(1);
    }, 4000);
}

// Modal setup
function setupModal() {
    const championModal = document.getElementById('champion-modal');
    
    // Close on outside click
    window.addEventListener('click', function(e) {
        if (e.target === championModal) {
            closeChampionModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeChampionModal();
        }
    });
}

console.log('TFT website loaded!');