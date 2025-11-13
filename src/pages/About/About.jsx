import React from 'react';
import './About.css';
// DUMMY IMAGE IMPORT (Aapki assets folder se)
import ProfileImage from '../../assets/images/Ajay-Profile.jpg'; 

const About = () => {
    return (
        // Main Section Container
        <section id="about" className="about-section">
            
            {/* Main Container with Max-Width */}
            <div className="about-container">
                
                {/* 1. Section Title and Tagline */}
                <div className="section-header">
                    <h2>About Me</h2>
                    <p className="section-tagline">
                        Passionate about creating digital experiences that matter.
                    </p>
                </div>

                {/* 2. Content Wrapper for Two Columns */}
                <div className="about-content-wrapper">
                    
                    {/* A. Left Column: Text/Bio */}
                    <div className="about-text-container">
                        
                        {/* Heading: Name / Role */}
                        <h3 className="about-name">Ajay Vishwakarma</h3>

                        {/* Description Text (from image_84d8bc.png) */}
                        <p className="about-bio-para">
                            I'm a detail-oriented **Full Stack Developer** with hands-on experience in building scalable web applications. As an MCA graduate from RGPV University, I specialize in **React.js, Java, SpringBoot, and MySQL**.
                        </p>
                        
                        <p className="about-bio-para">
                            With experience at companies like **Anantixia LLP** and **Beangate IT Solutions Private Limited**, I've built responsive frontend web applications. I'm passionate about clean code practices and continuous learning in full-stack development.
                        </p>
                        
                        {/* Aapne jo technologies mention ki thi (image_84d8bc.png) unhe yahan dikhaya ja sakta hai */}
                        <div className="tech-skills-summary">
                            <h4 className="tech-heading">Programming Languages</h4>
                            <div className="skill-tags">
                                <span className="tag">Java</span>
                                <span className="tag">JavaScript</span>
                                <span className="tag">HTML5</span>
                                <span className="tag">CSS3</span>
                                <span className="tag">C#</span>
                                <span className="tag">SQL</span>
                            </div>
                            
                            <h4 className="tech-heading">Frameworks & Technologies</h4>
                            <div className="skill-tags">
                                <span className="tag">React.js</span>
                                <span className="tag">SpringBoot</span>
                                <span className="tag">.NET</span>
                            </div>

                            <h4 className="tech-heading">Database & Tools</h4>
                            <div className="skill-tags">
                                <span className="tag">My SQL</span>
                                <span className="tag">Git</span>
                                <span className="tag">Postman</span>
                                <span className="tag">Jenkins</span>
                                <span className="tag">Gemini</span>
                            </div>
                        </div>

                    </div>

                    {/* B. Right Column: Image/Photo */}
                    <div className="about-image-container">
                        <img 
                            src={ProfileImage} // Assets folder se dummy image
                            alt="Ajay Vishwakarma - Profile" 
                            className="profile-photo"
                        />
                        {/* Note: Aapko 'src/assets/ajay-profile.png' mein apni image dalni hogi. */}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;