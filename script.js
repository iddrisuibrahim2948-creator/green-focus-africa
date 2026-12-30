document.addEventListener('DOMContentLoaded', () => {
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    mobileToggle.addEventListener('click', () => {
        const isActive = mobileToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        mobileToggle.setAttribute('aria-expanded', isActive);
    });

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-links a, .nav-donate');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            mainNav.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            if (!item.getAttribute('href').startsWith('#')) return;
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // Number Counter Animation for Stats
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current).toLocaleString() + (target === 25000 || target === 2500 ? '+' : '');
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.innerText = target.toLocaleString() + (target === 25000 || target === 2500 ? '+' : '');
                }
            };
            updateCounter();
        });
    };

    // Intersection Observer to trigger counter animation
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                animateStats();
                hasAnimated = true;
            }
        }, { threshold: 0.5 });
        
        observer.observe(statsContainer);
    }

    // Scroll Reveal Animation Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Donation Tiers Interactivity
    const tierBtns = document.querySelectorAll('.tier-btn');
    tierBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all
            tierBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            const target = e.currentTarget;
            target.classList.add('active');
            
            if(target.classList.contains('custom-amount')) {
                const amount = prompt("Enter custom donation amount ($):", "100");
                if(amount && !isNaN(amount)) {
                    target.querySelector('span').textContent = '$' + amount;
                }
            }
        });
    });

    // Form Submissions: hand the message to WhatsApp
    const sendForm = (e) => {
        e.preventDefault();
        const lines = [...e.target.querySelectorAll('input, select, textarea')]
            .map(el => `${el.labels[0].textContent.replace('*', '').trim()}: ${el.value}`);
        const subject = e.target.id.split('-')[0];
        window.location.href = `https://wa.me/233553589745?text=${encodeURIComponent(`Website ${subject} form\n${lines.join('\n')}`)}`;
    };
    ['volunteer-form', 'volunteer-form-modal', 'contact-form', 'donate-form'].forEach(id =>
        document.getElementById(id)?.addEventListener('submit', sendForm));
    document.querySelector('#donate button:not(.tier-btn)')?.addEventListener('click', () => {
        window.location.href = 'donate.html';
    });

    // Program Modal Logic
    const readMoreBtns = document.querySelectorAll('.read-more');
    const modal = document.getElementById('program-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const closeModal = document.querySelector('.close-modal');

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalTitle.textContent = btn.getAttribute('data-title');
            modalDesc.textContent = btn.getAttribute('data-desc');
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const hideModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeModal?.addEventListener('click', hideModal);
    
    // Close on outside click
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Volunteer Modal Logic (mobile "Join Us" button)
    const joinUsBtn = document.getElementById('join-us-btn');
    const volunteerModal = document.getElementById('volunteer-modal');
    const closeVolunteerModal = document.querySelector('.close-volunteer-modal');

    if (joinUsBtn && volunteerModal) {
        joinUsBtn.addEventListener('click', () => {
            volunteerModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        const hideVolunteerModal = () => {
            volunteerModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        closeVolunteerModal.addEventListener('click', hideVolunteerModal);

        volunteerModal.addEventListener('click', (e) => {
            if (e.target === volunteerModal) {
                hideVolunteerModal();
            }
        });
    }
});
