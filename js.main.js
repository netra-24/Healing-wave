// Hero Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    // ===== DISAPPEARING HEADER =====
    let lastScrollTop = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down & past 100px - hide header
            header.classList.add('hide');
            header.classList.remove('show');
        } else {
            // Scrolling up - show header
            header.classList.add('show');
            header.classList.remove('hide');
        }
        
        lastScrollTop = scrollTop;
    });

    // ===== HERO SLIDER =====
    // Select elements
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const slider = document.querySelector('.hero-slider');
    let currentSlide = 0;

    // Function to show slide
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Next & Previous slide functions
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto-rotate slides every 5 seconds
    let slideInterval = setInterval(nextSlide, 5000);

    // Pause auto-rotation on hover (desktop) and touch (mobile)
    if (slider) {
        // For desktop mouse hover
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });

        // For mobile touch
        slider.addEventListener('touchstart', () => clearInterval(slideInterval));
        slider.addEventListener('touchend', () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    // Button controls
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Touch support for mobile
        nextBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            nextSlide();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Touch support for mobile
        prevBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            prevSlide();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    // Initialize first slide
    if (slides.length > 0) {
        showSlide(0);
    }

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== MOBILE NAVIGATION TOUCH OPTIMIZATION =====
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('touchstart', function() {
            this.style.opacity = '0.7';
        });
        
        link.addEventListener('touchend', function() {
            this.style.opacity = '';
        });
    });

    // ===== FORM SUBMISSION HANDLING =====
    const contactForm = document.querySelector('.contact-form-section form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const message = this.querySelector('textarea[name="message"]');
            
            if (name && name.value.trim() === '') {
                alert('Please enter your name');
                name.focus();
                return;
            }
            
            if (email && email.value.trim() === '') {
                alert('Please enter your email');
                email.focus();
                return;
            }
            
            if (message && message.value.trim() === '') {
                alert('Please enter your message');
                message.focus();
                return;
            }
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // ===== MOBILE MENU TOGGLE (FOR FUTURE USE) =====
    // If you want to add a hamburger menu for mobile:
    /*
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    menuToggle.className = 'menu-toggle';
    document.querySelector('.header-container').appendChild(menuToggle);
    
    menuToggle.addEventListener('click', function() {
        document.querySelector('nav').classList.toggle('show');
    });
    */
});