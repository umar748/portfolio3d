import React, { useState } from 'react';
import '../styles/projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'Android App Development',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
      description: 'High-performance Android applications'
    },
    {
      id: 2,
      title: 'Application Development Services',
      category: 'development',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
      description: 'Custom development solutions'
    },
    {
      id: 3,
      title: 'Social App Development',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
      description: 'Interactive social platforms'
    },
    {
      id: 4,
      title: 'Web Dashboard',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      description: 'Analytics and management dashboards'
    },
    {
      id: 5,
      title: 'Cloud Integration',
      category: 'development',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
      description: 'Scalable cloud solutions'
    },
    {
      id: 6,
      title: 'UI/UX Design',
      category: 'design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop',
      description: 'Modern and responsive interfaces'
    }
  ];

  const filteredProjects = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">Latest <span className="projects-highlight">Project</span></h2>

        <div className="projects-filter">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web
          </button>
          <button 
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile
          </button>
          <button 
            className={`filter-btn ${filter === 'design' ? 'active' : ''}`}
            onClick={() => setFilter('design')}
          >
            Design
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-overlay">
                  <a href="#contact" className="project-view-btn">View Project</a>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-name">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
