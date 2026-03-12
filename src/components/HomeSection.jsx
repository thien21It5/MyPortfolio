import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa';
import { FaGithubAlt } from 'react-icons/fa6';
import './HomeSection.css';
import myPhoto from '../assets/DSC_1837.JPG';

const HomeSection = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h3 className="greeting">Hello, I'm</h3>
        <h1 className="name">Từ Thiên</h1>

        <div className="typing-container">
          <span className="static-text">And I'm a </span>
          <TypeAnimation
            sequence={[
              'Web Developer',
              2000,
              'Backend Developer',
              2000,
            ]}
            wrapper="span"
            speed={50}
            className="typing-text"
            repeat={Infinity}
          />
        </div>

        <p className="description">
          Backend Developer specializing in building RESTful APIs and scalable server-side applications.
          Experienced with Java, Spring Boot, database design, authentication, and system architecture.</p>

        <div className="social-links">
          <a href="https://github.com/thien21It5" target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/thi%C3%AAn-t%E1%BB%AB-52098b3b4/" target="_blank" rel="noreferrer" className="social-icon"><FaLinkedin /></a>
          <a href="https://www.facebook.com/thien.van.79677471" target="_blank" rel="noreferrer" className="social-icon"><FaFacebook /></a>
        </div>

        <div className="action-buttons">
          <a href="#about" className="btn-primary">More About Me</a>
          <a href="#projects" className="btn-outline">View Projects</a>
        </div>
      </div>

      <div className="home-image-container">
        <div className="glass-shape">
          <div className="profile-placeholder">
            <img src={myPhoto} alt="avatar" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection;
