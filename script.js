// ==================== COURSE DATA ====================
const courseData = {
    'artificial-intelligence': {
        title: 'Artificial Intelligence',
        icon: '🤖',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        duration: '50+',
        projects: '10+',
        level: 'Beginner to Advanced',
        students: '1200+',
        price: '₹12,999',
        overview: 'Master the fundamentals and advanced concepts of Artificial Intelligence. This comprehensive course covers machine learning algorithms, neural networks, natural language processing, computer vision, and deep learning. Learn to build intelligent systems that can learn, reason, and make decisions. Work on real-world AI projects including chatbots, recommendation systems, and image recognition applications.',
        features: [
            'Deep dive into Machine Learning algorithms and techniques',
            'Build and train Neural Networks from scratch',
            'Master Natural Language Processing (NLP) and text analytics',
            'Computer Vision and Image Recognition projects',
            'Hands-on experience with TensorFlow and PyTorch',
            'Real-world AI applications and case studies',
            'Reinforcement Learning and AI ethics',
            'Capstone project: Build your own AI application'
        ],
        curriculum: [
            { module: 1, title: 'Introduction to AI & Python Fundamentals', description: 'AI history, applications, Python basics, NumPy, Pandas' },
            { module: 2, title: 'Machine Learning Foundations', description: 'Supervised & unsupervised learning, regression, classification' },
            { module: 3, title: 'Deep Learning & Neural Networks', description: 'Perceptrons, CNNs, RNNs, backpropagation' },
            { module: 4, title: 'Natural Language Processing', description: 'Text preprocessing, sentiment analysis, transformers, BERT' },
            { module: 5, title: 'Computer Vision', description: 'Image processing, object detection, facial recognition' },
            { module: 6, title: 'Advanced AI Topics', description: 'GANs, reinforcement learning, AI ethics, deployment' }
        ],
        careers: 'AI Engineers, Machine Learning Engineers, Data Scientists, AI Researchers, Computer Vision Engineers, NLP Engineers at companies like Google, Microsoft, Amazon, and leading AI startups. Average salary: ₹8-25 LPA for freshers, ₹15-50 LPA for experienced professionals.'
    },
    'machine-learning': {
        title: 'Machine Learning: From Fundamentals to Deployment',
        icon: '🧠',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        duration: '35+',
        projects: '12+',
        level: 'Beginner to Advance',
        students: '1200+',
        price: '₹4,999',
        overview: 'This Machine Learning course takes you from fundamentals to real-world deployment. You’ll explore core ML types—Supervised, Unsupervised, and Reinforcement Learning—and build end-to-end ML pipelines using Python, Jupyter, and Scikit-learn. Gain hands-on skills in data preprocessing, feature scaling, dimensionality reduction (PCA, t-SNE), and implement key algorithms like Regression, Decision Trees, Random Forest, SVM, and Clustering.',
        features: [
            'ML Pipeline (Preprocessing to Deployment)',
            'Core ML Algorithms (Regression, SVM, Clustering)',
            'Feature Engineering & Dimensionality Reduction',
            'Ensemble Methods & Hyperparameter Tuning',
            'Time Series Forecasting (ARIMA, SARIMA)',
            'Autoencoders & Anomaly Detection',
            'Model Deployment (Flask, FastAPI, Django)',
            'MLOps Automation (MLflow, CI/CD)'
        ],
        curriculum: [
            { module: 1, title: 'Introduction to Machine Learning', description: 'Types of ML, Applications, Impact' },
            { module: 2, title: 'ML Workflow & Tools', description: 'Jupyter, Scikit-learn, Environment Setup' },
            { module: 3, title: 'Data Preprocessing', description: 'Cleaning, Imputation, Transformation' },
            { module: 4, title: 'Supervised Learning', description: 'Regression, Classification, Decision Trees' },
            { module: 5, title: 'Unsupervised Learning', description: 'Clustering, PCA, Anomaly Detection' },
            { module: 6, title: 'Model Deployment & MLOps', description: 'Flask, FastAPI, MLflow, CI/CD' }
        ],
        careers: 'Machine Learning Engineers, Data Scientists, MLOps Engineers, AI Consultants, Quantitative Analysts at tech giants and startups. Average salary: ₹7-22 LPA for freshers, ₹12-45 LPA for experienced professionals.'
    },
    'cloud-computing': {
        title: 'Cloud Computing',
        icon: '☁️',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        duration: '40+',
        projects: '8+',
        level: 'Beginner to Advanced',
        students: '850+',
        price: '₹9,999',
        overview: 'Become a cloud expert with hands-on training in AWS, Azure, and Google Cloud Platform. Learn cloud architecture, serverless computing, containerization, microservices, and DevOps practices. Master cloud security, cost optimization, and build scalable, highly available applications. Get certified and ready for cloud engineering roles.',
        features: [
            'Multi-cloud expertise: AWS, Azure, Google Cloud Platform',
            'Cloud Architecture and Design Patterns',
            'Serverless Computing with Lambda, Azure Functions',
            'Containerization with Docker and Kubernetes',
            'Infrastructure as Code (Terraform, CloudFormation)',
            'Cloud Security and Compliance best practices',
            'CI/CD Pipelines and DevOps automation',
            'Preparation for AWS/Azure/GCP certifications'
        ],
        curriculum: [
            { module: 1, title: 'Cloud Computing Fundamentals', description: 'Cloud concepts, service models (IaaS, PaaS, SaaS), deployment models' },
            { module: 2, title: 'AWS Core Services', description: 'EC2, S3, RDS, Lambda, VPC, IAM, CloudWatch' },
            { module: 3, title: 'Azure & Google Cloud', description: 'Azure VMs, App Services, GCP Compute Engine, Cloud Storage' },
            { module: 4, title: 'Containers & Orchestration', description: 'Docker fundamentals, Kubernetes, ECS, AKS, GKE' },
            { module: 5, title: 'DevOps & Automation', description: 'CI/CD, Jenkins, GitLab, Terraform, Ansible' },
            { module: 6, title: 'Cloud Security & Optimization', description: 'Security best practices, cost optimization, monitoring' }
        ],
        careers: 'Cloud Engineers, DevOps Engineers, Cloud Architects, Site Reliability Engineers, Cloud Security Specialists at enterprises, cloud service providers, and tech companies. Average salary: ₹6-20 LPA for freshers, ₹12-40 LPA for experienced professionals.'
    },
    'full-stack-development': {
        title: 'Full Stack Web Development (MERN)',
        icon: '💻',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        duration: '60+',
        projects: '15+',
        level: 'Beginner to Advanced',
        students: '1500+',
        price: '₹14,999',
        overview: 'Become a complete full-stack developer with the MERN stack (MongoDB, Express.js, React.js, Node.js). Build modern, responsive web applications from scratch. Master frontend development with React, backend APIs with Node.js and Express, database design with MongoDB, and deploy production-ready applications. Learn industry best practices, authentication, state management, and more.',
        features: [
            'Complete MERN Stack mastery (MongoDB, Express, React, Node.js)',
            'Modern JavaScript (ES6+), HTML5, CSS3, and responsive design',
            'React.js with Hooks, Context API, and Redux',
            'RESTful API development and GraphQL',
            'Authentication & Authorization (JWT, OAuth)',
            'Database design and MongoDB optimization',
            'Git, GitHub, and collaborative development',
            'Deployment on AWS, Heroku, Vercel, and Netlify'
        ],
        curriculum: [
            { module: 1, title: 'Web Development Fundamentals', description: 'HTML5, CSS3, JavaScript ES6+, responsive design' },
            { module: 2, title: 'React.js Frontend Development', description: 'Components, hooks, state management, routing, Redux' },
            { module: 3, title: 'Node.js & Express Backend', description: 'Server setup, routing, middleware, RESTful APIs' },
            { module: 4, title: 'MongoDB & Database Design', description: 'CRUD operations, schema design, Mongoose, aggregation' },
            { module: 5, title: 'Authentication & Security', description: 'JWT, bcrypt, OAuth, security best practices' },
            { module: 6, title: 'Advanced Topics & Deployment', description: 'WebSockets, GraphQL, testing, CI/CD, cloud deployment' }
        ],
        careers: 'Full Stack Developers, Frontend Developers, Backend Developers, MERN Stack Developers, JavaScript Developers at startups, product companies, and agencies. Average salary: ₹5-18 LPA for freshers, ₹10-35 LPA for experienced professionals.'
    },
    'cybersecurity': {
        title: 'Cyber Security & Ethical Hacking',
        icon: '🔒',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        duration: '35+',
        projects: '10+',
        level: 'Beginner to Advance',
        students: '1351',
        price: '₹7,999',
        overview: 'Master the essentials of cybersecurity with our comprehensive course designed for all skill levels. Learn foundational concepts such as confidentiality and integrity, and gain practical knowledge in network security, firewalls, and encryption. Dive deeper into hands-on security tools, penetration testing, and malware analysis. Explore advanced topics like ethical hacking, threat hunting, and incident response to protect against sophisticated cyber threats.',
        features: [
            'Cybersecurity Basics & CIA Triad',
            'Network Security (Firewalls, IDS, Encryption)',
            'Hands-on Security Tools (Antivirus, Metasploit)',
            'Advanced Ethical Hacking Practices',
            'Threat Hunting & Incident Response',
            'Web Security & Secure Coding',
            'System Hacking & Vulnerability Analysis',
            'Real-world Phishing Labs'
        ],
        curriculum: [
            { module: 1, title: 'Introduction to Cybersecurity', description: 'Definition, Importance, CIA Triad, Common Threats' },
            { module: 2, title: 'Networking Fundamentals', description: 'TCP/IP, Firewalls, VPNs, Secure Protocols' },
            { module: 3, title: 'Operating Systems & Security', description: 'Windows/Linux hardening, User account security' },
            { module: 4, title: 'Security Tools & Ethical Hacking', description: 'Reconnaissance, Scanning, Enumeration' },
            { module: 5, title: 'Web Security', description: 'OWASP Top 10, SQL Injection, XSS, CSRF' },
            { module: 6, title: 'Incident Response & Best Practices', description: 'Threat hunting, Forensics, Compliance' }
        ],
        careers: 'Cybersecurity Analysts, Penetration Testers, Security Engineers, Ethical Hackers, Security Consultants, SOC Analysts at cybersecurity firms, banks, government agencies, and enterprises. Average salary: ₹6-20 LPA for freshers, ₹12-40 LPA for experienced professionals.'
    },
    'electric-vehicle': {
        title: 'Battery Electric Vehicle Design',
        icon: '🚗',
        gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        duration: '35+',
        projects: '6+',
        level: 'Intermediate',
        students: '450+',
        price: '₹10,999',
        overview: 'Enter the future of automotive technology with comprehensive training in electric vehicle design and battery management systems. Learn EV architecture, battery technology, power electronics, motor control, and charging systems. Understand thermal management, vehicle dynamics, and safety standards. Work on real EV design projects and simulations.',
        features: [
            'Electric Vehicle Architecture and Components',
            'Battery Management Systems (BMS) design',
            'Power Electronics and Motor Control',
            'EV Charging Systems and Infrastructure',
            'Thermal Management and Battery Safety',
            'Vehicle Dynamics and Performance Optimization',
            'EV Simulation tools (MATLAB, Simulink)',
            'Industry standards and regulations (ISO, SAE)'
        ],
        curriculum: [
            { module: 1, title: 'EV Fundamentals', description: 'EV types, architecture, components, market overview' },
            { module: 2, title: 'Battery Technology', description: 'Li-ion batteries, cell chemistry, pack design, BMS' },
            { module: 3, title: 'Electric Motors & Controllers', description: 'Motor types, inverters, motor control strategies' },
            { module: 4, title: 'Power Electronics', description: 'DC-DC converters, charging systems, regenerative braking' },
            { module: 5, title: 'Vehicle Integration', description: 'Thermal management, safety systems, vehicle dynamics' },
            { module: 6, title: 'Testing & Simulation', description: 'MATLAB/Simulink, testing protocols, standards compliance' }
        ],
        careers: 'EV Design Engineers, Battery Engineers, Power Electronics Engineers, Automotive Engineers, BMS Developers at automotive OEMs, EV startups, and battery manufacturers. Average salary: ₹5-16 LPA for freshers, ₹10-30 LPA for experienced professionals.'
    },
    'data-science': {
        title: 'Data Science with Python',
        icon: '📊',
        gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        duration: '35+',
        projects: '12+',
        level: 'Beginner to Advance',
        students: '1500+',
        price: '₹7,999',
        overview: 'Data Science with Python: Beginner to Advanced. Unlock the power of data with our comprehensive Data Science with Python course. Learn Python programming, data manipulation with Pandas and NumPy, and visualization with Matplotlib and Seaborn. Master machine learning techniques, including regression, classification, and clustering. Dive into deep learning with tensorflow and pytorch.',
        features: [
            'Python Basics (Pandas, NumPy, Matplotlib)',
            'Machine Learning (Regression, Classification)',
            'Deep Learning (TensorFlow, PyTorch)',
            'Data Visualization (Seaborn, Matplotlib)',
            'Statistical Analysis & SQL',
            'Big Data & Predictive Analytics',
            'Real-world Projects & Automation',
            'Industry Case Studies'
        ],
        curriculum: [
            { module: 1, title: 'Introduction to Python', description: 'Setup, Syntax, Control Flow, Functions' },
            { module: 2, title: 'Data Structures & Algorithms', description: 'Lists, Dictionaries, File Handling' },
            { module: 3, title: 'Data Analysis Libraries', description: 'NumPy, Pandas, Data Manipulation' },
            { module: 4, title: 'Data Visualization', description: 'Matplotlib, Seaborn, Plotting' },
            { module: 5, title: 'Machine Learning', description: 'Regression, Classification, Clustering' },
            { module: 6, title: 'Deep Learning & AI', description: 'Neural Networks, TensorFlow, PyTorch' }
        ],
        careers: 'Data Scientists, Data Analysts, ML Engineers, Business Intelligence Analysts, AI Researchers. Average salary: ₹8-25 LPA for freshers, ₹15-50 LPA for experienced professionals.'
    }
};

