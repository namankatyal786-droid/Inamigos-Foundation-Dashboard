/**
 * ==========================================================================
 * INAMIGOS FOUNDATION - CORE JAVASCRIPT CONTROLLER
 * Vanilla ES6+ Script for animations, interactions, and async updates.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    // Function to trigger animations for static hero elements
    const revealHeroContent = () => {
        const heroElements = document.querySelectorAll('.hero-section .fade-up-init');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('fade-up-active');
            }, 150 * (index + 1)); // Staggered entry
        });
    };

    // ==========================================================================
    // 1. PAGE LOADER FADE-OUT
    // ==========================================================================
    window.addEventListener('load', () => {
        const loader = document.getElementById('page-loader');
        if (loader) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
                revealHeroContent(); // Trigger hero text reveal after loader is gone
            }, 600);
        } else {
            revealHeroContent();
        }
    });

    // Safeguard fallback if load event has already fired or delays
    setTimeout(() => {
        const loader = document.getElementById('page-loader');
        if (loader && !loader.classList.contains('fade-out')) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
                revealHeroContent();
            }, 600);
        }
    }, 2500);


    // ==========================================================================
    // 2. FIXED NAVBAR DYNAMICS (Hide on scroll down, show on scroll up)
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Toggle dark background past 100px scroll
        if (currentScrollY > 100) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }

        // Hide/Show navbar on scrolling down/up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.classList.add('nav-hidden');
        } else {
            navbar.classList.remove('nav-hidden');
        }
        
        lastScrollY = currentScrollY;
    });


    // ==========================================================================
    // 3. RESPONSIVE MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-item');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close menu when a navigation item is clicked
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }


    // ==========================================================================
    // 4. FLOATING PARTICLE ENGINE (Hero Background Canvas)
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let mouse = { x: null, y: null, radius: 100 };

        // Handle resizing of hero area
        const resizeCanvas = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Track cursor positions relative to canvas
        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Particle blueprints class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2.5 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.opacity = Math.random() * 0.5 + 0.15;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wall collisions
                if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

                // Mouse interaction physics (subtle repulsion)
                if (mouse.x != null && mouse.y != null) {
                    let dx = this.x - mouse.x;
                    let dy = this.y - mouse.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let force = (mouse.radius - distance) / mouse.radius;
                        let directionX = dx / distance;
                        let directionY = dy / distance;
                        this.x += directionX * force * 1.5;
                        this.y += directionY * force * 1.5;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(46, 196, 182, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Initialize particles
        const initParticles = () => {
            particlesArray = [];
            let numberOfParticles = Math.min((canvas.width * canvas.height) / 11000, 100);
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        };
        initParticles();
        window.addEventListener('resize', initParticles);

        // Core animation ticking loop
        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach(particle => {
                particle.update();
                particle.draw();
            });
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }


    // ==========================================================================
    // 5. PROJECTS SECTION - DYNAMIC RENDERING & FILTERING SYSTEM
    // ==========================================================================
    const projectsData = [
        {
            id: 1,
            title: "BachpanSala",
            category: "people",
            description: "Providing quality foundational education, study materials, and customized learning environments to underprivileged children.",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
            volunteers: 45,
            tagClass: "badge-people"
        },
        {
            id: 2,
            title: "Udaan",
            category: "people",
            description: "Empowering rural women by conducting skill development workshops, basic digital training, and small scale trade capabilities.",
            image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=800",
            volunteers: 32,
            tagClass: "badge-people"
        },
        {
            id: 3,
            title: "Jeev",
            category: "animals",
            description: "Providing emergency street animal rescue services, medical welfare interventions, and extensive community feeding programs.",
            image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800",
            volunteers: 28,
            tagClass: "badge-animals"
        },
        {
            id: 4,
            title: "Sewa",
            category: "people",
            description: "Distributing hot nutritious meals, clean drinking water, and seasonal protective clothing to families in deep impoverishment.",
            image: "https://images.unsplash.com/photo-1469571486040-7a9b1373d77d?auto=format&fit=crop&q=80&w=800",
            volunteers: 50,
            tagClass: "badge-people"
        },
        {
            id: 5,
            title: "Prakriti",
            category: "environment",
            description: "Fostering environmental conservation through localized tree plantations, organic waste management, and global warming workshops.",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
            volunteers: 38,
            tagClass: "badge-environment"
        },
        {
            id: 6,
            title: "Vikas",
            category: "people",
            description: "Providing high-impact vocational training, basic coding courses, and soft-skill bootcamps to elevate youth employment.",
            image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800",
            volunteers: 30,
            tagClass: "badge-people"
        }
    ];

    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Renders custom project cards with HTML injects
    const renderProjects = (categoryFilter = 'all') => {
        if (!projectsGrid) return;
        
        projectsGrid.innerHTML = '';
        const filteredProjects = projectsData.filter(proj => categoryFilter === 'all' || proj.category === categoryFilter);

        filteredProjects.forEach(proj => {
            const projectCard = document.createElement('div');
            projectCard.className = `project-card glass-card fade-up-init`;
            projectCard.setAttribute('data-category', proj.category);
            
            projectCard.innerHTML = `
                <div class="project-img-container">
                    <span class="project-badge ${proj.tagClass}">${proj.category}</span>
                    <img src="${proj.image}" alt="${proj.title} project drive" class="project-img" loading="lazy">
                </div>
                <div class="project-body">
                    <h3>${proj.title}</h3>
                    <p>${proj.description}</p>
                    <div class="project-footer">
                        <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" class="project-link">
                            Support <i class="fa-solid fa-arrow-right-long"></i>
                        </a>
                        <span class="project-volunteers">
                            <i class="fa-solid fa-users"></i> ${proj.volunteers} Active
                        </span>
                    </div>
                </div>
            `;
            
            projectsGrid.appendChild(projectCard);
            
            // Subtle offset load animation trigger
            setTimeout(() => {
                projectCard.classList.add('fade-up-active');
            }, 80);
        });
    };

    // Initialize display values
    renderProjects('all');

    // Filter controls listening
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-filter');
            
            // Smooth transition render
            projectsGrid.style.opacity = 0;
            setTimeout(() => {
                renderProjects(category);
                projectsGrid.style.opacity = 1;
                projectsGrid.style.transition = 'opacity 0.3s ease';
            }, 250);
        });
    });


    // ==========================================================================
    // 6. SCROLL TRIGGERED STATISTICS COUNTER ANIMATOR
    // ==========================================================================
    const countersSection = document.getElementById('counters-section');
    const counterValues = document.querySelectorAll('.counter-value');
    let countersAnimated = false;

    const animateCounters = () => {
        counterValues.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            let current = 0;
            
            // Adjust counting increments and speeds per counter size
            const increment = target > 1000 ? Math.ceil(target / 80) : Math.ceil(target / 40);
            const speed = target > 1000 ? 20 : 40;

            const updateCount = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(updateCount);
                    // Add signs where appropriate
                    if (target === 200) counter.innerText = "200+";
                    else if (target === 50000) counter.innerText = "50,000+";
                    else counter.innerText = target;
                } else {
                    if (target > 1000) {
                        counter.innerText = current.toLocaleString();
                    } else {
                        counter.innerText = current;
                    }
                }
            }, speed);
        });
    };

    // IntersectionObserver tracks when statistics block becomes visible
    if (countersSection && counterValues.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        counterObserver.observe(countersSection);
    }


    // ==========================================================================
    // 7. RECENT EVENTS - ASYNC FETCH & TIMEOUT FALLBACK PIPELINE
    // ==========================================================================
    const localEventsData = [
        {
            title: "World Water Day 2025",
            date: "22 March 2025",
            description: "Clean Water, Safe Communities. InAmigos organized distribution of clean water filters and community-led health awareness seminars in 12 remote rural locations.",
            location: "Bilaspur Districts",
            image: "https://images.unsplash.com/photo-1541944743827-e04aa6427c33?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "International Day of Happiness 2025",
            date: "20 March 2025",
            description: "Spreading Smiles & Hope. Distributed learning kits, hygiene packs, nutritious meals, and toys to over 1,500 children living in slums.",
            location: "28 Local Centers",
            image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Women and Girls in Science Day 2025",
            date: "11 February 2025",
            description: "Breaking Gender Stereotypes. Conducted science demonstrations, digital coding labs, and career guidance workshops for over 800 schoolgirls.",
            location: "Chhattisgarh High Schools",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
        }
    ];

    const eventsWrapper = document.getElementById('events-wrapper');
    const syncBtn = document.getElementById('events-reload-btn');

    // Helper to get themed event icons
    const getEventIcon = (title) => {
        const t = title.toLowerCase();
        if (t.includes('water')) return 'fa-solid fa-droplet';
        if (t.includes('happiness') || t.includes('smile')) return 'fa-solid fa-face-smile';
        if (t.includes('science') || t.includes('girl') || t.includes('women')) return 'fa-solid fa-flask';
        return 'fa-solid fa-calendar-check';
    };

    // Renders the static cards to the wrapper
    const displayEventsList = (events) => {
        if (!eventsWrapper) return;
        eventsWrapper.innerHTML = '';
        
        const grid = document.createElement('div');
        grid.className = 'events-grid';
        
        events.forEach((ev, idx) => {
            const card = document.createElement('div');
            card.className = `event-card glass-card fade-up-init`;
            
            const iconClass = getEventIcon(ev.title);
            const fallbackImage = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800';
            
            card.innerHTML = `
                <div class="event-img-container">
                    <img src="${ev.image || fallbackImage}" alt="${ev.title} activity" class="event-img" loading="lazy">
                </div>
                <div class="event-card-inner">
                    <div class="event-icon-ring">
                        <i class="${iconClass}"></i>
                    </div>
                    <span class="event-date-badge"><i class="fa-regular fa-calendar-check"></i> ${ev.date}</span>
                    <h3>${ev.title}</h3>
                    <p>${ev.description}</p>
                    <div class="event-footer">
                        <span class="event-loc"><i class="fa-solid fa-location-arrow"></i> ${ev.location}</span>
                        <a href="https://forms.gle/AB4c1hLaDDmtrKGU7" target="_blank" class="event-share-btn">
                            Join Campaign <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            `;
            grid.appendChild(card);
            
            setTimeout(() => {
                card.classList.add('fade-up-active');
            }, idx * 100);
        });
        
        eventsWrapper.appendChild(grid);
    };

    // Load pipeline with Async Await & AbortController
    const fetchEventsPipeline = async () => {
        if (!eventsWrapper) return;
        
        // 1. Show dynamic loader spinner
        eventsWrapper.innerHTML = `
            <div class="events-loader">
                <div class="events-loader-spinner"></div>
                <p>Establishing secure sync link with NITI Aayog & official databases...</p>
            </div>
        `;

        // Create abort parameters to mimic 3-second network cutoff
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        try {
            // Attempt fetching from mock, non-existent server endpoint
            // This will deliberately trigger error/CORS/network failure
            const response = await fetch('https://inamigosfoundation.org.in/api/events.json', {
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error("Endpoint returned invalid headers");
            }
            
            const data = await response.json();
            displayEventsList(data);

        } catch (error) {
            clearTimeout(timeoutId);
            console.warn("Async synchronization failed, loading fallback pipeline...", error.message);
            
            // 2. Show beautiful error warning panel
            eventsWrapper.innerHTML = `
                <div class="events-error-box glass-card">
                    <i class="fa-solid fa-triangle-exclamation events-error-icon"></i>
                    <h3>Synchronization Interrupted</h3>
                    <p>Failed to establish a handshake with the remote database. Falling back to secure offline local repository...</p>
                    <button id="events-retry-btn" class="btn btn-secondary btn-sm"><i class="fa-solid fa-arrows-rotate"></i> Retry Connection</button>
                </div>
            `;

            // Setup manual retry button functionality
            const retryBtn = document.getElementById('events-retry-btn');
            if (retryBtn) {
                retryBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    fetchEventsPipeline();
                });
            }

            // 3. Keep error state visible for EXACTLY 1.2 seconds, then transition to offline local backup
            setTimeout(() => {
                const errorBox = eventsWrapper.querySelector('.events-error-box');
                if (errorBox) {
                    errorBox.style.opacity = 0;
                    errorBox.style.transform = 'translateY(15px)';
                    errorBox.style.transition = 'all 0.5s ease';
                    
                    setTimeout(() => {
                        displayEventsList(localEventsData);
                    }, 500);
                }
            }, 1200);
        }
    };

    // Execute on page load
    fetchEventsPipeline();

    // Re-trigger sync on manual action click
    if (syncBtn) {
        syncBtn.addEventListener('click', (e) => {
            e.preventDefault();
            fetchEventsPipeline();
        });
    }


    // ==========================================================================
    // 8. CONTACT FORM - LIVE INPUT VALIDATION & SIMULATED ASYNC HANDLER
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const submitBtnText = formSubmitBtn ? formSubmitBtn.querySelector('.btn-text') : null;
    const submitSpinner = formSubmitBtn ? formSubmitBtn.querySelector('.btn-loader-spinner') : null;
    const successBanner = document.getElementById('form-success-banner');
    const errorBanner = document.getElementById('form-error-banner');

    // Inputs selectors
    const inputName = document.getElementById('form-name');
    const inputEmail = document.getElementById('form-email');
    const selectSubject = document.getElementById('form-subject');
    const textareaMessage = document.getElementById('form-message');

    // Validation patterns
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    // Check validity of an individual node
    const checkInputValidity = (input, condition, errorId) => {
        if (condition) {
            input.classList.remove('is-invalid');
            return true;
        } else {
            input.classList.add('is-invalid');
            return false;
        }
    };

    // Event listeners to clear errors on keyup/change (dynamic UX)
    if (inputName) inputName.addEventListener('input', () => checkInputValidity(inputName, inputName.value.trim().length >= 3));
    if (inputEmail) inputEmail.addEventListener('input', () => checkInputValidity(inputEmail, validateEmail(inputEmail.value.trim())));
    if (selectSubject) selectSubject.addEventListener('change', () => checkInputValidity(selectSubject, selectSubject.value !== ''));
    if (textareaMessage) textareaMessage.addEventListener('input', () => checkInputValidity(textareaMessage, textareaMessage.value.trim().length >= 15));

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous popups
            if (successBanner) successBanner.classList.add('hidden');
            if (errorBanner) errorBanner.classList.add('hidden');

            // Perform batch validations
            const isNameValid = checkInputValidity(inputName, inputName.value.trim().length >= 3);
            const isEmailValid = checkInputValidity(inputEmail, validateEmail(inputEmail.value.trim()));
            const isSubjectValid = checkInputValidity(selectSubject, selectSubject.value !== '');
            const isMsgValid = checkInputValidity(textareaMessage, textareaMessage.value.trim().length >= 15);

            const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMsgValid;

            if (!isFormValid) {
                if (errorBanner) {
                    errorBanner.classList.remove('hidden');
                    errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                return;
            }

            // Valid Form - Transition Submit Button to Loading State
            if (formSubmitBtn && submitSpinner && submitBtnText) {
                formSubmitBtn.disabled = true;
                submitBtnText.classList.add('hidden');
                submitSpinner.classList.remove('hidden');
            }

            // Simulate server async communications delay
            setTimeout(() => {
                // Success outcome simulation
                if (formSubmitBtn && submitSpinner && submitBtnText) {
                    formSubmitBtn.disabled = false;
                    submitSpinner.classList.add('hidden');
                    submitBtnText.classList.remove('hidden');
                }

                // Show success feedback
                if (successBanner) {
                    successBanner.classList.remove('hidden');
                    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // Flush inputs
                contactForm.reset();

                // Dynamic fade out banner after 6 seconds
                setTimeout(() => {
                    if (successBanner) successBanner.classList.add('hidden');
                }, 6000);

            }, 1800);
        });
    }


    // ==========================================================================
    // 9. HIGH-FIDELITY SMOOTH INTERNAL SCROLL (Strict preventDefault + JS Scroller)
    // ==========================================================================
    // Capture all links pointing to local target tags and animate via JS
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Safeguard standard click logic if it points to empty anchor
            if (targetId === '#') return;

            e.preventDefault();

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate navbar height offset
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - navHeight + 5;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update navigation item active state on page scroll
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === targetId) {
                        item.classList.add('active');
                    }
                });
            }
        });
    });


    // ==========================================================================
    // 10. BACK-TO-TOP BUTTON DYNAMICS
    // ==========================================================================
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // ==========================================================================
    // 11. GENERAL SCROLL REVEAL OBSERVER (Fades in marked rows)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }
});
