import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import Room from './Room';
import Loader from './Loader';
import TypingAnimation from './TypingAnimation';

const Overlay = () => {
  return (
    <div className="overlay-container">
      {/* Global Star Background */}
      <div className="star-background">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </Canvas>
      </div>

      <div className="overlay">
        <nav className="navbar">
          <div className="logo">Portfolio</div>
          <ul className="nav-links">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#contact" className="btn-download">Download CV <span className="download-icon">📥</span></a>
        </nav>

        <div className="hero">
          <div className="hero-left">
            {/* Parent Div: Requirements 1, 2, 5 */}
            <div className="profile-container">
              {/* Bubble Shape: Requirements 3, 6 */}
              <div className="bubble-wrapper">
                <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
                  <ambientLight intensity={0.8} />
                  <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d2ff" />
                  <Suspense fallback={null}>
                    <Room position={[0, 0, 0]} scale={1.8} />
                  </Suspense>
                  <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
                </Canvas>
              </div>

              {/* Profile Image: Requirements 4, 5 */}
              <img 
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1000&auto=format&fit=crop" 
                alt="Profile" 
                className="profile-pic"
              />
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-content">
              <h3>Hello, I'm</h3>
              <h1>Muhammad Umar</h1>
              <TypingAnimation />
              <p>
                I am a thorough software engineer, having designed, developed, and implemented scalable web and mobile applications for over five years. Expertise in full-stack development, database design, cloud integration, and JavaScript, Python, React, Node.js, and SQL.
              </p>
              
              <div className="social-icons">
                <a href="https://www.facebook.com/search/top/?q=Umar%20Jutt" target="_blank" rel="noopener noreferrer" className="icon"><FaFacebookF /></a>
                <a href="https://www.instagram.com/juttsab78691" target="_blank" rel="noopener noreferrer" className="icon"><FaInstagram /></a>
                <a href="https://www.linkedin.com/in/umar-jutt" target="_blank" rel="noopener noreferrer" className="icon"><FaLinkedinIn /></a>
                <a href="https://www.github.com/umar748" target="_blank" rel="noopener noreferrer" className="icon"><FaGithub /></a>
              </div>

              <div className="buttons">
                <a href="#contact" className="btn btn-hire">Hire Me</a>
                <a href="#contact" className="btn btn-contact">Contact Me</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
