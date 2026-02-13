/* 
  FUTURISTIC PORTFOLIO SCRIPTS 
  Author: Ajay Krishna K
*/

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize Particles.js
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#00d4ff" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#bd00ff",
                "opacity": 0.4,
                "width": 1
            },
            "move": { "enable": true, "speed": 4 }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "repulse" },
                "onclick": { "enable": true, "mode": "push" }
            }
        }
    });

    // 2. Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-out-back',
        once: true
    });

    // 3. Typed.js Effect
    new Typed('#typing', {
        strings: ['Computer Engineering Student', 'Developer', 'Tech Explorer', 'Code Enthusiast'],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        backDelay: 2000
    });

    // 4. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
    });

    document.querySelectorAll('a, button, input, textarea, .project-card, .glass').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = "translate(-50%, -50%) scale(0)";
            follower.style.transform = "translate(-50%, -50%) scale(1.5)";
            follower.style.borderColor = "var(--secondary-color)";
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = "translate(-50%, -50%) scale(1)";
            follower.style.transform = "translate(-50%, -50%) scale(1)";
            follower.style.borderColor = "var(--primary-color)";
        });
    });

    // 5. Scroll Progress Bar
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        document.getElementById('progress-bar').style.width = progress + "%";

        // Scroll Top Button
        const scrollTopBtn = document.querySelector('.scroll-top');
        if (scrollTop > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    document.querySelector('.scroll-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 6. Navigation Logic
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // 7. Project Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.classList.contains(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 8. Animated Counters
    const statsSection = document.querySelector('#about');
    const counters = document.querySelectorAll('.counter');
    let started = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const inc = target / 100;

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            }
            updateCount();
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
            startCounters();
            started = true;
        }
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // 9. Tilt Effect Initialization
    VanillaTilt.init(document.querySelectorAll(".glass"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    });

    // --- Audio Control & Enter Site Logic ---
    const music = document.getElementById('bg-music');
    const enterBtn = document.getElementById('enter-site-btn');
    const introOverlay = document.getElementById('intro-overlay');
    const soundToggle = document.getElementById('sound-toggle');
    const soundIcon = soundToggle.querySelector('i');

    // Set volume (optional)
    music.volume = 0.5;

    // Enter Site
    enterBtn.addEventListener('click', () => {
        introOverlay.style.opacity = '0';
        introOverlay.style.visibility = 'hidden';

        // Try to play music
        music.play().then(() => {
            soundIcon.classList.remove('fa-volume-mute');
            soundIcon.classList.add('fa-volume-up');
        }).catch(error => {
            console.log("Audio play blocked (user interaction required):", error);
        });
    });

    // Sound Toggle
    soundToggle.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            soundIcon.classList.remove('fa-volume-mute');
            soundIcon.classList.add('fa-volume-up');
        } else {
            music.pause();
            soundIcon.classList.remove('fa-volume-up');
            soundIcon.classList.add('fa-volume-mute');
        }
    });

    // --- Theme Toggle Logic ---
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // Check local storage
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });

    // 10. Contact Form (Demo) - DISABLED to allow actual submission
    /*
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        btn.style.background = '#00ffaa';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            form.reset();
            alert('Message simulated sent! Connect backend for real functionality.');
        }, 3000);
    });
    */

});
