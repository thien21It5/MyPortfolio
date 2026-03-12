import React from "react";
import "./AboutSection.css";
import myPhoto from "../assets/DSC_1837.JPG";

const AboutSection = () => {
  return (
    <>
      <h2 className="section-title">
        About <span className="highlight">Me</span>
      </h2>
      <div className="about-container">
        <div className="about-image">
          <div className="about-img-box">
            <div className="img-placeholder">
              <img src={myPhoto} alt="avatar" />
            </div>
          </div>
        </div>
        <div className="about-content">
          <h3>
            Web Developer & <span className="highlight">Backend Developer</span>
          </h3>
          <p>
            I am a final-year student majoring in Software Engineering at the
            Vietnam-Korean University of Information and Communication
            Technology. I have a background in Java, Spring Boot, and MySQL/SQL
            Server databases. During my studies, I participated in various
            course projects such as developing web applications, remote computer
            control systems, and cross-platform vocabulary learning apps. I have
            a strong interest in backend development, a high willingness to
            learn, good teamwork skills, and I am always ready to adapt to new
            environments.
          </p>

          <div className="about-stats">
            <div className="stat-box">
              <h4>1+</h4>
              <p>Years Experience</p>
            </div>
            <div className="stat-box">
              <h4>3+</h4>
              <p>Completed Projects</p>
            </div>
            <div className="stat-box">
              <h4>20+</h4>
              <p>GitHub Repos</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutSection;
