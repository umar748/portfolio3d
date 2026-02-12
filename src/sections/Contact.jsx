import React from 'react';
import { FaWhatsapp, FaEnvelope, FaInstagram, FaPhone, FaGithub, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import '../styles/contact.css';

const Contact = () => {
  const contactInfo = [
    {
      id: 1,
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      value: '03221341803',
      link: 'https://wa.me/923221341803',
      color: '#25D366'
    },
    {
      id: 2,
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'umarjutt1252@gmail.com',
      link: 'mailto:umarjutt1252@gmail.com',
      color: '#FF6B6B'
    },
    {
      id: 3,
      icon: <FaInstagram />,
      title: 'Instagram',
      value: '@juttsab78691',
      link: 'https://instagram.com/juttsab78691',
      color: '#E1306C'
    },
    {
      id: 4,
      icon: <FaGithub />,
      title: 'GitHub',
      value: 'umar748',
      link: 'https://github.com/umar748',
      color: '#FFFFFF'
    },
    {
      id: 5,
      icon: <FaPhone />,
      title: 'Phone',
      value: '03221341803',
      link: 'tel:+923221341803',
      color: '#00CFFF'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Get In <span className="contact-highlight">Touch</span></h2>
        <p className="contact-subtitle">Let's connect and collaborate</p>

        <div className="contact-grid">
          {contactInfo.map((info) => (
            <a 
              key={info.id}
              href={info.link}
              target={info.id !== 2 ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="contact-card"
              style={{ '--contact-color': info.color }}
            >
              <div className="contact-icon">{info.icon}</div>
              <h3 className="contact-info-title">{info.title}</h3>
              <p className="contact-info-value">{info.value}</p>
              <div className="contact-arrow">→</div>
            </a>
          ))}
        </div>

        <div className="contact-footer">
          <p className="contact-message">
            Feel free to reach out to me through any of the above channels. I'm always happy to discuss new projects and opportunities!
          </p>

          <div className="social-icons-container">
            <a href="https://www.facebook.com/search/top/?q=Umar%20Jutt" target="_blank" rel="noopener noreferrer" className="social-icon facebook" title="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/juttsab78691" target="_blank" rel="noopener noreferrer" className="social-icon instagram" title="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com/in/umar-jutt" target="_blank" rel="noopener noreferrer" className="social-icon linkedin" title="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="https://www.github.com/umar748" target="_blank" rel="noopener noreferrer" className="social-icon github" title="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
