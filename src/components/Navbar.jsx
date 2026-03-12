import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Add background to navbar on scroll
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section using scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold to accurately detect when a section is sufficiently visible
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveTab(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar flex justify-between items-center ${scrolled ? 'glass-nav' : ''}`}>
      <div className="navbar-container">
        <div className="logo cursor-pointer text-2xl font-bold">
          <span className="text-white">Thiên</span>
          <span className="text-secondary">.dev</span>
        </div>
        <ul className="nav-links flex gap-6">
          <li><a href="#home" className={activeTab === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#about" className={activeTab === 'about' ? 'active' : ''}>About</a></li>
          <li><a href="#skills" className={activeTab === 'skills' ? 'active' : ''}>Skills</a></li>
          <li><a href="#projects" className={activeTab === 'projects' ? 'active' : ''}>Projects</a></li>
          <li><a href="#contact" className={activeTab === 'contact' ? 'active' : ''}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
