        const typingTexts = [
            "Carpe Diem - Seize the Opportunity",
            "Excellence in Education Since 1961",
            "Building Future Leaders",
            "95% WASSCE Success Rate",
            "Creating A Conducive Learning Environment For Holistic Development",
            "To Be A Centre Of Learning For Total Human Development",
            "Serene Environment",
            "Value learning community - VLC",
            "Proud Champions in Sports",
            "Award winning debators",
            "Award-Winning Science Programs"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingElement = document.getElementById('typingText');

        function type() {
            const currentText = typingTexts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % typingTexts.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        document.addEventListener('DOMContentLoaded', type);

        // Hero Slider
        let currentSlide = 0;
        const slides = document.querySelectorAll('.hero-section .slide');
        const dots = document.querySelectorAll('.slider-dot');
        let autoSlideInterval;

        function showSlide(n) {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function changeSlide(direction) {
            showSlide(currentSlide + direction);
            resetAutoSlide();
        }

        function goToSlide(n) {
            showSlide(n);
            resetAutoSlide();
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(() => changeSlide(1), 6000);
        }

        autoSlideInterval = setInterval(() => changeSlide(1), 6000);

        // Virtual Tour
        let currentTourSlide = 0;
        const tourSlides = document.querySelectorAll('.tour-slide');
        const tourDots = document.querySelectorAll('.tour-dot');
        let tourInterval;
        let tourPaused = false;

        function openTour() {
            document.getElementById('tourFullscreen').classList.add('active');
            document.body.style.overflow = 'hidden';
            startTour();
        }

        function closeTour() {
            document.getElementById('tourFullscreen').classList.remove('active');
            document.body.style.overflow = 'auto';
            clearInterval(tourInterval);
            tourPaused = false;
            document.querySelector('.tour-playpause i').className = 'fas fa-pause';
            currentTourSlide = 0;
            showTourSlide(0);
        }

        function showTourSlide(n) {
            tourSlides.forEach(s => s.classList.remove('active'));
            tourDots.forEach(d => d.classList.remove('active'));
            currentTourSlide = (n + tourSlides.length) % tourSlides.length;
            tourSlides[currentTourSlide].classList.add('active');
            tourDots[currentTourSlide].classList.add('active');
        }

        function nextTourSlide() {
            showTourSlide(currentTourSlide + 1);
            resetTourInterval();
        }

        function prevTourSlide() {
            showTourSlide(currentTourSlide - 1);
            resetTourInterval();
        }

        function goToTourSlide(n) {
            showTourSlide(n);
            resetTourInterval();
        }

        function startTour() {
            if (!tourPaused) {
                tourInterval = setInterval(() => {
                    nextTourSlide();
                }, 6000);
            }
        }

        function resetTourInterval() {
            clearInterval(tourInterval);
            if (!tourPaused) {
                tourInterval = setInterval(() => {
                    nextTourSlide();
                }, 6000);
            }
        }

        function toggleTourPlayPause() {
            tourPaused = !tourPaused;
            const icon = document.querySelector('.tour-playpause i');
            
            if (tourPaused) {
                clearInterval(tourInterval);
                icon.className = 'fas fa-play';
            } else {
                startTour();
                icon.className = 'fas fa-pause';
            }
        }

        // Navigation
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 100);
        });

        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('navLinks').classList.toggle('active');
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                if (this.getAttribute('href') !== '#') {
                    e.preventDefault();
                    document.getElementById('navLinks').classList.remove('active');
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Scroll to top
        const scrollTop = document.getElementById('scrollTop');
        window.addEventListener('scroll', () => {
            scrollTop.classList.toggle('visible', window.scrollY > 500);
        });
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Keyboard controls for tour
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('tourFullscreen').classList.contains('active')) {
                if (e.key === 'ArrowRight') nextTourSlide();
                if (e.key === 'ArrowLeft') prevTourSlide();
                if (e.key === 'Escape') closeTour();
                if (e.key === ' ') {
                    e.preventDefault();
                    toggleTourPlayPause();
                }
            }
        });
        function backtoApp(){
            window.location.href="index.html";
        }


document.getElementById('admissionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Application submitted successfully! You will receive a confirmation email shortly.');
    e.target.reset();
});