import React from 'react';
import './ContactSection.css';
import { FaPaperPlane, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const ContactSection = () => {
  return (
    <>
      <h2 className="section-title">Get In <span className="highlight">Touch</span></h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's talk about everything!</h3>

          <div className="info-item">
            <div className="info-icon"><FaPaperPlane /></div>
            <div>
              <h4>Email</h4>
              <p>thientdv03.work@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon"><FaPhone /></div>
            <div>
              <h4>Phone</h4>
              <p>+84 398 069 880</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon"><FaMapMarkerAlt /></div>
            <div>
              <h4>Location</h4>
              <p>Da Nang City, Viet Nam</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Subject" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Message" rows="5" required></textarea>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
        </form>
      </div>
    </>
  );
};

export default ContactSection;
