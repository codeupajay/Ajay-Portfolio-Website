import React from 'react';
import './Projects.css';
import RpktsWebsiteImage from '../../assets/images/rpkts-website.png'
import PortfolioImage from '../../assets/images/project-portfolio.jpg';
import ProjectImage2 from '../../assets/images/projects2.jpeg'; 
// import ProjectImage3 from '../../assets/images/project-fitness.jpg';
// import ProjectImage4 from '../../assets/images/project-chat.jpg';
// import ProjectImage5 from '../../assets/images/project-dashboard.jpg';
// import ProjectImage6 from '../../assets/images/project-blog.jpg';



const projectsData = [
    {
        id: 1,
        title: "E-commerce Backend API",
        description: "A robust RESTful API built for a modern e-commerce platform handling user authentication, product catalog, and order processing.",
        technologies: ["React.js", "Java", "SpringBoot"],
        link: "https://rpkts.com/",
        repo: "#",
        // 👇 FIX: Imported variable ko use kiya
        image: RpktsWebsiteImage 
    },
    {
        id: 2,
        title: "Personal Portfolio v2",
        description: "The second iteration of my personal portfolio, focusing on clean architecture, dark theme, and high-performance React components.",
        technologies: ["React.js", "Vite", "CSS3", "Responsive Design"],
        link: "#",
        repo: "#",
        // 👇 FIX: Dusri imported image
        image: ProjectImage2 
    },
    {
        id: 3,
        title: "Fitness Tracker App",
        description: "A full-stack application that allows users to log workouts, track progress, and visualize data using charts and interactive dashboards.",
        technologies: ["ASP.NET Core", "SQL Server", "React.js", "Entity Framework"],
        link: "#",
        repo: "#",
        image: PortfolioImage 
    },
    {
        id: 4,
        title: "Real-time Chat Application",
        description: "Developed a real-time messaging application using WebSockets for instant communication between multiple users across various channels.",
        technologies: ["Node.js", "Socket.io", "JavaScript", "HTML5/CSS3"],
        link: "#",
        repo: "#",
        image: ProjectImage2
    },
    {
        id: 5,
        title: "Financial Dashboard UI",
        description: "Designed and implemented a complex financial management dashboard with interactive data tables, filtering, and detailed analytics views.",
        technologies: ["React.js", "Redux", "TypeScript", "Tailwind CSS"],
        link: "#",
        repo: "#",
        image: PortfolioImage
    },
    {
        id: 6,
        title: "Recipe Blog CMS",
        description: "A custom CMS and frontend for a recipe blog, allowing authors to manage content and users to search/rate recipes.",
        technologies: ["PHP", "WordPress", "MySQL", "SASS"],
        link: "#",
        repo: "#",
        image: ProjectImage2 
    },
];

const ProjectCard = ({ project }) => (
    <div className="project-card">
        {/* Dummy Image Placeholder */}
        <div className="project-image-wrapper">
            {/* 2. 👇 FIX: Ab hum 'project.image' ko seedha 'src' mein use kar sakte hain
                   Kyunki 'project.image' ab variable mein imported image data hold karta hai */}
            <img 
                src={project.image} 
                alt={project.title}
                className="project-image"
            />
            <div className="image-overlay">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="overlay-btn live-btn">Live Demo</a>
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="overlay-btn repo-btn">Code (Repo)</a>
            </div>
        </div>
        
        <div className="project-info">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            
            <div className="project-tech">
                {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag-project">{tech}</span>
                ))}
            </div>
        </div>
    </div>
);


const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="projects-container">
                <div className="section-header">
                    <h2>My Recent Work</h2>
                    <p className="section-subtitle">A collection of projects showcasing my full-stack and front-end expertise.</p>
                </div>
                <div className="projects-grid">
                    {projectsData.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
                <div className="view-more-container">
                    <a href="#contact" className="view-more-btn">
                        View All Projects
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;