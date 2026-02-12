import React from 'react';
import '../styles/skills.css';

const Skills = () => {
  const skillsData = {
    frontend: [
      { name: 'React', level: 90 },
      { name: 'JavaScript', level: 95 },
      { name: 'HTML & CSS', level: 92 },
      { name: 'Tailwind CSS', level: 88 }
    ],
    backend: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 87 },
      { name: 'SQL', level: 90 }
    ],
    tools: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Figma', level: 80 },
      { name: 'Docker', level: 75 },
      { name: 'VS Code', level: 95 }
    ]
  };

  const SkillBar = ({ name, level }) => (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${level}%` }}></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">My <span className="skills-highlight">Skills</span></h2>
        <p className="skills-subtitle">Web Development Expertise</p>

        <div className="skills-grid">
          {/* Frontend Skills */}
          <div className="skills-category">
            <h3 className="category-title">Frontend</h3>
            <div className="category-content">
              {skillsData.frontend.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div className="skills-category">
            <h3 className="category-title">Backend</h3>
            <div className="category-content">
              {skillsData.backend.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="skills-category">
            <h3 className="category-title">Tools & Tech</h3>
            <div className="category-content">
              {skillsData.tools.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
