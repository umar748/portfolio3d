import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import '../styles/about.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-left">
          <div className="about-content">
            <h2 className="about-title">About Me</h2>
            <p className="about-subtitle">UI/UX Designer</p>
            
            <p className="about-description">
              I'm a passionate full-stack developer with expertise in building scalable web applications. 
              I specialize in JavaScript, React, Node.js, and modern web technologies. With a keen eye for 
              detail and a commitment to clean code, I deliver solutions that are both functional and elegant.
            </p>

            <div className="about-social">
              <a href="https://www.facebook.com/search/top/?q=Umar%20Jutt" target="_blank" rel="noopener noreferrer" className="about-icon"><FaFacebookF /></a>
              <a href="https://www.instagram.com/juttsab78691" target="_blank" rel="noopener noreferrer" className="about-icon"><FaInstagram /></a>
              <a href="https://www.linkedin.com/in/umar-jutt" target="_blank" rel="noopener noreferrer" className="about-icon"><FaLinkedinIn /></a>
              <a href="https://www.github.com/umar748" target="_blank" rel="noopener noreferrer" className="about-icon"><FaGithub /></a>
            </div>

            <a href="#contact" className="about-btn">Learn More</a>
          </div>
        </div>

        <div className="about-right">
          <div className="about-image-wrapper">
            <div className="about-glow"></div>
            <img 
              src="/images/profile.jpg" 
              alt="About Me" 
              className="about-image"
              onError={(e) => {
                e.target.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
              }}
            />
            <div className="about-label">@YourHandle</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
