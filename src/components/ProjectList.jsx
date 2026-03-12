import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectList.css';

// Import images from the assets folder
import project1Img from '../assets/project1.JPG';
import project2Img from '../assets/project2.png';
import project3Img from '../assets/project3.png';

const ProjectList = () => {
  const projects = [
    {
      id: 1,
      name: 'TOPIK Learning Web',
      time: 'Mar 2025 - Now',
      description: 'Web platform for TOPIK exam preparation featuring learning modules, mock tests, and progress tracking.',
      tech: 'ReactJS, Tailwind, Spring Boot, SQL Server, Azure',
      role: 'Fullstack Developer',
      demoUrl: 'https://github.com/orgs/Org-KoraStudyWeb/repositories',
      imgSrc: project1Img,
    },
    {
      id: 2,
      name: 'TOPIK Practice App',
      time: 'Jun 2024 - Nov 2024',
      description: 'Cross-platform mobile app for learning Korean vocabulary, grammar, listening, and simulating mock tests.',
      tech: 'Flutter, Next.js',
      role: 'Developer & System Analysis',
      demoUrl: 'https://github.com/orgs/Org-KoreaLearningApp/repositories',
      imgSrc: project2Img,
    },
    {
      id: 3,
      name: 'Medical Supplies Web',
      time: 'May 2023 - Jul 2023',
      description: 'E-commerce platform for medical supplies featuring a shopping cart and VNPay integrated checkout.',
      tech: 'Java, Spring Boot, MySQL, Angular',
      role: 'Fullstack Developer',
      demoUrl: 'https://github.com/orgs/A0722i1-Org/repositories',
      imgSrc: project3Img,
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2 className="section-title">
          My <span className="highlight">Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectList;
