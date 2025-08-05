// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmoothScrolling();

    initSkillBars();
    initProjectModals();
    initSkillModals();
    initScrollAnimations();
});

// Theme Management - Automatic System Preference Detection
function initTheme() {
    const html = document.documentElement;
    
    // Check for system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set theme based on system preference
    html.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    });
}

// Initialize theme when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Enhanced navbar scroll effect with smooth transitions
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const scrolled = window.scrollY;
        
        if (scrolled > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
            navbar.style.backdropFilter = 'blur(5px)';
        }
        
        // Add scroll-to-top button when scrolled down
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        if (scrolled > 500) {
            if (!scrollTopBtn) {
                createScrollToTopButton();
            } else {
                scrollTopBtn.style.opacity = '1';
                scrollTopBtn.style.transform = 'translateY(0)';
            }
        } else if (scrollTopBtn) {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.transform = 'translateY(20px)';
        }
    });
}

// Smooth scrolling
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Global scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Open resume function
function openResume() {
    // Check if resume file exists
    const resumePath = 'Akash Sankareswaran_Resume.pdf';
    
    // Try to open the resume in a new tab for preview
    const link = document.createElement('a');
    link.href = resumePath;
    link.target = '_blank';
    
    // Check if file exists before opening
    fetch(resumePath, { method: 'HEAD' })
        .then(response => {
            if (response.ok) {
                link.click();
            } else {
                // If file doesn't exist, show an alert
                alert('Resume file not found. Please ensure "Akash Sankareswaran_Resume.pdf" is in the portfolio directory.');
            }
        })
        .catch(() => {
            alert('Resume file not found. Please ensure "Akash Sankareswaran_Resume.pdf" is in the portfolio directory.');
        });
}

// Initialize skill bar animations
function initSkillBarAnimations() {
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillItems = document.querySelectorAll('.skill-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate skill item appearance
                if (entry.target.classList.contains('skill-item')) {
                    entry.target.classList.add('visible');
                }
                
                // Animate skill bar progress
                if (entry.target.classList.contains('skill-progress')) {
                    const progressBar = entry.target;
                    const width = progressBar.style.width;
                    progressBar.style.width = '0%';
                    
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 100);
                }
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
    skillItems.forEach(item => observer.observe(item));
}

// 3D Avatar Scene with multiple objects
function init3DAvatar() {
    const container = document.getElementById('avatar-scene');
    if (!container) return;

    // Create a 3D scene with Three.js
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(300, 300);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Create multiple 3D objects
    const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const sphereGeometry = new THREE.SphereGeometry(0.8, 32, 32);
    const torusGeometry = new THREE.TorusGeometry(1, 0.3, 16, 100);

    const material1 = new THREE.MeshPhongMaterial({ 
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.8,
        wireframe: true
    });
    
    const material2 = new THREE.MeshPhongMaterial({ 
        color: 0x0099cc,
        transparent: true,
        opacity: 0.6,
        wireframe: true
    });
    
    const material3 = new THREE.MeshPhongMaterial({ 
        color: 0x00ffff,
        transparent: true,
        opacity: 0.7,
        wireframe: true
    });

    const cube = new THREE.Mesh(cubeGeometry, material1);
    const sphere = new THREE.Mesh(sphereGeometry, material2);
    const torus = new THREE.Mesh(torusGeometry, material3);

    cube.position.set(-2, 0, 0);
    sphere.position.set(2, 0, 0);
    torus.position.set(0, 0, 0);

    scene.add(cube);
    scene.add(sphere);
    scene.add(torus);

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x00d4ff, 1, 100);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);

    camera.position.z = 8;

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        cube.rotation.x += 0.02;
        cube.rotation.y += 0.01;
        
        sphere.rotation.x += 0.01;
        sphere.rotation.y += 0.02;
        
        torus.rotation.x += 0.015;
        torus.rotation.z += 0.01;
        
        renderer.render(scene, camera);
    }
    
    animate();

    // Add hover effects
    container.addEventListener('mouseenter', () => {
        gsap.to(cube.rotation, {
            x: cube.rotation.x + Math.PI * 2,
            y: cube.rotation.y + Math.PI * 2,
            duration: 1.5,
            ease: "power2.out"
        });
        
        gsap.to(sphere.rotation, {
            x: sphere.rotation.x + Math.PI * 2,
            y: sphere.rotation.y + Math.PI * 2,
            duration: 1.5,
            ease: "power2.out"
        });
        
        gsap.to(torus.rotation, {
            x: torus.rotation.x + Math.PI * 2,
            z: torus.rotation.z + Math.PI * 2,
            duration: 1.5,
            ease: "power2.out"
        });
    });
}

// Skill bars animation
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('click', () => {
            const skillName = item.getAttribute('data-skill');
            showSkillModal(skillName);
        });
        
        // Make skills visible by default
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
        item.style.filter = 'blur(0px)';
    });
}


