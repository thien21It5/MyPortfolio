import React from 'react';
import './SkillsSection.css';
import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaJava, FaGitAlt, FaLanguage, FaPortrait, FaDocker } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiVite, SiSpringboot, SiMysql, SiJsonwebtokens } from 'react-icons/si';
import { DiMsqlServer } from "react-icons/di";
import { MdLanguage } from "react-icons/md";

const SkillsSection = () => {
  const backendSkills = [
    { name: 'Java', icon: <FaJava color="#007396" /> },
    { name: 'Spring Boot', icon: <SiSpringboot color="#6DB33F" /> },
    { name: 'Node.js', icon: <FaNodeJs color="#339933" /> },
    { name: 'MySQL', icon: <SiMysql color="#4479A1" /> },
    { name: 'SQL Server', icon: <DiMsqlServer color="#CC2927" /> },
    { name: 'JWT', icon: <SiJsonwebtokens color="#FF0000" /> },
    { name: 'Git & GitHub', icon: <FaGitAlt color="#F05032" /> },
  ];

  const frontendSkills = [
    { name: 'React', icon: <FaReact color="#61DAFB" /> },
    { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
    { name: 'HTML5', icon: <FaHtml5 color="#E34F26" /> },
    { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" /> },
    { name: 'Vite', icon: <SiVite color="#646CFF" /> },
    { name: 'Docker', icon: <FaDocker color="#61DAFB" /> },

  ];

  const languages = [
    { name: 'English (Intermediate)', icon: <MdLanguage color="#4A90E2" /> },
    { name: 'Korean (Intermediate)', icon: <MdLanguage color="#E24A4A" /> },
  ];

  return (
    <>
      <h2 className="section-title">Technical <span className="highlight">Skills</span> & Languages</h2>
      <p className="skills-subtitle">Technologies and languages I use</p>

      <div className="skills-container">
        <div className="skill-category">
          <h3 className="category-title">Backend & Database</h3>
          <div className="skills-grid">
            {backendSkills.map((skill, index) => (
              <div key={index} className="skill-chip">
                <div className="skill-icon">{skill.icon}</div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h3 className="category-title">Frontend & Tools</h3>
          <div className="skills-grid">
            {frontendSkills.map((skill, index) => (
              <div key={index} className="skill-chip">
                <div className="skill-icon">{skill.icon}</div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h3 className="category-title">Languages</h3>
          <div className="skills-grid">
            {languages.map((skill, index) => (
              <div key={index} className="skill-chip">
                <div className="skill-icon">{skill.icon}</div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SkillsSection;
