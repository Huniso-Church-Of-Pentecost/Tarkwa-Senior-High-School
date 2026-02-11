        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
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
            autoSlideInterval = setInterval(() => changeSlide(1), 5000);
        }

        autoSlideInterval = setInterval(() => changeSlide(1), 5000);

        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 100);
        });

        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('navLinks').classList.toggle('active');
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.getElementById('navLinks').classList.remove('active');
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            });
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.gallery-item, .stat-card, .tour-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s ease-out';
            observer.observe(el);
        });

        const scrollTop = document.getElementById('scrollTop');
        window.addEventListener('scroll', () => {
            scrollTop.classList.toggle('visible', window.scrollY > 500);
        });
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const number = entry.target.querySelector('.stat-number');
                    const value = parseInt(number.textContent.replace(/\D/g, ''));
                    if (!isNaN(value)) {
                        let start = 0;
                        const increment = value / (2000 / 16);
                        const timer = setInterval(() => {
                            start += increment;
                            if (start >= value) {
                                const suffix = number.textContent.match(/[+%a-z]+$/i);
                                number.textContent = value + (suffix ? suffix[0] : '');
                                clearInterval(timer);
                            } else {
                                const suffix = number.textContent.match(/[+%a-z]+$/i);
                                number.textContent = Math.floor(start) + (suffix ? suffix[0] : '');
                            }
                        }, 16);
                    }
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stat-card').forEach(card => statObserver.observe(card));
        
        function openTour(){
            window.location.href="tour.html"; 
        }
        function openAdmission(){
            window.location.href="admission.html";
        }
        function openGallery(){
            window.location.href="#gallery";
        }