// Skill modals
function initSkillModals() {
    const modal = document.getElementById('skill-modal');
    const modalContent = document.getElementById('skill-modal-content');
    const closeBtn = modal.querySelector('.close');

    const skillData = {
        'Java': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['Core Java Programming', 'Basic Applications', 'Console Programs'],
            description: 'Strong foundation in Java programming fundamentals. Proficient in core Java concepts and basic application development.'
        },
        'Python': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['Python Programming', 'Basic Scripts', 'Console Applications'],
            description: 'Solid understanding of Python programming fundamentals. Experience in writing basic Python scripts and console applications.'
        },
        'C': {
            level: 'Advanced',
            experience: '2+ years',
            projects: ['System Programming', 'Console Applications', 'Basic Algorithms'],
            description: 'Strong proficiency in C programming. Experience in system-level programming and console application development.'
        },
        'OOPS': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['Object-Oriented Design', 'Class Implementation', 'Inheritance & Polymorphism'],
            description: 'Good understanding of Object-Oriented Programming concepts including classes, inheritance, polymorphism, and encapsulation.'
        },
        'DSA': {
            level: 'Beginner',
            experience: '6+ months',
            projects: ['Basic Data Structures', 'Simple Algorithms', 'Problem Solving'],
            description: 'Basic understanding of fundamental data structures and algorithms. Currently learning and improving problem-solving skills.'
        },
        'HTML/CSS': {
            level: 'Advanced',
            experience: '2+ years',
            projects: ['Responsive Websites', 'UI/UX Design', 'Frontend Development'],
            description: 'Expert in creating responsive and modern web interfaces with HTML5 and CSS3.'
        },
        'JavaScript': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['Frontend Development', 'Basic Web Applications', 'DOM Manipulation'],
            description: 'Good understanding of JavaScript fundamentals, DOM manipulation, and basic web application development.'
        },
        'Prompt Engineering': {
            level: 'Advanced',
            experience: '1+ years',
            projects: ['AI Interaction', 'Prompt Design', 'AI Applications'],
            description: 'Expert in prompt engineering and AI interaction. Skilled in designing effective prompts for various AI applications.'
        },
        'Linux': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['System Administration', 'Command Line', 'Basic Scripting'],
            description: 'Proficient in Linux system administration, command-line operations, and basic shell scripting.'
        },
        'Git': {
            level: 'Intermediate',
            experience: '1+ years',
            projects: ['Version Control', 'Collaborative Development', 'Repository Management'],
            description: 'Proficient in Git version control and GitHub for collaborative software development and repository management.'
        }
    };

    function showSkillModal(skillName) {
        const skill = skillData[skillName];
        
        if (skill) {
            modalContent.innerHTML = `
                <h2>${skillName}</h2>
                <div class="skill-info">
                    <div class="skill-level">
                        <strong>Level:</strong> ${skill.level}
                    </div>
                </div>
                
                <div class="skill-description">
                    <h3>Description</h3>
                    <p>${skill.description}</p>
                </div>
                
                <div class="skill-projects">
                    <h3>Projects & Applications</h3>
                    <ul>
                        ${skill.projects.map(project => `<li>${project}</li>`).join('')}
                    </ul>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Make showSkillModal globally available
    window.showSkillModal = showSkillModal;
}

// Project data for detailed descriptions
const projectData = {
    'prok-networking': {
        title: 'PROK Networking App',
        description: 'Professional networking platform for connecting professionals and businesses.',
        technologies: ['JavaScript', 'HTML/CSS', 'Web Development'],
        link: 'https://prok-frontend-06vb.onrender.com',
        detailedDescription: `
            <h2>Prok Networking</h2>
            <h3>Overview</h3>
            <p>Prok Networking is a professional networking platform inspired by LinkedIn, designed to connect users, enable seamless interaction, and provide a secure environment for professional engagement. The project was developed using Cursor AI for AI-assisted coding, ensuring rapid prototyping and clean, maintainable code, and deployed on Render for high availability.</p>
            
            <h3>Detailed Features</h3>
            <h4>User Authentication & Security:</h4>
            <ul>
                <li>Implemented secure login and signup functionality with proper input validation.</li>
                <li>Integrated session management to keep user accounts protected.</li>
                <li>Ensured encrypted storage of credentials.</li>
            </ul>
            
            <h4>Profile Management:</h4>
            <ul>
                <li>Users can create, edit, and update their profiles with details such as name, bio, and skills.</li>
                <li>Added profile image support for better personalization.</li>
            </ul>
            
            <h4>Networking Features:</h4>
            <ul>
                <li>Users can search and connect with other professionals.</li>
                <li>Enabled real-time posting and feed updates to share professional updates and content.</li>
            </ul>
            
            <h4>Scalable Deployment:</h4>
            <ul>
                <li>Hosted the application on Render with optimized server-side configuration.</li>
                <li>Ensured smooth performance and accessibility.</li>
            </ul>
            
            <div class="tech-stack">
                <h4>Tech Stack</h4>
                <p>Cursor AI • Render • Full-Stack Development • Authentication • Database Integration</p>
            </div>
            
            <div class="outcomes">
                <h4>Outcomes</h4>
                <ul>
                    <li>Successfully created a scalable, LinkedIn-style networking platform demonstrating strong full-stack development skills.</li>
                    <li>Gained hands-on experience in building secure authentication systems, scalable deployment, and AI-assisted feature implementation.</li>
                </ul>
            </div>
            
            <div class="impact-highlights">
                <h4>Impact Highlights</h4>
                <p>🔒 Robust authentication and secure sessions</p>
                <p>⏱ Rapid development with AI-assisted coding</p>
                <p>🌐 Scalable cloud deployment for production use</p>
            </div>
        `
    },
    'dockkyy': {
        title: 'User Admin Document Upload & View',
        description: 'Document management system with user authentication and file handling.',
        technologies: ['JavaScript', 'HTML/CSS', 'File Management'],
        link: 'https://dockkyy.onrender.com',
        detailedDescription: `
            <h2>Dockkyy</h2>
            <h3>Overview</h3>
            <p>Dockkyy is a secure document management platform built to store, organize, and retrieve files with proper access control. Designed for administrators to manage documents efficiently, this project emphasizes security, user access control, and a clean, user-friendly interface.</p>
            
            <h3>Detailed Features</h3>
            <h4>File Upload & Storage:</h4>
            <ul>
                <li>Enabled secure file uploads with format and size validation.</li>
                <li>Implemented organized storage for easy retrieval.</li>
            </ul>
            
            <h4>Admin Access Control:</h4>
            <ul>
                <li>Developed role-based access permissions ensuring that only authorized admins can manage documents.</li>
                <li>Created an admin dashboard for quick access and monitoring.</li>
            </ul>
            
            <h4>Document Retrieval & Management:</h4>
            <ul>
                <li>Search functionality for locating files quickly.</li>
                <li>Categorization and tagging for streamlined file organization.</li>
            </ul>
            
            <h4>AI-Assisted Development:</h4>
            <ul>
                <li>Leveraged Cursor AI to accelerate development and ensure clean, well-structured code.</li>
            </ul>
            
            <div class="tech-stack">
                <h4>Tech Stack</h4>
                <p>Cursor AI • Render • Full-Stack Development • File Management • Role-Based Authentication</p>
            </div>
            
            <div class="outcomes">
                <h4>Outcomes</h4>
                <ul>
                    <li>Delivered a secure and efficient document management platform demonstrating strong backend and access-control implementation skills.</li>
                    <li>Showcased the ability to build scalable admin tools and integrate secure file-handling mechanisms.</li>
                </ul>
            </div>
            
            <div class="impact-highlights">
                <h4>Impact Highlights</h4>
                <p>🔐 Role-based access for admins</p>
                <p>⚡ Accelerated development using AI-assisted coding</p>
                <p>📂 Structured document management and retrieval</p>
            </div>
        `
    },
    'blockbuster-game': {
        title: 'Blockbuster Game Mini Project',
        description: 'Interactive gaming application with modern UI and engaging gameplay.',
        technologies: ['JavaScript', 'HTML5', 'CSS3'],
        link: null,
        detailedDescription: `
            <h2>Blockbuster Game</h2>
            <h3>Overview</h3>
            <p>Blockbuster is a browser-based arcade game inspired by classic brick-breaking games. Built using JavaScript, HTML, and CSS, this project demonstrates strong logic-building, real-time interaction handling, and the integration of AI-assisted coding for rapid feature development.</p>
            
            <h3>Detailed Features</h3>
            <h4>Core Gameplay Mechanics:</h4>
            <ul>
                <li>Paddle mechanics for smooth horizontal movement.</li>
                <li>Ball physics including speed variation and angle-based bouncing.</li>
                <li>Brick layout generation and real-time collision detection.</li>
            </ul>
            
            <h4>Scoring System & Difficulty:</h4>
            <ul>
                <li>Implemented score tracking with point increments for every brick destroyed.</li>
                <li>Added progressive difficulty scaling with increasing ball speed.</li>
            </ul>
            
            <h4>Game Loop & Controls:</h4>
            <ul>
                <li>Built a continuous game loop for rendering and interaction handling.</li>
                <li>Integrated keyboard input for responsive paddle control.</li>
            </ul>
            
            <h4>AI-Assisted Development:</h4>
            <ul>
                <li>Utilized ChatGPT and GitHub Copilot for debugging, optimization, and generating modular, reusable code.</li>
            </ul>
            
            <div class="tech-stack">
                <h4>Tech Stack</h4>
                <p>JavaScript • HTML • CSS • VS Code • ChatGPT • GitHub Copilot</p>
            </div>
            
            <div class="outcomes">
                <h4>Outcomes</h4>
                <ul>
                    <li>Successfully developed a fully functional arcade game demonstrating strong programming fundamentals.</li>
                    <li>Enhanced skills in event-driven programming, collision detection, and modular code structure.</li>
                </ul>
            </div>
            
            <div class="impact-highlights">
                <h4>Impact Highlights</h4>
                <p>🎮 Smooth 60+ FPS gameplay</p>
                <p>🛠 Built entirely from scratch using JavaScript</p>
                <p>🚀 AI-assisted debugging and optimization</p>
            </div>
        `
    }
};

// Function to show project details modal
function showProjectDetails(projectId) {
    const modal = document.getElementById('project-details-modal');
    const contentDiv = document.getElementById('project-details-content');
    const project = projectData[projectId];
    
    if (project) {
        contentDiv.innerHTML = project.detailedDescription;
        
        // Add View Live button if link exists
        if (project.link) {
            const viewLiveBtn = document.createElement('a');
            viewLiveBtn.href = project.link;
            viewLiveBtn.target = '_blank';
            viewLiveBtn.className = 'view-live-btn';
            viewLiveBtn.textContent = 'View Live';
            contentDiv.appendChild(viewLiveBtn);
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Initialize project details modal
function initProjectDetailsModal() {
    const modal = document.getElementById('project-details-modal');
    const closeBtn = modal.querySelector('.close');
    
    // Close modal when clicking on X
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Make function globally available
window.showProjectDetails = showProjectDetails;



// Advanced scroll animations inspired by modern portfolios
function initScrollAnimations() {
    // Enhanced observer options for smoother animations
    const observerOptions = {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const delay = target.dataset.delay || 0;
                
                setTimeout(() => {
                    target.style.opacity = '1';
                    target.style.transform = 'translateY(0) scale(1)';
                    target.style.filter = 'blur(0px)';
                }, delay);
            }
        });
    }, observerOptions);

    // Parallax effect for sections
    const parallaxSections = document.querySelectorAll('.section-parallax');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxSections.forEach(section => {
            const rate = scrolled * -0.5;
            section.style.transform = `translateY(${rate}px)`;
        });
    });

    // Smooth reveal for sections with staggered animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px) scale(0.95)';
        section.style.filter = 'blur(5px)';
        section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), filter 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        section.dataset.delay = index * 100;
        observer.observe(section);
    });

    // Enhanced timeline items with slide-in effect
    const timelineItems = document.querySelectorAll('.timeline-item, .education-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px) scale(0.9)';
        item.style.filter = 'blur(3px)';
        item.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), filter 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        item.dataset.delay = index * 150;
        observer.observe(item);
    });

    // Project cards with scale and fade effect
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px) scale(0.9)';
        card.style.filter = 'blur(2px)';
        card.style.transition = 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), filter 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
        card.dataset.delay = index * 120;
        observer.observe(card);
    });

    // Certification cards with bounce effect
    const cards = document.querySelectorAll('.certification-card, .achievement-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        card.style.filter = 'blur(2px)';
        card.style.transition = 'opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        card.dataset.delay = index * 100;
        observer.observe(card);
    });

    // Skill items with staggered reveal
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px) scale(0.9)';
        item.style.filter = 'blur(1px)';
        item.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), filter 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        item.dataset.delay = index * 80;
        observer.observe(item);
    });

    // Smooth scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #00d4ff, #0099cc);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}



// Create scroll-to-top button
function createScrollToTopButton() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.id = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00d4ff, #0099cc);
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
    `;
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollTopBtn.addEventListener('mouseenter', () => {
        scrollTopBtn.style.transform = 'translateY(-3px) scale(1.1)';
        scrollTopBtn.style.boxShadow = '0 8px 25px rgba(0, 212, 255, 0.4)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', () => {
        scrollTopBtn.style.transform = 'translateY(0) scale(1)';
        scrollTopBtn.style.boxShadow = '0 4px 15px rgba(0, 212, 255, 0.3)';
    });
    
    document.body.appendChild(scrollTopBtn);
    
    // Animate in
    setTimeout(() => {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'translateY(0)';
    }, 100);
}

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Unity and MetaMask-style parallax effects
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Home section parallax
        const homeSection = document.querySelector('.home-section');
        if (homeSection) {
            const rate = scrolled * -0.5;
            homeSection.style.transform = `translateY(${rate}px)`;
        }
        
        // MetaMask-style parallax layers
        const parallaxLayers = document.querySelectorAll('.parallax-layer');
        parallaxLayers.forEach((layer, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = -(scrolled * speed);
            layer.style.transform = `translateY(${yPos}px)`;
        });
        
        // Unity-style floating elements movement
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.1);
            const xPos = Math.sin(scrolled * 0.001 * speed) * 20;
            const yPos = Math.cos(scrolled * 0.001 * speed) * 15;
            element.style.transform = `translate(${xPos}px, ${yPos}px)`;
        });
    });

    // Typing effect for tagline
    const tagline = document.querySelector('.tagline');
    if (tagline) {
        const text = tagline.textContent;
        tagline.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                tagline.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing after initial animations
        setTimeout(typeWriter, 2000);
    }



    // Add particle effect to home section
    createParticles();
    
    // Add floating 3D objects on scroll
    createFloatingObjects();
    
    // Add scroll-triggered animations
    initSkillBarAnimations();
    
    // Initialize certificate functionality
    initCertificateHandling();
    
    // Initialize Unity-style mouse interactions
    initMouseInteractions();
    
    // Initialize experience expansion functionality
    initExperienceExpansion();
});

