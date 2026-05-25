// ==========================================================================
// Main Application Logic - CN_ANALYTICS UI Controller
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initScrollReveal();
    initNavbar();
    initMobileMenu();
    initMouseGlow();
    initDashboardSim();
    initSkillsTabs();
    initProjectAccordions();
    initEmailClipboard();
    initContactForm();
    initBackToTop();
});

// ==========================================================================
// 1. Dynamic Typing Effect (Hero Section Loops)
// ==========================================================================
function initTypingEffect() {
    const roles = [
        "Aspiring Data Analyst",
        "Machine Learning Engineer Intern",
        "Data-Driven Solutions Builder"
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
            typingSpeed = 40; // delete faster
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
            typingSpeed = 500; // Brief pause before typing next
        }

        setTimeout(type, typingSpeed);
    }
    
    setTimeout(type, 1000);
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
                
                // Trigger stats count up once visible
                if (entry.target.classList.contains('stats-grid') || entry.target.querySelector('.stat-num')) {
                    if (!statsAnimated) {
                        animateNumbers(statNums);
                        statsAnimated = true;
                    }
                }
                
                // Trigger skill bar animations if skill card is visible
                if (entry.target.classList.contains('skills-pane') || entry.target.querySelector('.skill-fill')) {
                    animateActiveSkillBars(entry.target);
                }
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Helper to animate progress bars in a pane
function animateActiveSkillBars(container) {
    const fills = container.querySelectorAll('.skill-fill');
    fills.forEach(fill => {
        fill.style.width = fill.getAttribute('data-width');
    });
}

// ==========================================================================
// 3. Number Counter Animation
// ==========================================================================
function animateNumbers(elements) {
    elements.forEach(el => {
        const target = +el.getAttribute('data-target');
        if (isNaN(target)) return;
        
        const duration = 1800; // ms
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;
        
        const timer = setInterval(() => {
            current += Math.ceil(target / 40); // larger increments for faster scroll feel
            if (current >= target) {
                el.innerText = target;
                clearInterval(timer);
            } else {
                el.innerText = current;
            }
        }, Math.max(stepTime, 20));
    });
}

// ==========================================================================
// 4. Navbar Sticky Handling & Active Link Highlighting
// ==========================================================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        // Sticky layout scroll shifts
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Dynamic anchor highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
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
// 5. Mobile Hamburger Navigation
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

    // Close menu upon item selection
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu-alt-right');
        });
    });
}

// ==========================================================================
// 6. Interactive Card Mouse Hover Lighting Effects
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
// 7. Interactive Skills Tab Switcher
// ==========================================================================
function initSkillsTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.skills-pane');
    
    if (!tabBtns.length || !panes.length) return;
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Deactivate all
            tabBtns.forEach(b => b.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));
            
            // Activate target
            btn.classList.add('active');
            const targetPane = document.getElementById(btn.getAttribute('data-tab'));
            if (targetPane) {
                targetPane.classList.add('active');
                // Trigger bar filling
                animateActiveSkillBars(targetPane);
            }
        });
    });
}

// ==========================================================================
// 8. Dynamic Dashboard Activity Simulator & Feed Logs
// ==========================================================================
function initDashboardSim() {
    const kpiSql = document.getElementById('kpi-sql');
    const dataCleanPct = document.getElementById('data-clean-pct');
    const feedContainer = document.getElementById('live-feed-activity');
    
    if (!kpiSql || !dataCleanPct || !feedContainer) return;
    
    let sqlVal = 150;
    let cleanVal = 99.4;
    
    // Initial feed logs
    const initialLogs = [
        "System initiated. ML environment loaded successfully.",
        "ETL pipeline connected to target PostgreSQL server.",
        "Retrieved customer dataset: size = 40,290 records.",
        "Model monitor calibrated. MAE error rate standard."
    ];
    
    initialLogs.forEach(log => {
        appendLogItem(feedContainer, log);
    });
    
    // Loop updates
    setInterval(() => {
        // Query counter increment
        if (Math.random() > 0.4) {
            sqlVal += Math.floor(Math.random() * 3) + 1;
            kpiSql.innerText = sqlVal + "+";
            
            // Log this action
            const logs = [
                `Optimized index on retail schema; query sped up.`,
                `Executed exploratory grouping SQL query on transaction table.`,
                `Refreshed analytical summary materialized views.`
            ];
            appendLogItem(feedContainer, logs[Math.floor(Math.random() * logs.length)]);
        }
        
        // Data Cleanliness slight fluctuations
        if (Math.random() > 0.75) {
            const dec = (Math.random() * 0.3).toFixed(2);
            dataCleanPct.innerText = (99.6 - dec) + "%";
            
            appendLogItem(feedContainer, `Deduplicated rows: Null anomaly fixed (cleaned ${dec}%).`);
        }
        
        // Random ML model monitoring log
        if (Math.random() > 0.8) {
            const acc = (94.2 + Math.random() * 0.8).toFixed(2);
            appendLogItem(feedContainer, `Model inference check: accuracy stable at ${acc}%.`);
        }
    }, 4500);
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
    
    // Cap log list items to conserve memory
    if (container.children.length > 5) {
        container.removeChild(container.lastChild);
    }
}

// ==========================================================================
// 9. Project Accordions Expand/Collapse Descriptions
// ==========================================================================
function initProjectAccordions() {
    const accordionBtns = document.querySelectorAll('.project-details-btn');
    
    accordionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.closest('.project-info');
            const expandable = parent.querySelector('.project-expandable');
            const icon = btn.querySelector('i');
            
            expandable.classList.toggle('active');
            
            if (expandable.classList.contains('active')) {
                expandable.style.maxHeight = expandable.scrollHeight + 'px';
                btn.innerHTML = `Collapse Details <i class='bx bx-chevron-up'></i>`;
            } else {
                expandable.style.maxHeight = '0px';
                btn.innerHTML = `Expand Details <i class='bx bx-chevron-down'></i>`;
            }
        });
    });
}

// ==========================================================================
// 10. Copy-to-Clipboard Email System
// ==========================================================================
function initEmailClipboard() {
    const copyTriggers = document.querySelectorAll('.email-copy-trigger');
    const toast = document.getElementById('toast');
    
    copyTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const email = "chavaganinagendrababu@gmail.com";
            
            navigator.clipboard.writeText(email).then(() => {
                showToast("Copied email coordinates to clipboard! 📋");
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
    }, 3000);
}

// ==========================================================================
// 11. Interactive Contact Form Interception
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Mock successful submission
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
// 12. Smooth Back to Top Scroll Button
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
