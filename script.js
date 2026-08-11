// ==========================================================================
// Main Application Logic - CN_AI Portfolio Controller
// Candidate: Chavagani Nagendrababu
// Target Positioning: AI/ML Engineer Intern | Data Science Intern | AI Developer
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initScrollReveal();
    initNavbar();
    initMobileMenu();
    initMouseGlow();
    initProjectFilters();
    initDashboardSim();
    initEmailClipboard();
    initContactForm();
    initBackToTop();
});

// ==========================================================================
// 1. Dynamic Typing Effect (Hero Section Roles)
// ==========================================================================
function initTypingEffect() {
    const roles = [
        "AI/ML Engineer Intern",
        "Data Science Intern",
        "AI Developer"
    ];
    
    const el = document.querySelector('.typed-text');
    if (!el) return;
    
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentRole = roles[roleIdx];
        
        if (isDeleting) {
            el.innerHTML = currentRole.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 40;
        } else {
            el.innerHTML = currentRole.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIdx === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            typingSpeed = 400; // Pause before next role
        }

        setTimeout(type, typingSpeed);
    }
    
    setTimeout(type, 800);
}

// ==========================================================================
// 2. Scroll Reveal & Intersection Observers
// ==========================================================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const statNums = document.querySelectorAll('.stat-num');
    
    let statsAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                if (!statsAnimated && (entry.target.classList.contains('project-impact') || entry.target.querySelector('.stat-num'))) {
                    animateNumbers(statNums);
                    statsAnimated = true;
                }
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Helper to animate count-up metrics
function animateNumbers(elements) {
    elements.forEach(el => {
        const target = +el.getAttribute('data-target');
        if (isNaN(target)) return;
        
        const duration = 1800;
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;
        
        const timer = setInterval(() => {
            current += Math.ceil(target / 40);
            if (current >= target) {
                el.innerText = target.toLocaleString();
                clearInterval(timer);
            } else {
                el.innerText = current.toLocaleString();
            }
        }, Math.max(stepTime, 20));
    });
}

// ==========================================================================
// 3. Navbar Sticky Handling & Active Link Highlighting
// ==========================================================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 220) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================================================
// 4. Mobile Hamburger Navigation
// ==========================================================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('bx-menu-alt-right', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu-alt-right');
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu-alt-right');
        });
    });
}

// ==========================================================================
// 5. Interactive Card Mouse Hover Lighting Effects
// ==========================================================================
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

// ==========================================================================
// 6. Interactive Project Category Filtering System
// ==========================================================================
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.filter-item');
    
    if (!filterBtns.length || !projectItems.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterVal = btn.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                const categories = item.getAttribute('data-category') || '';
                
                if (filterVal === 'all' || categories.includes(filterVal)) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ==========================================================================
// 7. Interactive Live Console Data Stream Simulator
// ==========================================================================
function initDashboardSim() {
    const feedContainer = document.getElementById('live-feed-activity');
    if (!feedContainer) return;
    
    const initialLogs = [
        "AI Inference Engine: Python 3.11 environment online.",
        "ClimateIQ Platform: Google Gemini AI & OpenWeatherMap APIs connected.",
        "Credit Risk ML Pipeline: Random Forest GridSearchCV ~79% test accuracy.",
        "DataTeach.ai Internship: Gen-AI prompt optimization pipeline verified."
    ];
    
    initialLogs.forEach(log => {
        appendLogItem(feedContainer, log);
    });
    
    const logPool = [
        "RAG Pipeline: Embedding query vector & retrieving top-k chunks.",
        "ClimateIQ Platform: Processed real-time weather recommendation prompt.",
        "Fake News Detector: Linear SVM confidence score evaluated.",
        "Credit Risk Model: Evaluated feature importances & confusion matrix.",
        "FastAPI Backend: Verified cached API response endpoints.",
        "Groq API Chatbot: Received low-latency LLM completion token stream."
    ];

    setInterval(() => {
        if (Math.random() > 0.45) {
            const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
            appendLogItem(feedContainer, randomLog);
        }
    }, 4000);
}

function appendLogItem(container, text) {
    const now = new Date();
    const timestamp = now.toTimeString().split(' ')[0];
    
    const feedItem = document.createElement('div');
    feedItem.className = 'feed-item';
    feedItem.innerHTML = `
        <span class="feed-timestamp">[${timestamp}]</span>
        <span class="feed-success">▶</span>
        <span class="feed-action">${text}</span>
    `;
    
    container.prepend(feedItem);
    
    if (container.children.length > 5) {
        container.removeChild(container.lastChild);
    }
}

// ==========================================================================
// 8. Email Clipboard Handler
// ==========================================================================
function initEmailClipboard() {
    const copyTriggers = document.querySelectorAll('.email-copy-trigger');
    
    copyTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const email = "chavaganinagendrababu@gmail.com";
            
            navigator.clipboard.writeText(email).then(() => {
                showToast("Copied email (chavaganinagendrababu@gmail.com) to clipboard! 📋");
            }).catch(err => {
                console.error("Clipboard failed: ", err);
            });
        });
    });
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.innerHTML = `<i class='bx bx-check-circle'></i> ${msg}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

// ==========================================================================
// 9. Contact Form Interception
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.querySelector('[name="name"]').value;
        const email = form.querySelector('[name="email"]').value;
        
        if (!name || !email) {
            showToast("Please fill in required fields.");
            return;
        }
        
        showToast(`Message received, ${name}! I'll get back to you soon.`);
        form.reset();
    });
}

// ==========================================================================
// 10. Smooth Back to Top Scroll Button
// ==========================================================================
function initBackToTop() {
    const backBtn = document.getElementById('back-to-top');
    if (!backBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backBtn.classList.add('show');
        } else {
            backBtn.classList.remove('show');
        }
    });
    
    backBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