// ==================== COURSE MODAL FUNCTIONALITY ====================
const modal = document.getElementById('courseModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalIcon = document.getElementById('modalIcon');
const modalHeader = document.getElementById('modalHeader');
const courseOverview = document.getElementById('courseOverview');
const courseFeatures = document.getElementById('courseFeatures');
const courseCurriculum = document.getElementById('courseCurriculum');
const careerOpportunities = document.getElementById('careerOpportunities');
const courseDuration = document.getElementById('courseDuration');
const courseProjects = document.getElementById('courseProjects');
const courseLevel = document.getElementById('courseLevel');
const courseStudents = document.getElementById('courseStudents');
const coursePrice = document.getElementById('coursePrice');

// Function to open modal with course data
function openCourseModal(courseId) {
    const course = courseData[courseId];
    if (!course) return;

    // Update modal content
    modalTitle.textContent = course.title;
    modalIcon.textContent = course.icon;
    modalHeader.style.background = course.gradient;
    courseOverview.textContent = course.overview;
    careerOpportunities.textContent = course.careers;

    // Update stats
    courseDuration.textContent = course.duration;
    courseProjects.textContent = course.projects;
    courseLevel.textContent = course.level;
    courseStudents.textContent = course.students;
    coursePrice.textContent = course.price;

    // Update features
    courseFeatures.innerHTML = '';
    course.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        courseFeatures.appendChild(li);
    });

    // Update curriculum
    courseCurriculum.innerHTML = '';
    course.curriculum.forEach(item => {
        const div = document.createElement('div');
        div.className = 'curriculum-item';
        div.innerHTML = `
            <h4>
                <span class="module-number">${item.module}</span>
                ${item.title}
            </h4>
            <p>${item.description}</p>
        `;
        courseCurriculum.appendChild(div);
    });

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Function to close modal
function closeCourseModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners for modal
modalClose.addEventListener('click', closeCourseModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeCourseModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeCourseModal();
    }
});

