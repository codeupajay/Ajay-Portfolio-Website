import React from 'react';
import './Experience.css';

const Experience = () => { 
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">My journey in software development and the roles I've held</p>
        </div>
        
        <div className="experience-timeline">

          {/* <div className="experience-item">
            <div className="experience-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>
            <div className="experience-content">
              <div className="experience-header">
                <h3 className="job-title">Associate Software Engineer</h3>
                <span className="company-name">Rpk Tech Support</span>
                <span className="duration">Nov 2025 - Present</span>
              </div>
              <p className="job-description">
                "Currently serving as an **Associate Software Engineer**, contributing to end-to-end development as a **Full Stack Developer**. 
                Proficient in building dynamic user interfaces using **React** and leveraging strong backend skills with **Java (Spring Boot)**, 
                robust **RESTful API** design, and efficient **MySQL** database management. Experienced in cross-platform development, including occasional work with the **.NET** framework. 
                Focused on delivering scalable solutions, optimized performance, 
                and clean code across the entire application lifecycle."
              </p>
              <div className="job-technologies">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">Web API</span>
                <span className="tech-tag">MySQL</span>
                <span className="tech-tag">Visual Studio</span>
                <span className="tech-tag">Git</span>
                <span className="tech-tag">Postman</span>
                <span className="tech-tag">SpringBoot</span>
              </div>
            </div>
          </div> */}
    
          <div className="experience-item">
            <div className="experience-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>
            <div className="experience-content">
              <div className="experience-header">
                <h3 className="job-title">Frontend Developer</h3>
                <span className="company-name">Anantixia LLP</span>
                <span className="duration">Jun 2025 - Present</span>
              </div>
              <p className="job-description">
                "Previously served as a dedicated **Frontend Web Developer**, 
                primarily focused on crafting responsive and high-performance user interfaces. 
                Key responsibilities included developing new, user-centric features, conducting proactive **bug resolution**, 
                and ensuring seamless **API integration** (binding) with the backend services. 
                Regularly collaborated with the backend engineering team to define API contracts and deliver robust, end-to-end features on time. 
                Specialized in translating design mockups into pixel-perfect, accessible code."
              </p>
              <div className="job-technologies">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">SCSS</span>
                <span className="tech-tag">Jenkins</span>
                <span className="tech-tag">My SQL</span>
                <span className="tech-tag">Java SpringBoot</span>
                <span className="tech-tag">Clean Architecture</span>
                <span className="tech-tag">Swagger</span>
              </div>
            </div>
          </div>
    
          <div className="experience-item">
            <div className="experience-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>
            <div className="experience-content">
              <div className="experience-header">
                <h3 className="job-title">Frontend Developer - Intern</h3>
                <span className="company-name">Beangate IT Solution Pvt Ltd</span>
                <span className="duration">May 2024 - Dec 2024</span>
              </div>
              <p className="job-description">
                Collaborated with a team of developers to build and test features for a React-based web app.
                Fixed front-end bugs and improved UI responsiveness across mobile and desktop. Used online repository
                for version control and daily stand-up contributions in sprints.
              </p>
              <div className="job-technologies">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">HTML5</span>
                <span className="tech-tag">CSS3</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">Git</span>
                <span className="tech-tag">Responsive Design</span>
              </div>
            </div>
          </div>
    
          {/* <div className="experience-item">
            <div className="experience-marker">
              <div className="marker-dot"></div>
            </div>
            <div className="experience-content">
              <div className="experience-header">
                <h3 className="job-title">Freelance Developer</h3>
                <span className="company-name">Self-Employed</span>
                <span className="duration">2020 - 2021</span>
              </div>
              <p className="job-description">
                Worked on various freelance projects including small business websites, landing pages, and web applications.
                Gained valuable experience in client communication and project management.
              </p>
              <div className="job-technologies">
                <span className="tech-tag">WordPress</span>
                <span className="tech-tag">PHP</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">MySQL</span>
                <span className="tech-tag">Photoshop</span>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}
export default Experience;