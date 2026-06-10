// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('show')) {
            navLinks.classList.remove('show');
        }
    });
});

// ========== PAGE 1: DEVELOPMENT WORKS ==========
if (document.getElementById('worksGrid')) {
    const works = [
        { 
            title: "Road Redevelopment Project", 
            desc: "Major road resurfacing and pothole repair initiative launched to improve traffic flow and reduce commuter inconvenience.", 
            area: "Dombivli East", 
            status: "Ongoing", 
            date: "2026", 
            img: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&h=250&fit=crop", 
            stats: "10km road completed" 
        },
        { 
            title: "Water Supply Monitoring Drive", 
            desc: "Special inspection conducted at Mohili Pump House to ensure uninterrupted water supply and accountability in civic operations.", 
            area: "Mohili Pump House", 
            status: "Completed", 
            date: "2026", 
            img: "https://images.unsplash.com/photo-1581093458791-9f3c3900df81?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1581093458791-9f3c3900df81?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1581093458791-9f3c3900df81?w=400&h=250&fit=crop", 
            stats: "24x7 water supply ensured" 
        },
        { 
            title: "Smart LED Street Lighting", 
            desc: "Installation of energy-efficient smart LED lighting systems for improved public safety.", 
            area: "Kalyan West", 
            status: "Phase 1 Completed", 
            date: "2026", 
            img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=250&fit=crop", 
            stats: "5000+ LED installed" 
        },
        { 
            title: "Sanitation & Cleanliness Campaign", 
            desc: "Large-scale cleanliness and waste management initiatives launched under the clean KDMC mission.", 
            area: "Multiple KDMC Wards", 
            status: "Active", 
            date: "2026", 
            img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop", 
            stats: "100% waste collection" 
        },
        { 
            title: "Women Welfare & Safety Initiative", 
            desc: "Programs focused on women empowerment, awareness, and safer public spaces across KDMC regions.", 
            area: "City-wide", 
            status: "Ongoing", 
            date: "2026", 
            img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=250&fit=crop", 
            stats: "50+ awareness camps" 
        },
        { 
            title: "Garden Beautification Project", 
            desc: "Renovation of public gardens and green spaces for families and senior citizens.", 
            area: "Multiple Locations", 
            status: "Completed", 
            date: "2025-2026", 
            img: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=400&h=250&fit=crop", 
            beforeImg: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=400&h=250&fit=crop", 
            afterImg: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=400&h=250&fit=crop", 
            stats: "12 gardens renovated" 
        }
    ];

    const grid = document.getElementById('worksGrid');
    works.forEach(work => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${work.img}" class="card-img" data-before="${work.beforeImg}" data-after="${work.afterImg}" data-title="${work.title}" data-desc="${work.desc}" data-stats="${work.stats}">
            <div class="card-content">
                <h3>${work.title}</h3>
                <p>${work.desc}</p>
                <span class="location-badge">${work.area}</span>
                <span class="status-badge">${work.status}</span>
                <div>${work.date}</div>
                <button class="btn-outline viewBtn">View Details</button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Modal logic - NOW SHOWS BOTH BEFORE AND AFTER IMAGES
    const modal = document.getElementById('workModal');
    const closeModal = document.querySelector('.close-modal');
    
    document.querySelectorAll('.viewBtn, .card-img').forEach(el => {
        el.addEventListener('click', (e) => {
            const cardDiv = el.closest('.card');
            const imgTag = cardDiv.querySelector('.card-img');
            const title = cardDiv.querySelector('h3').innerText;
            const desc = cardDiv.querySelector('p').innerText;
            const beforeImage = imgTag.dataset.before;
            const afterImage = imgTag.dataset.after;
            const stats = imgTag.dataset.stats;
            
            // Create modal content with BOTH before and after images side by side
            document.getElementById('modalBody').innerHTML = `
                <h3>${title}</h3>
                <div class="slider-container">
                    <div class="slider-box">
                        <h4>Before Work</h4>
                        <img src="${beforeImage}" alt="Before condition">
                        <p class="image-caption">Condition before development work</p>
                    </div>
                    <div class="slider-box">
                        <h4>After Work</h4>
                        <img src="${afterImage}" alt="After completion">
                        <p class="image-caption">Improved condition after work</p>
                    </div>
                </div>
                <p class="project-description">${desc}</p>
                <div class="progress-details">
                    <strong>Project Impact:</strong> ${stats || 'Benefiting thousands of citizens'}
                </div>
                <div class="project-meta">
                    <p><strong>Location:</strong> ${cardDiv.querySelector('.location-badge').innerText}</p>
                    <p><strong>Status:</strong> ${cardDiv.querySelector('.status-badge').innerText}</p>
                    <p><strong>Year:</strong> ${cardDiv.querySelector('.card-content div:first-of-type').innerText}</p>
                </div>
            `;
            modal.style.display = 'flex';
        });
    });
    
    if (closeModal) closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

    // Counters
    animateCounter('projectsCounter', 120);
    animateCounter('citizensCounter', 50000);
    animateCounter('wardsCounter', 30);
    animateCounter('progressCounter', 85);
}

// ========== PAGE 2: ABOUT & UPDATES ==========
if (document.getElementById('newsGrid')) {
    // Timeline
    const timeline = [
        { title: "Education", items: ["BMS Degree", "LLB from Siddharth College of Law", "LLM with First-Class Distinction"] },
        { title: "Political Journey", items: ["Active social worker in Kalyan-Dombivli", "Elected corporator from Atali Ward", "Re-elected for second term", "Appointed Mayor of KDMC in 2026"] },
        { title: "Administrative Focus", items: ["Transparency in governance", "Smart city infrastructure", "Women empowerment", "Water crisis management", "Cleanliness and sanitation reforms"] }
    ];
    const timelineContainer = document.getElementById('timelineContainer');
    if (timelineContainer) {
        timeline.forEach(t => {
            timelineContainer.innerHTML += `<div class="timeline-card"><h3>${t.title}</h3><ul>${t.items.map(i => `<li> ${i}</li>`).join('')}</ul></div>`;
        });
    }

    const news = [
        { headline: "Adv. Harshali Chaudhary Elected Unopposed as KDMC Mayor", date: "February 3, 2026", summary: "Following the restoration of elected governance in KDMC after six years, Adv. Harshali Vijay Chaudhary was elected unopposed as Mayor.", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=250&fit=crop" },
        { headline: "Mayor Conducts Surprise Inspection at Mohili Pump House", date: "March 2026", summary: "Mayor Harshali Chaudhary warned negligent officials during a surprise inspection aimed at improving water management systems.", img: "https://images.unsplash.com/photo-1581093458791-9f3c3900df81?w=400&h=250&fit=crop" },
        { headline: "Vision for a Clean & Smart KDMC", date: "February 2026", summary: "Mayor Chaudhary emphasized infrastructure upgrades, healthcare improvement, green development, and solving water supply issues through long-term planning.", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=250&fit=crop" }
    ];
    const newsGrid = document.getElementById('newsGrid');
    news.forEach(n => {
        newsGrid.innerHTML += `<div class="card"><img src="${n.img}" class="card-img"><div class="card-content"><h3>${n.headline}</h3><p>${n.date}</p><p>${n.summary}</p><button class="btn-outline">Read More</button></div></div>`;
    });

    // Social Feed
    const social = [
        { platform: "Inspection visit at ongoing road development work", likes: "2.5K", date: "2 hours ago" },
        { platform: "Meeting citizens regarding water supply concerns", likes: "1.8K", date: "1 day ago" },
        { platform: "Women empowerment awareness drive conducted successfully", likes: "3.2K", date: "3 days ago" }
    ];
    const socialDiv = document.getElementById('socialFeed');
    social.forEach(s => {
        socialDiv.innerHTML += `<div class="card"><div class="card-content"><p>${s.platform}</p><small>${s.likes} likes  ${s.date}</small></div></div>`;
    });

    // Activities
    const activities = [
        "February 3, 2026: Elected unopposed as Mayor of KDMC",
        "February 23, 2026: Inaugurated Local Self Government Training Centre",
        "March 2026: Led review meeting for Road Redevelopment Project",
        "April 2026: Announced Smart City Mission progress",
        "May 2026: Conducted surprise inspection at water pump house"
    ];
    const actDiv = document.getElementById('activityTimeline');
    activities.forEach(a => { actDiv.innerHTML += `<div class="timeline-item">${a}</div>`; });

    // Gallery
    const gallery = [
        "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=400&h=250&fit=crop",
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=250&fit=crop",
        "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=400&h=250&fit=crop"
    ];
    const galleryDiv = document.getElementById('galleryGrid');
    if (galleryDiv) {
        gallery.forEach(g => { galleryDiv.innerHTML += `<div class="card"><img src="${g}" class="card-img"></div>`; });
    }
}

// ========== PAGE 3: VISION 2030 ROADMAP ==========
if (document.getElementById('roadmapTimeline')) {
    const milestones = [
        { year: "2026", title: "Improve Water Supply Systems", desc: "Complete water connectivity projects and ensure 24/7 supply. Faster complaint resolution system.", progress: 40, benefit: "Clean water for all households" },
        { year: "2027", title: "Smart Road Infrastructure", desc: "Cement concreting of major roads, LED lighting expansion across all wards.", progress: 25, benefit: "Pothole-free, well-lit roads" },
        { year: "2028", title: "Digital Grievance Management", desc: "AI-based complaint redressal platform, smart traffic monitoring system.", progress: 15, benefit: "48-hour complaint resolution" },
        { year: "2029", title: "Green City Initiative", desc: "Public garden redevelopment, waste-to-energy plants, solar power integration.", progress: 20, benefit: "Sustainable environment" },
        { year: "2030", title: "Smart Civic Management Ecosystem", desc: "Fully integrated digital governance, sustainable urban planning completed.", progress: 10, benefit: "Citizen-first governance" }
    ];

    const timelineDiv = document.getElementById('roadmapTimeline');
    milestones.forEach(m => {
        timelineDiv.innerHTML += `
            <div class="roadmap-card">
                <div class="roadmap-year">${m.year}</div>
                <div style="flex:1">
                    <h3>${m.title}</h3>
                    <p>${m.desc}</p>
                    <div class="progress-bar"><div class="progress-fill" style="width:${m.progress}%"></div></div>
                    <p style="margin-top:8px; color:#e67e22;">Benefit: ${m.benefit}</p>
                </div>
            </div>
        `;
    });

    animateCounter('plannedProjects', 85);
    animateCounter('impactedCitizens', 500000);
    animateCounter('budgetAlloc', 1200);

    const futureCards = [
        { title: "Infrastructure", desc: "Smart roads, flyovers, and metro connectivity planned by 2028" },
        { title: "Healthcare", desc: "Multi-speciality hospitals and medical college facilities" },
        { title: "Education and Sports", desc: "Digital classrooms, sports city with Olympic facilities" },
        { title: "Environment", desc: "Green city initiative, solar-powered infrastructure" }
    ];
    const cardsContainer = document.getElementById('futureCards');
    if (cardsContainer) {
        futureCards.forEach(c => {
            cardsContainer.innerHTML += `<div class="card"><div class="card-content"><h3>${c.title}</h3><p>${c.desc}</p></div></div>`;
        });
    }
}

// Scroll to works button
if (document.getElementById('scrollToWorks')) {
    document.getElementById('scrollToWorks').addEventListener('click', () => {
        document.querySelector('.grid-3').scrollIntoView({ behavior: 'smooth' });
    });
}

// Testimonial slider
let testimonialIndex = 0;
const testimonials = [
    "The road redevelopment in Dombivli East has made commuting so much easier - Ramesh Patil, Dombivli",
    "Mayor Chaudhary's surprise inspection at the pump house shows her commitment to water supply - Sunita Desai, Kalyan",
    "Women safety initiatives have made a real difference in our neighborhood - Meera Joshi, Atali Ward"
];
const testimonialDiv = document.getElementById('testimonialSlider');
if (testimonialDiv) {
    setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % testimonials.length;
        testimonialDiv.innerHTML = `<div class="testimonial-card">${testimonials[testimonialIndex]}</div>`;
    }, 4000);
}

// Counter animation function
function animateCounter(id, target) {
    let el = document.getElementById(id);
    if (!el) return;
    let count = 0;
    let increment = target / 60;
    let interval = setInterval(() => {
        count += increment;
        if (count >= target) {
            el.innerText = target.toLocaleString();
            clearInterval(interval);
        } else {
            el.innerText = Math.floor(count).toLocaleString();
        }
    }, 30);
}