// Add click handlers to all "View Details" buttons
document.addEventListener('DOMContentLoaded', () => {
    const viewDetailsButtons = document.querySelectorAll('.course-card .btn-primary');

    viewDetailsButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

            // Map button index to course ID
            const courseIds = [
                'artificial-intelligence',
                'machine-learning',
                'cloud-computing',
                'full-stack-development',
                'cybersecurity',
                'electric-vehicle'
            ];

            if (courseIds[index]) {
                openCourseModal(courseIds[index]);
            }
        });
    });
});

// ==================== MOBILE MENU TOGGLE ====================

const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger icon
    const spans = mobileToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translateY(8px)' : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translateY(-8px)' : 'none';
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ==================== HEADER SCROLL EFFECT ====================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ==================== SCROLL REVEAL ANIMATION ====================
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't prevent default for empty anchors
        if (href === '#' || href === '') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== ANIMATED COUNTER ====================
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    const isPercentage = element.textContent.includes('%');
    const hasPlus = element.textContent.includes('+');

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        let displayValue = Math.floor(current);
        if (hasPlus) displayValue += '+';
        if (isPercentage) displayValue += '%';

        element.textContent = displayValue;
    }, 16);
};

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const numMatch = text.match(/\d+/);
                if (numMatch) {
                    const target = parseInt(numMatch[0]);
                    animateCounter(stat, target);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe all stat sections
document.querySelectorAll('.hero-stats, .stats-grid').forEach(section => {
    statsObserver.observe(section);
});

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content');

    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ==================== CURSOR GLOW EFFECT ====================
const createCursorGlow = () => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.style.cssText = `
        position: fixed;
        width: 400px;
        height: 400px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
        display: none;
    `;
    document.body.appendChild(glow);

    // Only show on desktop
    if (window.innerWidth > 968) {
        glow.style.display = 'block';

        document.addEventListener('mousemove', (e) => {
            glow.style.left = (e.clientX - 200) + 'px';
            glow.style.top = (e.clientY - 200) + 'px';
        });
    }
};

