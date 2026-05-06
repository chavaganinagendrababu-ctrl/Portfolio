// ==========================================
// Main Application Logic - CN_ANALYTICS UI
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initScrollReveal();
    initNavbar();
    initMobileMenu();
    initMouseGlow();
    initDashboardSim();
});

// 1. Typing Effect (Hero Section)
function initTypingEffect() {
    const text = "Aspiring Data Analyst | Python | SQL | Power BI";
    const el = document.querySelector('.typed-text');
    let idx = 0;
    
    function type() {
        if (idx < text.length) {
            el.innerHTML += text.charAt(idx);
            idx++;
            setTimeout(type, 100);
        }
    }
    // Start typing after short delay
    setTimeout(type, 1000);
}

// 2. Scroll Reveal & Number Counter
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const statNums = document.querySelectorAll('.stat-num');
    const skillFills = document.querySelectorAll('.skill-fill');
    
    let statsAnimated = false;
    let skillsAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Check if target contains stats
                if (entry.target.classList.contains('about-grid') || entry.target.querySelector('.stat-num')) {
                    if (!statsAnimated) {
                        animateNumbers(statNums);
                        statsAnimated = true;
                    }
                }
                
                // Check if target contains skills
                if (entry.target.classList.contains('skills-container') || entry.target.querySelector('.skill-fill')) {
                    if (!skillsAnimated) {
                        skillFills.forEach(fill => {
                            fill.style.width = fill.getAttribute('data-width');
                        });
                        skillsAnimated = true;
                    }
                }
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// 3. Number Counter Animation
function animateNumbers(elements) {
    elements.forEach(el => {
        const target = +el.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                el.innerText = target;
            }
        };
        updateCounter();
    });
}

// 4. Navbar Background on Scroll & Active Links
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky bg
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// 5. Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('bx-menu-alt-right');
            icon.classList.add('bx-x');
        } else {
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu-alt-right');
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu-alt-right');
        });
    });
}

// 6. Interactive Mouse Glow on Glass Cards
function initMouseGlow() {
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// 7. Fake Dashboard Data Simulator
function initDashboardSim() {
    const kpiSql = document.getElementById('kpi-sql');
    const dataCleanPct = document.getElementById('data-clean-pct');
    
    if(!kpiSql || !dataCleanPct) return;
    
    let sqlVal = 150;
    let cleanVal = 99;
    
    // Simulate live incoming data updates
    setInterval(() => {
        // Occasional increment for SQL Queries
        if (Math.random() > 0.6) {
            sqlVal += Math.floor(Math.random() * 3) + 1;
            kpiSql.innerText = sqlVal;
        }
        
        // Minor fluctuation in data cleanliness
        if (Math.random() > 0.8) {
            const dec = (Math.random() * 0.4).toFixed(1);
            dataCleanPct.innerText = (cleanVal - dec) + "%";
        } else {
            dataCleanPct.innerText = cleanVal + "%";
        }
    }, 3000);
}

