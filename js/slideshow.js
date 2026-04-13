// BEST Slideshow Script BY TURBO AND REA
class ThreeDSlideshow {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 20;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; 
        
        this.init();
    }

    init() {
        this.cacheElements();
        this.bindEvents();
        this.startAutoPlay();
    }

    cacheElements() {
        this.carousel = document.querySelector('.slideshow-carousel');
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.container = document.querySelector('.slideshow-container');
    }

    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        this.indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                const slideNum = parseInt(e.target.dataset.slide);
                this.goToSlide(slideNum);
            });
        });

        // Pausing autoplay on hover
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }

    updateSlides() {
        this.slides.forEach((slide, index) => {
            const slideNum = index + 1;
            slide.classList.remove('active', 'next', 'prev');
            
            if (slideNum === this.currentSlide) {
                slide.classList.add('active');
            } else if (slideNum === this.currentSlide + 1 || 
                       (this.currentSlide === this.totalSlides && slideNum === 1)) {
                slide.classList.add('next');
            } else {
                slide.classList.add('prev');
            }
        });

        // Updating indicators
        this.indicators.forEach(indicator => {
            indicator.classList.remove('active');
            if (parseInt(indicator.dataset.slide) === this.currentSlide) {
                indicator.classList.add('active');
            }
        });
    }

    nextSlide() {
        this.currentSlide = this.currentSlide === this.totalSlides ? 1 : this.currentSlide + 1;
        this.updateSlides();
        this.resetAutoPlay();
    }

    prevSlide() {
        this.currentSlide = this.currentSlide === 1 ? this.totalSlides : this.currentSlide - 1;
        this.updateSlides();
        this.resetAutoPlay();
    }

    goToSlide(slideNum) {
        if (slideNum >= 1 && slideNum <= this.totalSlides) {
            this.currentSlide = slideNum;
            this.updateSlides();
            this.resetAutoPlay();
        }
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Phrase switcher (Hero headline)
function heroTypewriter() {
    const phrases = [
        'Intelligent Software',
        'Data Driven Solutions',
        'High-Performance Architecture',
        'Next-Gen User Experiences',
        'AI-Powered Platforms'
    ];

    const el = document.getElementById('hero-typed');
    if (!el) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseDelay = 1200;

    function tick() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            charIndex = Math.max(0, charIndex - 1);
            el.textContent = current.slice(0, charIndex);
        } else {
            charIndex = Math.min(current.length, charIndex + 1);
            el.textContent = current.slice(0, charIndex);
        }

        if (!isDeleting && charIndex === current.length) {
            setTimeout(() => { isDeleting = true; tick(); }, pauseDelay);
            return;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, 300);
            return;
        }

        const delay = isDeleting ? deleteSpeed : typeSpeed;
        setTimeout(tick, delay);
    }

    tick();
}

function initTeamSlideshow() {
    const slideshows = document.querySelectorAll('.avatar-slideshow');

    slideshows.forEach(slideshow => {
        const images = slideshow.querySelectorAll('img');
        let currentIndex = 0;
        let intervalId = null;

        // Preload images to prevent loading delays
        images.forEach(img => {
            if (!img.complete) {
                img.style.opacity = '0';
                img.onload = () => img.style.opacity = '1';
            }
        });

        function showNextImage() {
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add('active');
        }

        slideshow.addEventListener('mouseenter', () => {
            if (intervalId) clearInterval(intervalId);
         
            setTimeout(() => {
                if (slideshow.matches(':hover')) { 
                    intervalId = setInterval(showNextImage, 1000); 
                }
            }, 200);
        });

        slideshow.addEventListener('mouseleave', () => {
            if (intervalId) {
                clearInterval(intervalId);
                intervalId = null;
            }
            // Reset to first image
            images.forEach(img => img.classList.remove('active'));
            images[0].classList.add('active');
            currentIndex = 0;
        });
    });
}

// Initialize slideshow and hero typewriter when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThreeDSlideshow();
    heroTypewriter();
    initTeamSlideshow();
});