// --- Scrollspy Nav Indicator Bar (Snap to Centered Section) ---
function updateNavIndicatorBar() {
    const navLinks = document.querySelectorAll('.nav-link');
    const indicator = document.getElementById('nav-indicator-bar');
    if (!navLinks.length || !indicator) return;
    const sectionIds = [
        'home',
        'about',
        'skills',
        'projects',
        'experience',
        'education',
        'certifications',
        'contact'
    ];
    const sections = sectionIds.map(id => document.getElementById(id));
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const viewportCenter = scrollY + viewportHeight / 2;
    let currentSection = 0;
    
    // Special handling for top and bottom
    if (scrollY < 100) {
        // At the very top, always show Home
        currentSection = 0;
    } else if (scrollY + viewportHeight > document.documentElement.scrollHeight - 200) {
        // Near the bottom, prioritize Contact over Certifications
        currentSection = 7; // Contact
    } else {
        // Normal logic for middle sections
        let minDist = Infinity;
        for (let i = 0; i < sections.length; i++) {
            if (!sections[i]) continue;
            const rect = sections[i].getBoundingClientRect();
            const sectionCenter = rect.top + scrollY + rect.height / 2;
            const dist = Math.abs(viewportCenter - sectionCenter);
            if (dist < minDist) {
                minDist = dist;
                currentSection = i;
            }
        }
    }
    
    navLinks.forEach((link, i) => {
        if (i === currentSection) link.classList.add('active');
        else link.classList.remove('active');
    });
    
    // Move and resize indicator bar to active link
    const activeLink = navLinks[currentSection];
    const containerRect = activeLink.closest('.nav-container').getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    indicator.style.left = (linkRect.left - containerRect.left) + 'px';
    indicator.style.width = linkRect.width + 'px';
}

