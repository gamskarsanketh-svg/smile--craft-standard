document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navMenu.style.padding = '20px';
            navMenu.style.boxShadow = 'var(--shadow-md)';
            
            navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = 'var(--primary-color)';
                link.style.padding = '10px 0';
            });
        } else {
            navMenu.style.display = '';
        }
    });

    // 2. Sticky Navbar & Scroll Effects
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if(navMenu.classList.contains('active')) {
                navMenu.style.display = '';
                navMenu.classList.remove('active');
            }

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        });
    });

    // 3. Advanced Scroll Animations & Scroll Spy
    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Scroll Spy Logic
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // 4. Testimonial Advanced Slider
    const slider = document.getElementById('testimonial-slider');
    const dots = document.querySelectorAll('.nav-dot');
    const cards = document.querySelectorAll('.testimo-card');
    let currentIndex = 0;

    if (slider && dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                // Update dots
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                
                // Update cards opacity
                cards.forEach(c => c.classList.remove('active'));
                cards[index].classList.add('active');

                // Move slider
                slider.style.transform = `translateX(-${index * 33.333}%)`;
                currentIndex = index;
            });
        });
        
        // Auto slide
        setInterval(() => {
            currentIndex = (currentIndex + 1) % dots.length;
            dots[currentIndex].click();
        }, 5000);
    }

    // 5. Before/After Image Comparison Slider
    initComparisons();

    function initComparisons() {
        var x, i;
        x = document.getElementsByClassName("img-comp-overlay");
        for (i = 0; i < x.length; i++) {
            compareImages(x[i]);
        }

        function compareImages(img) {
            var slider, img, clicked = 0, w, h;
            w = img.offsetWidth;
            h = img.offsetHeight;
            img.style.width = (w / 2) + "px";
            
            slider = document.getElementById("compare-slider");
            if(!slider) return;
            slider.style.top = (h / 2) - (slider.offsetHeight / 2) + "px";
            slider.style.left = (w / 2) - (slider.offsetWidth / 2) + "px";

            slider.addEventListener("mousedown", slideReady);
            window.addEventListener("mouseup", slideFinish);
            slider.addEventListener("touchstart", slideReady);
            window.addEventListener("touchend", slideFinish);

            function slideReady(e) {
                e.preventDefault();
                clicked = 1;
                window.addEventListener("mousemove", slideMove);
                window.addEventListener("touchmove", slideMove);
            }

            function slideFinish() {
                clicked = 0;
            }

            function slideMove(e) {
                var pos;
                if (clicked == 0) return false;
                pos = getCursorPos(e);
                if (pos < 0) pos = 0;
                if (pos > w) pos = w;
                slide(pos);
            }

            function getCursorPos(e) {
                var a, x = 0;
                e = (e.changedTouches) ? e.changedTouches[0] : e;
                a = img.getBoundingClientRect();
                x = e.pageX - a.left;
                x = x - window.pageXOffset;
                return x;
            }

            function slide(x) {
                img.style.width = x + "px";
                slider.style.left = img.offsetWidth - (slider.offsetWidth / 2) + "px";
            }
        }
    }

    // Window resize handler for before/after slider to recalculate widths
    window.addEventListener('resize', () => {
        // Debounce resize
        clearTimeout(window.resizeTimer);
        window.resizeTimer = setTimeout(() => {
            var overlays = document.getElementsByClassName("img-comp-overlay");
            if(overlays.length > 0) {
               overlays[0].style.width = "50%";
               const slider = document.getElementById("compare-slider");
               if(slider) {
                   slider.style.left = "50%";
                   // re-init
                   initComparisons();
               }
            }
        }, 250);
    });

    // Form Submission
    const form = document.getElementById('premium-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            
            setTimeout(() => {
                alert('Your private consultation request has been successfully received. Our concierge team will reach out to you within 2 hours.');
                btn.innerHTML = originalText;
                form.reset();
            }, 1000);
        });
    }
});
