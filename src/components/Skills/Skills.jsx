import React from "react";
import "./Skills.css";

function Skills() {
    const skillsData = [
        {
            category: "Languages",
            icon: "fas fa-code",
            skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Python"],
        },
        {
            category: "Frameworks",
            icon: "fas fa-cubes",
            skills: ["React", "Express", "Flask"],
        },
        {
            category: "Styling",
            icon: "fas fa-paint-brush",
            skills: ["SCSS", "Tailwind CSS", "Bootstrap"],
        },
        {
            category: "Backend",
            icon: "fas fa-server",
            skills: ["Node.js", "REST API", "JWT"],
        },
        {
            category: "Tools",
            icon: "fas fa-tools",
            skills: ["Git", "GitHub", "Figma", "VS Code"],
        },
    ];

    return (
        <div className="container">
            <div className="Skills">
                <h1 className="skills-title">
                    <span>#</span>skills <div className="line"></div>
                </h1>

                <div className="skills-table">
                    {skillsData.map((item, index) => (
                        <div className="skills-row" key={index}>
                            <span className="category">
                                <i className={item.icon}></i> {item.category}
                            </span>
                            <div className="skills-boxes">
                                {item.skills.map((skill, idx) => (
                                    <div className="skill-box" key={idx}>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Skills;
