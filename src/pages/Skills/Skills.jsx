import React from 'react';
import './Skills.css';

const skillsData = [
    {
        category: "Programming Languages",
        skills: ["C#", "JavaScript", "HTML5", "CSS3", "Python", "SQL"]
    },
    {
        category: "Frameworks & Technologies",
        skills: ["React.js", ".NET Core", "ASP.NET MVC", "Entity Framework", "Node.js"]
    },
    {
        category: "Database & Tools",
        skills: ["SQL Server / SSMS", "MongoDB", "Power BI", "Git", "Visual Studio"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">
                
                {/* Section Header */}
                <div className="section-header">
                    <h2>My Technical Skills</h2>
                    <p className="section-subtitle">The tools and technologies I use to build robust applications.</p>
                </div>

                <div className="skills-grid-wrapper">
                    {skillsData.map((data, index) => (
                        <div key={index} className="skill-category-card">
                            <h3 className="category-title">{data.category}</h3>
                            <div className="skill-tags-list">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;