// Smooth Page Slider Navigation
function initSlidingNavigation() {
    const indicator = document.getElementById('nav-indicator-bar');
    const navMenu = document.querySelector('.nav-menu');
    const sections = [
        'home', 'about', 'skills', 'projects', 
        'experience', 'education', 'certifications', 'contact'
    ];
    
    let isDragging = false;
    let startX = 0;
    let startLeft = 0;
    let animationId = null;
    let currentTarget = 0;
    
    // Smooth easing function
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    // Smooth scroll to section
    function smoothScrollToSection(sectionIndex) {
        const targetElement = document.getElementById(sections[sectionIndex]);
        if (!targetElement) return;
        
        const targetTop = targetElement.offsetTop;
        const startTop = window.scrollY;
        const distance = targetTop - startTop;
        const duration = 800; // 800ms for smooth scroll
        let startTime = null;
        
        function animateScroll(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);
            
            window.scrollTo(0, startTop + (distance * easedProgress));
            
            if (progress < 1) {
                animationId = requestAnimationFrame(animateScroll);
            }
        }
        
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        animationId = requestAnimationFrame(animateScroll);
    }
    
    // Smooth indicator movement
    function smoothMoveIndicator(targetLeft, targetWidth) {
        const startLeft = parseFloat(indicator.style.left) || 0;
        const startWidth = parseFloat(indicator.style.width) || 0;
        const leftDistance = targetLeft - startLeft;
        const widthDistance = targetWidth - startWidth;
        const duration = 600; // 600ms for indicator movement
        let startTime = null;
        
        function animateIndicator(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);
            
            const newLeft = startLeft + (leftDistance * easedProgress);
            const newWidth = startWidth + (widthDistance * easedProgress);
            
            indicator.style.left = newLeft + 'px';
            indicator.style.width = newWidth + 'px';
            
            if (progress < 1) {
                requestAnimationFrame(animateIndicator);
            }
        }
        
        requestAnimationFrame(animateIndicator);
    }
    
    // Update active nav link
    function updateActiveNavLink(activeIndex) {
        document.querySelectorAll('.nav-link').forEach((link, i) => {
            if (i === activeIndex) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // Calculate current section based on scroll position
    function getCurrentSection() {
        const scrollY = window.scrollY + window.innerHeight / 2;
        let currentSection = 0;
        
        for (let i = 0; i < sections.length; i++) {
            const section = document.getElementById(sections[i]);
            if (section && section.offsetTop <= scrollY) {
                currentSection = i;
            }
        }
        
        return currentSection;
    }
    
    // Update indicator position based on current section
    function updateIndicatorPosition() {
        const currentSection = getCurrentSection();
        if (currentSection === currentTarget) return;
        
        currentTarget = currentSection;
        const activeLink = document.querySelectorAll('.nav-link')[currentSection];
        if (!activeLink) return;
        
        const containerRect = navMenu.closest('.nav-container').getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const targetLeft = linkRect.left - containerRect.left;
        const targetWidth = linkRect.width;
        
        smoothMoveIndicator(targetLeft, targetWidth);
        updateActiveNavLink(currentSection);
    }
    
    // Mouse event handlers
    indicator.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startLeft = parseFloat(indicator.style.left) || 0;
        indicator.style.cursor = 'grabbing';
        indicator.style.transition = 'none';
        e.preventDefault();
        
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        const menuRect = navMenu.getBoundingClientRect();
        const containerRect = navMenu.closest('.nav-container').getBoundingClientRect();
        const menuLeft = menuRect.left - containerRect.left;
        const menuWidth = menuRect.width;
        
        let newLeft = startLeft + deltaX;
        newLeft = Math.max(menuLeft, Math.min(menuLeft + menuWidth - indicator.offsetWidth, newLeft));
        
        indicator.style.left = newLeft + 'px';
        
        // Calculate target section
        const progress = (newLeft - menuLeft) / (menuWidth - indicator.offsetWidth);
        const sectionIndex = Math.round(progress * (sections.length - 1));
        const clampedIndex = Math.max(0, Math.min(sections.length - 1, sectionIndex));
        
        if (clampedIndex !== currentTarget) {
            currentTarget = clampedIndex;
            updateActiveNavLink(clampedIndex);
            
            // Real-time scrolling while dragging
            const targetElement = document.getElementById(sections[clampedIndex]);
            if (targetElement) {
                const targetTop = targetElement.offsetTop;
                const viewportHeight = window.innerHeight;
                const sectionHeight = targetElement.offsetHeight;
                
                // Scroll to center the section in viewport
                const scrollTarget = targetTop - (viewportHeight / 2) + (sectionHeight / 2);
                
                // Use smooth scrolling during drag
                window.scrollTo({
                    top: Math.max(0, scrollTarget),
                    behavior: 'smooth'
                });
            }
        }
    });
    
    document.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        
        isDragging = false;
        indicator.style.cursor = 'pointer';
        indicator.style.transition = 'left 0.3s ease, width 0.3s ease';
        
        // Smooth scroll to target section
        smoothScrollToSection(currentTarget);
        
        // Update indicator to final position
        const activeLink = document.querySelectorAll('.nav-link')[currentTarget];
        if (activeLink) {
            const containerRect = navMenu.closest('.nav-container').getBoundingClientRect();
            const linkRect = activeLink.getBoundingClientRect();
            const targetLeft = linkRect.left - containerRect.left;
            const targetWidth = linkRect.width;
            
            smoothMoveIndicator(targetLeft, targetWidth);
        }
    });
    
    // Throttled scroll listener for smooth updates
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) return;
        
        scrollTimeout = setTimeout(() => {
            if (!isDragging) {
                updateIndicatorPosition();
            }
            scrollTimeout = null;
        }, 16); // ~60fps
    });
    
    // Initialize position
    updateIndicatorPosition();
}

