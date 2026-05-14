document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger animation
            menuToggle.classList.toggle('active');

            // Simple animation for hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    // --- Destination Gallery Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        // Trigger reflow for animation
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // --- Set Active Nav Link Based on Current Page ---
    const currentPage = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(link => {
        if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --- Inject Preloader and Cursor ---
    const preloaderHTML = `
        <div id="preloader">
            <div class="loader-logo"><i class="fa-solid fa-earth-americas"></i> Globe<span>trotter</span></div>
            <div class="loader-bar-container"><div class="loader-bar"></div></div>
        </div>
    `;
    const cursorHTML = `
        <div class="cursor-dot"></div>
        <div class="cursor-outline"></div>
    `;
    document.body.insertAdjacentHTML('afterbegin', preloaderHTML);
    // Only inject cursor if pointer is fine (desktop)
    if (window.matchMedia("(pointer: fine)").matches) {
        document.body.insertAdjacentHTML('beforeend', cursorHTML);
    }

    // --- Preloader Logic ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 1500); // Wait 1.5s to show the animation
    });

    // Fallback if load event already fired
    if (document.readyState === 'complete') {
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 1500);
    }

    // --- Custom Cursor Logic ---
    if (window.matchMedia("(pointer: fine)").matches) {
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Add a slight delay to the outline for a trailing effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover effect for links and buttons
        const hoverTargets = document.querySelectorAll('a, button, .dest-card, .package-card, .gallery-item, .filter-btn');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            target.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // --- 3D Tilt Effect on Cards ---
    const tiltCards = document.querySelectorAll('.dest-card, .package-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // --- Hero Parallax & Text Reveal ---
    // Apply text-reveal wrappers to main headings
    const heroH1 = document.querySelector('.hero h1');
    if (heroH1) {
        // Stop default CSS animation
        heroH1.style.animation = 'none';
        heroH1.style.opacity = '1';
        heroH1.innerHTML = `<span class="text-reveal-wrapper"><span class="text-reveal">${heroH1.innerHTML}</span></span>`;

        setTimeout(() => {
            const textReveal = document.querySelector('.text-reveal');
            if (textReveal) textReveal.classList.add('revealed');
        }, 1600); // Reveal after preloader
    }

    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        // Parallax background
        if (heroBg && scrollY < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrollY * 0.4}px) scale(1.1)`; // 0.4 speed
        }
    });

    // --- Destination Video Hover Effect ---
    const destItems = document.querySelectorAll('.gallery-item');
    destItems.forEach(item => {
        const video = item.querySelector('.hover-video');
        if (video) {
            // Play/pause logic
            item.addEventListener('mouseenter', () => {
                video.play().catch(e => console.log('Video play failed:', e));
                item.classList.add('video-playing');
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
                item.classList.remove('video-playing');
            });
        }
    });

    // --- Booking Form Submission ---
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get the submit button and original text
            const submitBtn = bookingForm.querySelector('.booking-submit');
            const originalText = submitBtn.innerHTML;

            // Change button to loading state
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.8';

            // Simulate network request
            setTimeout(() => {
                // Change to success state
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Booking Confirmed!';
                submitBtn.style.background = '#28a745';
                submitBtn.style.color = '#fff';

                // Reset form
                bookingForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.pointerEvents = 'auto';
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                }, 3000);
            }, 1500);
        });
    }

});