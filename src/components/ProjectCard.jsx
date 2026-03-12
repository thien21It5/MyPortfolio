import React from 'react';
import './ProjectCard.css';
import { FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  return (
    <div className="custom-project-card">
      <img src={project.imgSrc} alt={project.name} className="custom-project-image" />
      
      <div className="custom-project-overlay">
        <h3 className="custom-project-title">{project.name}</h3>

        <div className="custom-project-details">
          <p><strong>Time:</strong> {project.time}</p>
          <p className="custom-project-desc">
            <strong>Description:</strong> {project.description}
          </p>
          <p><strong>Tech:</strong> {project.tech}</p>
          <p><strong>Role:</strong> {project.role}</p>
        </div>

        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="custom-demo-btn">
            <FaExternalLinkAlt />
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
