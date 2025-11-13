import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        // 1. Main Section Element
        <section className="hero-section" id='home'>
            
            {/* 2. Content Wrapper Div */}
            <div className="hero-content">
                
                {/* Background Circles (CSS se banenge) */}
                <div className="bg-circle circle-1"></div>
                <div className="bg-circle circle-2"></div>
                
                {/* 3. Text Content */}
                <p className="hero-greeting">
                    Hello, I'm
                </p>
                
                <h1 className="hero-name">
                    Ajay Vishwakarma
                </h1>
                
                <p className="hero-description">
                    As a passionate Full Stack Developer, I thrive on building robust, scalable, and user-friendly applications. 
                    My expertise spans both front-end and back-end technologies, ensuring a seamless and intuitive experience for users. 
                    I believe in writing clean, efficient code and am always eager to learn new technologies to solve complex problems.
                </p>

                {/* 4. Action Buttons */}
                <div className="hero-actions">
                    <a href="#projects" className="home-btn primary-btn">
                        View My Work
                    </a>
                    <a href="#" className="home-btn cv-btn">
                        Download CV
                    </a>
                    <a href="#contact" className="home-btn getintouch-btn">
                        Get In Touch
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;