createCursorGlow();

// ==================== CARD TILT EFFECT ====================
const cards = document.querySelectorAll('.card, .course-card, .pricing-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== DYNAMIC GRADIENT ANIMATION ====================
// Disabled to preserve specific design gradients
// const animateGradients = () => {
//     const gradientElements = document.querySelectorAll('.course-image');
// 
//     gradientElements.forEach((element, index) => {
//         let hue = index * 60;
// 
//         setInterval(() => {
//             hue = (hue + 1) % 360;
//             const gradient = `linear-gradient(135deg, 
//                 hsl(${hue}, 70%, 60%) 0%, 
//                 hsl(${(hue + 60) % 360}, 70%, 50%) 100%)`;
//             element.style.background = gradient;
//         }, 50);
//     });
// };
// 
// // Start gradient animation
// // animateGradients();

// ==================== TYPING EFFECT FOR HERO ====================
const typeWriter = (element, text, speed = 50) => {
    let i = 0;
    element.textContent = '';

    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };

    type();
};

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, .course-card, .pricing-card, .success-story').forEach(el => {
    observer.observe(el);
});

// ==================== PAUSE ANIMATIONS ON HOVER ====================
const sliders = document.querySelectorAll('.testimonial-track, .logo-track');

sliders.forEach(slider => {
    slider.addEventListener('mouseenter', () => {
        slider.style.animationPlayState = 'paused';
    });

    slider.addEventListener('mouseleave', () => {
        slider.style.animationPlayState = 'running';
    });
});

// ==================== FLOATING PARTICLES BACKGROUND ====================
const createParticles = () => {
    const particlesContainer = document.createElement('div');
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        // Randomly choose between cyan (#00f2ff) and violet (#7000ff)
        const color = Math.random() > 0.5 ? '0, 242, 255' : '112, 0, 255';

        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(${color}, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
            box-shadow: 0 0 ${Math.random() * 10 + 5}px rgba(${color}, 0.5);
        `;
        particlesContainer.appendChild(particle);
    }

    // Add keyframes for floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
                opacity: 0.8;
            }
        }
    `;
    document.head.appendChild(style);
};

createParticles();

// ==================== BUTTON RIPPLE EFFECT ====================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🚀 Skillumni website loaded successfully!');
