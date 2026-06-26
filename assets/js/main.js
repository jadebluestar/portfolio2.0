// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const root = document.body;

function toggleTheme() {
    const currentTheme = root.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        root.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.setAttribute('data-tooltip', 'dark mode');
    } else {
        root.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.setAttribute('data-tooltip', 'light mode');
    }
}

themeToggle.addEventListener('click', toggleTheme);

// Falling Cherry Blossoms
const canvas = document.getElementById('blossom-canvas');
let ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
let petals = [];
const PETAL_COUNT = 45;

class Petal {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height - height;
        this.size = 10 + Math.random() * 15;  // WAS: 5 + Math.random() * 7 (BIGGER!)
        this.speedY = 0.2 + Math.random() * 0.5;  // Slower for bigger petals
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.01;
        this.opacity = 0.5 + Math.random() * 0.3;
        this.type = Math.floor(Math.random() * 3); // Different petal shapes
    }
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.beginPath();
        
        // More detailed petal shapes
        if (this.type === 0) {
            // Classic cherry petal
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(this.size/2, -this.size, this.size, 0);
            ctx.quadraticCurveTo(this.size/2, this.size, 0, 0);
        } else if (this.type === 1) {
            // Rounder petal
            ctx.ellipse(0, 0, this.size * 0.6, this.size * 0.8, 0, 0, Math.PI * 2);
        } else {
            // Pointed petal
            ctx.moveTo(0, -this.size);
            ctx.quadraticCurveTo(this.size * 0.5, -this.size * 0.3, 0, 0);
            ctx.quadraticCurveTo(-this.size * 0.5, -this.size * 0.3, 0, -this.size);
        }
        
        const isLight = document.body.getAttribute('data-theme') === 'light';
        ctx.fillStyle = `rgba(232, 111, 143, ${isLight ? 0.6 : 0.4})`;
        ctx.fill();
        
        // Add little center dot
        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 111, 143, ${isLight ? 0.8 : 0.6})`;
        ctx.arc(this.size * 0.3, this.size * 0.2, this.size * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotSpeed;
        if (this.y > height + 50) {
            this.y = -50;
            this.x = Math.random() * width;
        }
        if (this.x > width + 50) this.x = -50;
        if (this.x < -50) this.x = width + 50;
    }
}

function initPetals() {
    for (let i = 0; i < PETAL_COUNT; i++) petals.push(new Petal());
}

function animateBlossoms() {
    ctx.clearRect(0, 0, width, height);
    petals.forEach(p => { p.update(); p.draw(ctx); });
    requestAnimationFrame(animateBlossoms);
}

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
initPetals();
animateBlossoms();

// Watch for theme changes to update petal colors
const observer = new MutationObserver(() => {
    // Petals will use new colors on next draw
});
observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

// ========== DATA ==========

// Experience Timeline Data
const experiences = [
    {
        date: "June 2026 — August 2026",
        title: "Tech Intern",
        company: "Rasyn AI",
        desc: "Working on AI-driven products and systems at Rasyn AI, contributing to backend development, model integration, and product engineering."
    },
    {
        date: "April 2026 — Present",
        title: "Backend Developer Intern",
        company: "Cognera Technologies",
        desc: "Built and shipped 15+ production REST API endpoints with JWT authentication, rate-limiting middleware, and structured error handling. Optimized MongoDB aggregation pipelines reducing query response time by 35%."
    },
    {
        date: "2026",
        title: "Peer Reviewer",
        company: "IDEA 2026 — Intelligent Data Engineering & AI, Jio Institute",
        desc: "Served as a Technical Program Committee reviewer for IDEA 2026, an international Springer-published AI & data engineering conference (Dec 3–5, Navi Mumbai). Conducted double-blind peer reviews evaluating research quality, originality, and relevance across conference tracks."
    },
    {
        date: "2025 — Present",
        title: "Open Source Contributor",
        company: "mermaid-js · ossf · cognee & others",
        desc: "Active contributor across multiple open-source projects. Opened the first-ever issue on mermaid-js/mermaid-cli (bug: missing timeout in Iconify icon pack tests) and authored a fix PR. Contributed a significant fix to ossf/cve-bin-tool — carrying over revision history when VEX file inputs and outputs differ, receiving 26 review comments. Also contributed to cognee and other repositories."
    },
    {
        date: "March 2025 — December 2025",
        title: "PR Head",
        company: "ASME Student Section",
        desc: "Led public relations and outreach for the ASME Student Section, managing communications, organizing technical events, and representing the chapter externally."
    }
];

    // ========== PROJECTS DATA ==========
const projects = [
    {
        title: "VulnScope",
        date: "March 2026",
        desc: "AI-enhanced automated web application penetration testing framework. Chains Nmap → Nikto → SQLMap → custom probes, then uses LLM to generate developer-ready fix code with working PHP/Apache/nginx patches. Features Chrome extension and professional PDF reporting.",
        tech: ["Python", "Flask", "LLM", "Nmap", "SQLMap", "React"],
        links: [
            { text: "GitHub", url: "https://github.com/jadebluestar/vulnscope" },
            //{ text: "Demo", url: "#" }
        ]
    },
    {
        title: "Sole - Diabetic Foot Ulcer Detection",
        date: " April2026",
        desc: "Computer vision system using MobileNetV2 CNN to classify Wagner ulcer grades (1-4) with Grad-CAM heatmaps. Flask API with Claude AI assistant for patient alerts, trend analysis, and bilingual support (EN/HI).",
        tech: ["PyTorch", "Flask", "React", "Grad-CAM", "Claude API"],
        links: [
            { text: "GitHub", url: "https://github.com/jadebluestar/Sole" },
            //{ text: "Demo", url: "#" }
        ]
    },
    {
        title: "ASME Speed Modeling Platform",
        date: "November 2025",
        desc: "Production competition management system deployed at KLSGIT's ASME CAD modelling event. Handled 100+ concurrent users with realtime leaderboard, CAD file upload, automated scoring, and CSV export.",
        tech: ["React", "TypeScript", "Supabase", "Framer Motion", "TailwindCSS"],
        links: [
            { text: "GitHub", url: "https://github.com/jadebluestar/ASME-Speedmodelling-Event-Portal" },
           // { text: "Live Demo", url: "#" }
        ]
    },
    {
        title: "Vidyarthi Mitra - Campus ERP",
        date: "September 2025",
        desc: "Full-stack student management system with separate portals for students and admins. Features fee management, library with QR codes, hostel management, placements, gamification, and blockchain-backed certificate verification.",
        tech: ["Node.js", "Express", "MongoDB", "React", "TypeScript", "Docker"],
        links: [
            { text: "GitHub", url: "https://github.com/jadebluestar/Vidyarthi_Mitra" },
           // { text: "Demo", url: "#" }
        ]
    }
];

// Robotics Gallery Data (add your images to assets/images/robotics/)
const galleryItems = [
    { image: "assets/images/projects/poster.jpeg", caption: "Technical Poster Design - Winner" },
    { image: "assets/images/projects/bot.jpeg", caption: "Metal Sorting Device - Hyderabad" },
    { image: "assets/images/projects/robo.jpeg", caption: "Robowars - Jaipur" },
    { image: "assets/images/projects/speed.jpeg", caption: "Organized and Managed Events" },
    { image: "", caption: "Research — coming soon" }
];

// ========== RENDER FUNCTIONS ==========

function renderExperienceTimeline() {
    const container = document.getElementById('experienceTimeline');
    if (!container) return;
    
    container.innerHTML = experiences.map(exp => `
        <div class="timeline-event">
            <div class="event-date">${exp.date}</div>
            <div class="event-content">
                <div class="event-title">${exp.title}</div>
                <div class="event-company">${exp.company}</div>
                <div class="event-desc">${exp.desc}</div>
            </div>
        </div>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    
    container.innerHTML = projects.map(proj => `
        <div class="project-card">
            <div class="project-title">${proj.title}</div>
            <div class="project-date">${proj.date}</div>
            <div class="project-desc">${proj.desc}</div>
            <div class="project-tech">
                ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="project-links">
                ${proj.links.map(link => `<a href="${link.url}" target="_blank">${link.text} →</a>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderGallery() {
    const container = document.getElementById('galleryContainer');
    if (!container) return;
    
    container.innerHTML = galleryItems.map(item => `
        <div class="gallery-item" onclick="${item.image ? `showImageModal('${item.image}', '${item.caption}')` : ''}">
            ${item.image
                ? `<img src="${item.image}" class="gallery-image" alt="${item.caption}" onerror="this.style.background='var(--accent-muted)';this.removeAttribute('src')">`
                : `<div class="gallery-image gallery-placeholder"></div>`
            }
            <div class="gallery-caption">${item.caption}</div>
        </div>
    `).join('');
}

// Medium Blog Fetch with images
async function fetchMediumBlogs() {
    const container = document.getElementById('blogContainer');
    const mediumUsername = "jadebluestar"; 
    
    try {
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${mediumUsername}`);
        const data = await response.json();
        
        if (data.items && data.items.length > 0) {
            const topPosts = data.items.slice(0, 3);
            container.innerHTML = topPosts.map(post => {
                let thumbnail = post.thumbnail;
                if (!thumbnail && post.content) {
                    const imgMatch = post.content.match(/<img[^>]+src="([^">]+)"/);
                    if (imgMatch) thumbnail = imgMatch[1];
                }
                const date = new Date(post.pubDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                
                return `
                    <div class="blog-card">
                        <img src="${thumbnail || 'https://placehold.co/400x200/ffd9e4/7a4b5c?text=Medium+Post'}" class="blog-image" alt="${post.title}" onerror="this.src='https://placehold.co/400x200/ffd9e4/7a4b5c?text=Read+on+Medium'">
                        <div class="blog-content">
                            <div class="blog-title">${escapeHtml(post.title)}</div>
                            <div class="blog-date">${date}</div>
                        </div>
                    </div>
                `;
            }).join('');
        } else {
            container.innerHTML = '<div class="loading">no articles yet — check back soon ✦</div>';
        }
    } catch (error) {
        container.innerHTML = '<div class="loading">update medium username in main.js ✦</div>';
    }
}

function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Image Modal
function showImageModal(src, caption) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <img src="${src}" alt="${caption}" onerror="this.src='https://placehold.co/800x600/ffd9e4/7a4b5c?text=Image+Not+Found'">
        </div>
        <div class="modal-close">&times;</div>
    `;
    document.body.appendChild(modal);
    
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
}

// Resume Handler
// Resume Handler - Opens your actual resume PDF
document.getElementById('resumeBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    // Option 1: Open PDF in new tab
    window.open('assets/Fiona_Dsouza.pdf', '_blank');
    
    // Option 2: If you want to host it on Google Drive
    // window.open('https://drive.google.com/file/d/YOUR_FILE_ID/view', '_blank');
});

// Initialize
renderExperienceTimeline();
renderProjects();
renderGallery();
fetchMediumBlogs();

// Expose modal function globally
window.showImageModal = showImageModal;