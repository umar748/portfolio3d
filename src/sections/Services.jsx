import React from 'react';
import { FaCode, FaPaintBrush, FaChartBar } from 'react-icons/fa';
import '../styles/services.css';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      icon: <FaCode />,
      title: 'Web Development',
      description: 'I offer high-quality web development services, creating responsive and interactive websites using modern technologies.'
    },
    {
      id: 2,
      icon: <FaPaintBrush />,
      title: 'Graphic Design',
      description: 'With a creative touch, I provide graphic design services to enhance the visual appeal of your brand and digital content.'
    },
    {
      id: 3,
      icon: <FaChartBar />,
      title: 'Digital Marketing',
      description: 'I offer digital marketing solutions to help businesses build online presence and reach a wider audience effectively.'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="services-title">My <span className="services-highlight">Services</span></h2>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={service.id} className={`service-card ${index === 2 ? 'highlighted' : ''}`}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-name">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#contact" className="service-btn">Read More</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
