// Portfolio Data
const portfolioItems = [
    { id: 1, category: 'editorial', image: 'assets/images/portfolio1.jpg', title: 'Chrome Dreams', photographer: 'Jean-Luc Moreau' },
    { id: 2, category: 'beauty', image: 'assets/images/portfolio2.jpg', title: 'Natural Radiance', photographer: 'Sophie Martin' },
    { id: 3, category: 'commercial', image: 'assets/images/portfolio3.jpg', title: 'Urban Elegance', photographer: 'David Wilson' },
    { id: 4, category: 'runway', image: 'assets/images/portfolio4.jpg', title: 'Fashion Week', photographer: 'Lagos Runway' },
    { id: 5, category: 'digitals', image: 'assets/images/portfolio5.jpg', title: 'Natural Profile', photographer: 'Studio Authentic' },
    { id: 6, category: 'editorial', image: 'assets/images/portfolio6.jpg', title: 'Desert Muse', photographer: 'Ahmed Bello' },
    { id: 7, category: 'beauty', image: 'assets/images/portfolio7.jpg', title: 'Golden Hour', photographer: 'Maria Santos' },
    { id: 8, category: 'commercial', image: 'assets/images/portfolio8.jpg', title: 'Luxury Campaign', photographer: 'James Cooper' }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const progressBar = document.getElementById('progressBar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const portfolioGrid = document.querySelector('.portfolio-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('.lightbox-close');
const lightboxPrev = lightbox.querySelector('.lightbox-prev');
const lightboxNext = lightbox.querySelector('.lightbox-next');
const aboutPortrait = document.getElementById('aboutPortrait');
const portfolioVideo = document.getElementById('portfolioVideo');
const soundToggle = document.getElementById('soundToggle');
const replayBtn = document.getElementById('replayBtn');
const contactForm = document.querySelector('.contact-form');

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrolled / height) * 100;
    
    progressBar.style.width = progress + '%';
    
    if (scrolled > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === CORRECTION COMPLÈTE DU MENU MOBILE ===
mobileMenuBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    navLinks.classList.toggle('active');
    
    // Changer l'icône hamburger ↔ croix
    const icon = this.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Fermer le menu si on clique en dehors
document.addEventListener('click', function(e) {
    if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Portfolio Filtering
function filterPortfolio(category) {
    portfolioGrid.innerHTML = '';
    
    const filteredItems = category === 'all' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === category);
    
    filteredItems.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = `portfolio-item ${item.category}`;
        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.photographer}</p>
            </div>
        `;
        portfolioItem.addEventListener('click', () => openLightbox(item.id));
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Initialize portfolio
filterPortfolio('all');

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterPortfolio(this.getAttribute('data-filter'));
    });
});

// Lightbox functionality
let currentImageIndex = 0;

function openLightbox(id) {
    currentImageIndex = portfolioItems.findIndex(item => item.id === id);
    updateLightbox();
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function updateLightbox() {
    const item = portfolioItems[currentImageIndex];
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % portfolioItems.length;
    updateLightbox();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + portfolioItems.length) % portfolioItems.length;
    updateLightbox();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

// Close lightbox on background click
lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// About section animation
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutPortrait.classList.add('visible');
        }
    });
}, { threshold: 0.5 });

aboutObserver.observe(aboutPortrait);

// === GESTION DE LA VIDÉO LOCALE ===

// Contrôle du son
soundToggle.addEventListener('click', function() {
    if (portfolioVideo.muted) {
        portfolioVideo.muted = false;
        this.textContent = 'Désactiver le son';
        this.classList.remove('muted');
        this.classList.add('unmuted');
    } else {
        portfolioVideo.muted = true;
        this.textContent = 'Activer le son';
        this.classList.remove('unmuted');
        this.classList.add('muted');
    }
});

// Replay
replayBtn.addEventListener('click', function() {
    portfolioVideo.currentTime = 0;
    portfolioVideo.play();
});

// Lecture automatique en mute au chargement
portfolioVideo.addEventListener('loadeddata', function() {
    this.muted = true;
    this.play().catch(e => {
        console.log("Lecture automatique bloquée:", e);
    });
});

// Gestion des erreurs vidéo
portfolioVideo.addEventListener('error', function(e) {
    console.error("Erreur vidéo:", e);
    alert("La vidéo n'a pas pu être chargée. Vérifie le chemin du fichier.");
});

// Contact form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message ! Iny vous répondra très prochainement.');
    contactForm.reset();
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    }
});