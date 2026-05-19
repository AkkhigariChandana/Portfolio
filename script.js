// --- 1. Hero Section Typewriter ---
const roles = ["Full Stack Developer", "Software Engineer", "Problem Solver"];
let wordIdx = 0, charIdx = 0, isDeleting = false;
const typeTarget = document.getElementById("typewriter");

function typeEffect() {
    if (!typeTarget) return; // Guard clause in case element is missing

    const word = roles[wordIdx];
    if (isDeleting) {
        typeTarget.textContent = word.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typeTarget.textContent = word.substring(0, charIdx + 1);
        charIdx++;
    }

    let speed = isDeleting ? 50 : 100;
    
    // Pause at the end of a word
    if (!isDeleting && charIdx === word.length) { 
        speed = 2000; 
        isDeleting = true; 
    } 
    // Switch to next word when fully deleted
    else if (isDeleting && charIdx === 0) { 
        isDeleting = false; 
        wordIdx = (wordIdx + 1) % roles.length; 
        speed = 500; 
    }
    
    setTimeout(typeEffect, speed);
}

// Start typewriter when DOM loads
document.addEventListener("DOMContentLoaded", typeEffect);


// --- 2. Elaborated Dynamic Content Data ---

const statsData = [
    { value: "100+", label: "DSA Problems Solved" },
    { value: "8.5", label: "Current CGPA" },
    { value: "3+", label: "Full-Stack Projects" }
];

const skillsData = [
    "Python", "Java", "JavaScript (ES6+)", "SQL", 
    "Backend Frameworks", "Data Structures", "Algorithms", 
    "RESTful APIs", "HTML5 & CSS", "Git & GitHub"]

// 2 Projects specifically designed for the centered flex layout
const projectsData = [
    
        {
  title: "ONDC Launchpad",
  description: `A comprehensive seller onboarding and management platform designed to help local retailers and small businesses overcome the technical barriers of joining the Open Network for Digital Commerce (ONDC).

 Developed a multi-step onboarding system for seller registration, business verification, document uploads, and store setup.
Integrated Firebase Authentication, Cloud Firestore, and Firebase Storage for secure user management and scalable backend operations.
`,
  tech: [
    "React",
    "TypeScript",
    "Firebase",
    "Tailwind CSS",
    "Firestore",
    "Authentication"
  ],
  features: [
    "Multi-step seller onboarding workflow.",
    "Secure authentication and profile management.",
    "Document upload and verification.",
    "Real-time dashboard with analytics.",
    "Inventory and stock management.",
    "Partner discovery and resource center."
     
  ]
},

    {
        title: "AI-Powered Travel Planner",
        description: "An intelligent web application that parses user preferences to dynamically generate custom, day-by-day travel itineraries using generative AI.In today's digital landscape, effective software engineering is about more than just writing code; it is about architecting systems that are fast, secure, and capable of solving real-world problems.",
        tech: ["JavaScript", "Gemini AI API", "Firebase Functions", "React"],
        features: [
            "Integrated Google's LLM API to process natural language inputs regarding budget, location, and interests.",
            "Built dynamic routing to display structured, interactive daily schedules for users.",
            "Optimized API call structures to reduce latency and improve the application's response time.",
            "Created a seamless data flow between the frontend inputs and the cloud-function backend."
        ]    
    }
];

const experienceData = [
    {
        role:"web Development Intern",
        company: "Future Intern", 
        date: "May 2025 -June 2025",
        highlights: [
          
                "Developed responsive and interactive web interfaces using HTML, CSS, JavaScript, and React.",
                "Worked with designers and developers to create reusable UI components and improve user experience.",
                "Tested, debugged, and optimized web applications for better performance and cross-browser compatibility."
]

    },

    {
        role:"AIML intern",
        company:"Eduskills",
        date:"Oct 2025– Dec 2025",
        highlights:[
            
                "Built a ML-based application to address a real-world problem.",
                "Implemented core feature including data handling.",
                "Designed backend services to support multiple users."
        ]
    },
    
    {
        role: "Computer Science Undergraduate",
        company: "Matrusri Engineering College",
        date: "2023 - 2027",
        highlights: [
            "Consistently maintaining a high academic standing with a focus on software engineering principles.",
            "Active participant in technical workshops, coding sessions, and departmental hackathons.",
            "Completed advanced coursework in Database Management Systems, Operating Systems, and Circuit Analysis."
        ]
    }
];


// --- 3. Render Functions ---

function renderContent() {
    // Render Stats
    const statsContainer = document.getElementById('stats-container');
    if (statsContainer) {
        statsContainer.innerHTML = statsData.map(stat => `
            <div class="stat-box">
                <h4 class="gradient-text">${stat.value}</h4>
                <p>${stat.label}</p>
            </div>
        `).join('');
    }

    // Render Skills
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = skillsData.map(skill => `
            <span class="skill-tag">${skill}</span>
        `).join('');
    }

    // Render Projects
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        projectsContainer.innerHTML = projectsData.map(project => `
            <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <ul style="color: var(--text-muted); font-size: 0.9rem; padding-left: 1.2rem; margin-bottom: 1.5rem; line-height: 1.6;">
                    ${project.features.map(feature => `<li style="margin-bottom: 0.5rem;">${feature}</li>`).join('')}
                </ul>
                <div class="tech-stack">
                    ${project.tech.map(t => `<span class="tech-item">${t}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    // Render Experience
    const expContainer = document.getElementById('experience-container');
    if (expContainer) {
        expContainer.innerHTML = experienceData.map(exp => `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <h4>${exp.role}</h4>
                    <span class="timeline-date">${exp.date} | ${exp.company}</span>
                    <ul style="color: var(--text-muted); font-size: 0.95rem; padding-left: 1.2rem; margin-top: 1rem; line-height: 1.6;">
                        ${exp.highlights.map(item => `<li style="margin-bottom: 0.5rem;">${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `).join('');
    }
}

// Initialize rendering when DOM loads
document.addEventListener("DOMContentLoaded", renderContent);