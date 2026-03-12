import React from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectList from './components/ProjectList';
import ContactSection from './components/ContactSection';
import './App.css';

function App() {
  const GITHUB_USERNAME = 'thien21It5';

  return (
    <div className="app">
      <Navbar />
      
      <main>
        <section id="home">
          <HomeSection />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="skills">
          <SkillsSection />
        </section>
        
        <section id="projects">
          {/* We pass the username to let ProjectList fetch via API */}
          <ProjectList username={GITHUB_USERNAME} />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--glass-border)', marginTop: 'auto', color: 'var(--text-muted)' }}>
        <p>&copy; {new Date().getFullYear()} My Portfolio. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;