window.addEventListener('scroll', updateNavIndicatorBar);
window.addEventListener('resize', updateNavIndicatorBar);
document.addEventListener('DOMContentLoaded', () => {
    updateNavIndicatorBar();
    initSlidingNavigation();
});

// Particle effect for home section
function createParticles() {
    const homeSection = document.querySelector('.home-section');
    if (!homeSection) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
        `;
        homeSection.appendChild(particle);
    }
}

// Create floating 3D objects that move on scroll
function createFloatingObjects() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        if (index === 0) return; // Skip home section
        
        const floatingObject = document.createElement('div');
        floatingObject.className = 'floating-object';
        floatingObject.innerHTML = `
            <div class="floating-cube"></div>
            <div class="floating-sphere"></div>
            <div class="floating-torus"></div>
        `;
        
        floatingObject.style.cssText = `
            position: absolute;
            top: 20%;
            right: 5%;
            width: 100px;
            height: 100px;
            pointer-events: none;
            z-index: 1;
            opacity: 0.3;
        `;
        
        section.style.position = 'relative';
        section.appendChild(floatingObject);
        
        // Add scroll animation
        window.addEventListener('scroll', () => {
            const rect = section.getBoundingClientRect();
            const scrolled = window.pageYOffset;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                const rotation = progress * 360;
                const translateY = Math.sin(progress * Math.PI * 2) * 20;
                
                floatingObject.style.transform = `rotate(${rotation}deg) translateY(${translateY}px)`;
                floatingObject.style.opacity = 0.3 + (progress * 0.4);
            }
        });
    });
}



// Initialize certificate handling
function initCertificateHandling() {
    const certificationCards = document.querySelectorAll('.certification-card');
    
    certificationCards.forEach(card => {
        card.addEventListener('click', () => {
            const link = card.getAttribute('data-link');
            const certId = card.getAttribute('data-id');
            
            if (link) {
                // Open certificate link in new tab
                window.open(link, '_blank');
            } else if (certId) {
                // Show credential ID in a modal or alert
                showCredentialModal(certId, card.querySelector('h3').textContent);
            }
        });
    });
}

// Show credential ID modal
function showCredentialModal(certId, certName) {
    const modal = document.createElement('div');
    modal.className = 'credential-modal';
    modal.innerHTML = `
        <div class="credential-content">
            <span class="close-credential">&times;</span>
            <h3>${certName}</h3>
            <p><strong>Credential ID:</strong> ${certId}</p>
            <p>This certificate has been verified and issued by the respective organization.</p>
            <button class="copy-btn" onclick="copyToClipboard('${certId}')">Copy ID</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-credential');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show success message
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = '#00d4ff';
        copyBtn.style.color = 'white';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
            copyBtn.style.color = '';
        }, 2000);
    });
}

// Toggle other projects function
function toggleOtherProjects() {
    const content = document.querySelector('.other-projects-content');
    const btn = document.querySelector('.toggle-btn');
    const btnText = btn.querySelector('span');
    const btnIcon = btn.querySelector('i');
    
    if (content.style.display === 'none') {
        content.style.display = 'grid';
        btnText.textContent = 'Hide Other Projects';
        btn.classList.add('active');
    } else {
        content.style.display = 'none';
        btnText.textContent = 'View Other Projects';
        btn.classList.remove('active');
    }
}

// Experience expansion functionality
function initExperienceExpansion() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const marker = item.querySelector('.timeline-marker');
        const content = item.querySelector('.timeline-content');
        
        if (marker && content) {
            marker.addEventListener('click', () => {
                const isExpanded = content.classList.contains('expanded');
                
                // Close all other expanded items
                document.querySelectorAll('.timeline-content.expanded').forEach(expandedContent => {
                    if (expandedContent !== content) {
                        expandedContent.classList.remove('expanded');
                    }
                });
                
                // Toggle current item
                if (isExpanded) {
                    content.classList.remove('expanded');
                } else {
                    content.classList.add('expanded');
                    
                    // Scroll to the expanded item
                    content.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                }
            });
            
            content.addEventListener('click', () => {
                const isExpanded = content.classList.contains('expanded');
                
                if (!isExpanded) {
                    // Close all other expanded items
                    document.querySelectorAll('.timeline-content.expanded').forEach(expandedContent => {
                        if (expandedContent !== content) {
                            expandedContent.classList.remove('expanded');
                        }
                    });
                    
                    content.classList.add('expanded');
                    
                    // Scroll to the expanded item
                    content.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                }
            });
        }
    });
}

