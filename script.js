document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle hamburger icon between bars and times
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            navbar.classList.add('scrolled'); // Ensure background is solid when menu opens
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            if (window.scrollY <= 50) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Close mobile menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Simple Reveal Animation on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply starting styles to elements to be revealed
    const revealElements = document.querySelectorAll('.feature-card, .workshop-text, .workshop-image-box');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // 5. Video Synchronization & Infinite Loop
    const video1 = document.getElementById('video1');
    const video2 = document.getElementById('video2');

    if (video1 && video2) {
        // Explicitly set loop to true
        video1.loop = true;
        video2.loop = true;

        const syncVideos = () => {
            // Only sync if both are playing and not near the very end/start boundary
            // to avoid jumping during the loop transition
            const diff = Math.abs(video1.currentTime - video2.currentTime);
            if (diff > 0.1 && diff < (video1.duration - 1)) {
                video2.currentTime = video1.currentTime;
            }
            
            // Force play if paused
            if (video1.paused) video1.play().catch(() => {});
            if (video2.paused) video2.play().catch(() => {});
        };

        // Fallback for loop failure
        const handleEnded = (v) => {
            v.currentTime = 0;
            v.play().catch(() => {});
        };

        video1.addEventListener('ended', () => handleEnded(video1));
        video2.addEventListener('ended', () => handleEnded(video2));

        // Sync seeking
        video1.addEventListener('seeking', () => {
            video2.currentTime = video1.currentTime;
        });

        // Periodic sync check and force play
        setInterval(syncVideos, 1000);

        // Resume playback when tab becomes visible
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                video1.play().catch(() => {});
                video2.play().catch(() => {});
            }
        });
        
        // Initial play attempt
        window.addEventListener('load', () => {
            video1.play().catch(() => {});
            video2.play().catch(() => {});
        });
    }
});