// Unity-style mouse interactions
function initMouseInteractions() {
    const profileImage = document.querySelector('.profile-image-container');
    const skillItems = document.querySelectorAll('.skill-item');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Profile image mouse tracking
    if (profileImage) {
        profileImage.addEventListener('mousemove', (e) => {
            const rect = profileImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            profileImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        profileImage.addEventListener('mouseleave', () => {
            profileImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    }
    

    
    // Project cards mouse tracking
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// Add CSS for particles and floating objects
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.5;
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 1;
        }
    }
    
    .floating-cube {
        width: 20px;
        height: 20px;
        background: linear-gradient(45deg, #00d4ff, #0099cc);
        position: absolute;
        top: 0;
        left: 0;
        animation: floatCube 4s infinite ease-in-out;
    }
    
    .floating-sphere {
        width: 15px;
        height: 15px;
        background: radial-gradient(circle, #00ffff, #00d4ff);
        border-radius: 50%;
        position: absolute;
        top: 30px;
        right: 0;
        animation: floatSphere 3s infinite ease-in-out;
    }
    
    .floating-torus {
        width: 25px;
        height: 10px;
        background: linear-gradient(90deg, #00d4ff, #0099cc);
        border-radius: 50%;
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        animation: floatTorus 5s infinite ease-in-out;
    }
    
    @keyframes floatCube {
        0%, 100% { transform: rotate(0deg) translateY(0px); }
        50% { transform: rotate(180deg) translateY(-15px); }
    }
    
    @keyframes floatSphere {
        0%, 100% { transform: scale(1) translateY(0px); }
        50% { transform: scale(1.2) translateY(-10px); }
    }
    
    @keyframes floatTorus {
        0%, 100% { transform: translateX(-50%) rotate(0deg); }
        50% { transform: translateX(-50%) rotate(180deg) scale(1.1); }
    }
    
    .project-details {
        margin-top: 2rem;
    }
    
    .detail-section {
        margin-bottom: 1.5rem;
    }
    
    .detail-section h3 {
        color: #00d4ff;
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
    }
    
    .tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.5rem;
    }
    
    .tech-tag {
        background: #e5e7eb;
        color: #374151;
        padding: 0.25rem 0.75rem;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .skill-info {
        display: flex;
        gap: 2rem;
        margin: 1rem 0;
        padding: 1rem;
        background: #f0f9ff;
        border-radius: 8px;
    }
    
    .skill-description, .skill-projects {
        margin: 1.5rem 0;
    }
    
    .skill-projects ul {
        list-style: none;
        padding-left: 0;
    }
    
    .skill-projects li {
        padding: 0.5rem 0;
        border-bottom: 1px solid #e5e7eb;
    }
    
    .skill-projects li:last-child {
        border-bottom: none;
    }
    
    .particle {
        animation: float 3s infinite ease-in-out;
    }
    
    .credential-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        backdrop-filter: blur(5px);
    }
    
    .credential-content {
        background: white;
        padding: 2rem;
        border-radius: 16px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        position: relative;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        animation: modalSlideIn 0.3s ease;
    }
    
    .close-credential {
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6b7280;
        transition: color 0.3s ease;
    }
    
    .close-credential:hover {
        color: #00d4ff;
    }
    
    .credential-content h3 {
        color: #1f2937;
        margin-bottom: 1rem;
        font-size: 1.3rem;
    }
    
    .credential-content p {
        color: #6b7280;
        margin-bottom: 1rem;
        line-height: 1.6;
    }
    
    .copy-btn {
        background: #00d4ff;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 1rem;
    }
    
    .copy-btn:hover {
        background: #0099cc;
        transform: translateY(-2px);
    }
    
    @keyframes modalSlideIn {
        from {
            opacity: 0;
            transform: translateY(-50px) scale(0.9);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`;
document.head.appendChild(style); 

// Proper 3D Human Model with Realistic Anatomy
function init3DProfessionalAvatar() {
    const canvas = document.getElementById('avatar-canvas');
    if (!canvas) return;

    // Set canvas size
    canvas.width = 280;
    canvas.height = 280;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(280, 280);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Professional lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(10, 15, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    scene.add(mainLight);
    
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(-8, 10, 8);
    scene.add(fillLight);
    
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
    rimLight.position.set(0, 8, -10);
    scene.add(rimLight);

    // Create realistic human model with proper anatomy
    function createRealisticHumanModel() {
        const group = new THREE.Group();

        // Create head with proper skull shape
        const headGeometry = new THREE.SphereGeometry(1.1, 64, 64);
        const headMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xf5d0c5,
            transparent: true,
            opacity: 0.98
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.set(0, 3.2, 0);
        head.castShadow = true;
        group.add(head);

        // Create jaw/chin structure
        const jawGeometry = new THREE.SphereGeometry(0.9, 32, 32);
        const jawMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        const jaw = new THREE.Mesh(jawGeometry, jawMaterial);
        jaw.position.set(0, 2.8, 0.2);
        jaw.scale.y = 0.7;
        group.add(jaw);

        // Create neck with proper muscle structure
        const neckGeometry = new THREE.CylinderGeometry(0.3, 0.4, 0.6, 32);
        const neckMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        const neck = new THREE.Mesh(neckGeometry, neckMaterial);
        neck.position.set(0, 2.4, 0);
        neck.castShadow = true;
        group.add(neck);

        // Create chest/torso with proper muscle definition
        const chestGeometry = new THREE.CylinderGeometry(1.3, 1.0, 2.8, 32);
        const chestMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x0a0a0a,
            shininess: 80
        });
        const chest = new THREE.Mesh(chestGeometry, chestMaterial);
        chest.position.set(0, 0.8, 0);
        chest.castShadow = true;
        group.add(chest);

        // Create shoulders with proper muscle structure
        const shoulderGeometry = new THREE.CylinderGeometry(0.2, 0.2, 2.6, 32);
        const shoulderMaterial = new THREE.MeshLambertMaterial({ color: 0x0a0a0a });
        
        const leftShoulder = new THREE.Mesh(shoulderGeometry, shoulderMaterial);
        leftShoulder.position.set(-1.2, 1.6, 0);
        leftShoulder.rotation.z = Math.PI / 2;
        group.add(leftShoulder);
        
        const rightShoulder = new THREE.Mesh(shoulderGeometry, shoulderMaterial);
        rightShoulder.position.set(1.2, 1.6, 0);
        rightShoulder.rotation.z = -Math.PI / 2;
        group.add(rightShoulder);

        // Create upper arms with proper muscle definition
        const upperArmGeometry = new THREE.CylinderGeometry(0.25, 0.2, 1.6, 32);
        const armMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        
        const leftUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
        leftUpperArm.position.set(-1.4, 1.0, 0.1);
        leftUpperArm.rotation.z = Math.PI / 2 + Math.PI / 8;
        leftUpperArm.castShadow = true;
        group.add(leftUpperArm);
        
        const rightUpperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
        rightUpperArm.position.set(1.4, 1.0, 0.1);
        rightUpperArm.rotation.z = -Math.PI / 2 - Math.PI / 8;
        rightUpperArm.castShadow = true;
        group.add(rightUpperArm);

        // Create forearms with proper muscle structure
        const forearmGeometry = new THREE.CylinderGeometry(0.2, 0.15, 1.4, 32);
        const forearmMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        
        const leftForearm = new THREE.Mesh(forearmGeometry, forearmMaterial);
        leftForearm.position.set(-0.7, 0.4, 0.6);
        leftForearm.rotation.z = Math.PI / 2 + Math.PI / 3;
        leftForearm.castShadow = true;
        group.add(leftForearm);
        
        const rightForearm = new THREE.Mesh(forearmGeometry, forearmMaterial);
        rightForearm.position.set(0.7, 0.4, 0.6);
        rightForearm.rotation.z = -Math.PI / 2 - Math.PI / 3;
        rightForearm.castShadow = true;
        group.add(rightForearm);

        // Create hands with proper finger structure
        const handGeometry = new THREE.SphereGeometry(0.22, 32, 32);
        const handMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        
        const leftHand = new THREE.Mesh(handGeometry, handMaterial);
        leftHand.position.set(-0.1, 0, 1.2);
        leftHand.castShadow = true;
        group.add(leftHand);
        
        const rightHand = new THREE.Mesh(handGeometry, handMaterial);
        rightHand.position.set(0.1, 0, 1.2);
        rightHand.castShadow = true;
        group.add(rightHand);

        // Create detailed face features
        // Eyes with proper structure
        const eyeGeometry = new THREE.SphereGeometry(0.09, 32, 32);
        const eyeMaterial = new THREE.MeshLambertMaterial({ color: 0x2c3e50 });
        
        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(-0.28, 3.3, 0.85);
        group.add(leftEye);
        
        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(0.28, 3.3, 0.85);
        group.add(rightEye);

        // Eye whites
        const eyeWhiteGeometry = new THREE.SphereGeometry(0.07, 32, 32);
        const eyeWhiteMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
        
        const leftEyeWhite = new THREE.Mesh(eyeWhiteGeometry, eyeWhiteMaterial);
        leftEyeWhite.position.set(-0.28, 3.3, 0.87);
        group.add(leftEyeWhite);
        
        const rightEyeWhite = new THREE.Mesh(eyeWhiteGeometry, eyeWhiteMaterial);
        rightEyeWhite.position.set(0.28, 3.3, 0.87);
        group.add(rightEyeWhite);

        // Pupils
        const pupilGeometry = new THREE.SphereGeometry(0.04, 16, 16);
        const pupilMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
        
        const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        leftPupil.position.set(-0.28, 3.3, 0.9);
        group.add(leftPupil);
        
        const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        rightPupil.position.set(0.28, 3.3, 0.9);
        group.add(rightPupil);

        // Detailed eyebrows
        const eyebrowGeometry = new THREE.BoxGeometry(0.2, 0.04, 0.02);
        const eyebrowMaterial = new THREE.MeshLambertMaterial({ color: 0x3d2b1f });
        
        const leftEyebrow = new THREE.Mesh(eyebrowGeometry, eyebrowMaterial);
        leftEyebrow.position.set(-0.28, 3.45, 0.9);
        leftEyebrow.rotation.z = 0.08;
        group.add(leftEyebrow);
        
        const rightEyebrow = new THREE.Mesh(eyebrowGeometry, eyebrowMaterial);
        rightEyebrow.position.set(0.28, 3.45, 0.9);
        rightEyebrow.rotation.z = -0.08;
        group.add(rightEyebrow);

        // Detailed nose with bridge and tip
        const noseBridgeGeometry = new THREE.ConeGeometry(0.08, 0.5, 16);
        const noseMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        const noseBridge = new THREE.Mesh(noseBridgeGeometry, noseMaterial);
        noseBridge.position.set(0, 3.1, 1.0);
        noseBridge.rotation.x = -Math.PI / 2;
        group.add(noseBridge);

        // Nose tip
        const noseTipGeometry = new THREE.SphereGeometry(0.1, 16, 16);
        const noseTip = new THREE.Mesh(noseTipGeometry, noseMaterial);
        noseTip.position.set(0, 2.9, 1.1);
        group.add(noseTip);

        // Nostrils
        const nostrilGeometry = new THREE.SphereGeometry(0.035, 16, 16);
        const nostrilMaterial = new THREE.MeshLambertMaterial({ color: 0x2c3e50 });
        
        const leftNostril = new THREE.Mesh(nostrilGeometry, nostrilMaterial);
        leftNostril.position.set(-0.06, 2.85, 1.15);
        group.add(leftNostril);
        
        const rightNostril = new THREE.Mesh(nostrilGeometry, nostrilMaterial);
        rightNostril.position.set(0.06, 2.85, 1.15);
        group.add(rightNostril);

        // Detailed mouth with lips
        const upperLipGeometry = new THREE.TorusGeometry(0.28, 0.05, 8, 16, Math.PI);
        const lipMaterial = new THREE.MeshLambertMaterial({ color: 0xd4a5a5 });
        const upperLip = new THREE.Mesh(upperLipGeometry, lipMaterial);
        upperLip.position.set(0, 2.6, 0.85);
        upperLip.rotation.x = Math.PI / 2;
        group.add(upperLip);

        const lowerLipGeometry = new THREE.TorusGeometry(0.22, 0.04, 8, 16, Math.PI);
        const lowerLip = new THREE.Mesh(lowerLipGeometry, lipMaterial);
        lowerLip.position.set(0, 2.5, 0.85);
        lowerLip.rotation.x = Math.PI / 2;
        group.add(lowerLip);

        // Cheekbones
        const cheekGeometry = new THREE.SphereGeometry(0.18, 16, 16);
        const cheekMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xf5d0c5,
            transparent: true,
            opacity: 0.7
        });
        
        const leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        leftCheek.position.set(-0.45, 2.8, 0.75);
        group.add(leftCheek);
        
        const rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        rightCheek.position.set(0.45, 2.8, 0.75);
        group.add(rightCheek);

        // Detailed hair with proper styling
        const hairGeometry = new THREE.SphereGeometry(1.25, 64, 64);
        const hairMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x3d2b1f,
            shininess: 30
        });
        const hair = new THREE.Mesh(hairGeometry, hairMaterial);
        hair.position.set(0, 3.4, 0);
        hair.scale.y = 0.55;
        hair.scale.x = 0.85;
        group.add(hair);

        // Hair detail - sideburns
        const sideburnGeometry = new THREE.BoxGeometry(0.12, 0.5, 0.06);
        const sideburnMaterial = new THREE.MeshLambertMaterial({ color: 0x3d2b1f });
        
        const leftSideburn = new THREE.Mesh(sideburnGeometry, sideburnMaterial);
        leftSideburn.position.set(-0.85, 2.9, 0.75);
        leftSideburn.rotation.z = 0.15;
        group.add(leftSideburn);
        
        const rightSideburn = new THREE.Mesh(sideburnGeometry, sideburnMaterial);
        rightSideburn.position.set(0.85, 2.9, 0.75);
        rightSideburn.rotation.z = -0.15;
        group.add(rightSideburn);

        // Ears with proper structure
        const earGeometry = new THREE.SphereGeometry(0.25, 16, 16);
        const earMaterial = new THREE.MeshLambertMaterial({ color: 0xf5d0c5 });
        
        const leftEar = new THREE.Mesh(earGeometry, earMaterial);
        leftEar.position.set(-0.95, 3.2, 0);
        leftEar.scale.x = 0.35;
        group.add(leftEar);
        
        const rightEar = new THREE.Mesh(earGeometry, earMaterial);
        rightEar.position.set(0.95, 3.2, 0);
        rightEar.scale.x = 0.35;
        group.add(rightEar);

        // Shirt collar
        const collarGeometry = new THREE.CylinderGeometry(0.45, 0.45, 0.25, 32);
        const collarMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xe6e6fa,
            shininess: 40
        });
        const collar = new THREE.Mesh(collarGeometry, collarMaterial);
        collar.position.set(0, 2.0, 0);
        group.add(collar);

        // Tie
        const tieGeometry = new THREE.ConeGeometry(0.18, 1.4, 8);
        const tieMaterial = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
        const tie = new THREE.Mesh(tieGeometry, tieMaterial);
        tie.position.set(0, 1.4, 0.9);
        tie.rotation.x = Math.PI / 2;
        group.add(tie);

        return group;
    }

    // Create and add the realistic human model
    const humanModel = createRealisticHumanModel();
    scene.add(humanModel);

    // Position camera for optimal viewing
    camera.position.set(0, 0, 6);

    // Animation variables
    let time = 0;
    let isAnimating = false;

    // Professional entrance animation
    function initialAnimation() {
        isAnimating = true;
        
        // Move camera to professional viewing angle
        gsap.to(camera.position, {
            z: 5.8,
            duration: 2.5,
            ease: "power2.out"
        });

        // Subtle head movement for confidence
        gsap.to(humanModel.children[0].rotation, { // Head
            y: 0.02,
            duration: 2,
            delay: 0.5,
            ease: "power2.out"
        });

        // Enhance smile
        const upperLip = humanModel.children.find(child => child.geometry.type === 'TorusGeometry' && child.position.y === 2.6);
        if (upperLip) {
            gsap.to(upperLip.scale, {
                x: 1.08,
                y: 1.08,
                duration: 1.2,
                delay: 1,
                ease: "power2.out"
            });
        }

        setTimeout(() => {
            isAnimating = false;
        }, 3500);
    }

    // Realistic breathing animation
    function breathingAnimation() {
        if (isAnimating) return;
        
        const chest = humanModel.children.find(child => child.geometry.type === 'CylinderGeometry' && child.position.y === 0.8);
        if (chest) {
            gsap.to(chest.scale, {
                y: 1.003,
                duration: 4,
                ease: "power1.inOut",
                yoyo: true,
                repeat: -1
            });
        }
    }

    // Subtle professional head movement
    function professionalHeadMovement() {
        if (isAnimating) return;
        
        const head = humanModel.children[0];
        gsap.to(head.rotation, {
            y: Math.sin(time * 0.2) * 0.015,
            x: Math.cos(time * 0.12) * 0.003,
            duration: 6,
            ease: "power1.inOut"
        });
    }

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        // Very subtle camera movement for life
        camera.position.x = Math.sin(time * 0.08) * 0.015;
        camera.position.y = Math.cos(time * 0.1) * 0.008;

        renderer.render(scene, camera);
    }

    // Start animations
    initialAnimation();
    breathingAnimation();
    professionalHeadMovement();
    animate();

    // Professional hover interaction
    canvas.addEventListener('mouseenter', () => {
        if (!isAnimating) {
            const head = humanModel.children[0];
            gsap.to(head.rotation, {
                y: 0.06,
                duration: 0.8,
                ease: "power2.out"
            });
        }
    });

    canvas.addEventListener('mouseleave', () => {
        if (!isAnimating) {
            const head = humanModel.children[0];
            gsap.to(head.rotation, {
                y: 0.02,
                duration: 0.8,
                ease: "power2.out"
            });
        }
    });
}

// Initialize the 3D avatar when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmoothScrolling();
    init3DProfessionalAvatar(); // Add this line
    initSkillBars();
    initSkillModals();
    initProjectDetailsModal();
    initScrollAnimations();
}); 