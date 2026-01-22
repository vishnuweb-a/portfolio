import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const Projects = () => {
  const projects = [
    { title: 'E-commerce Backend', link: 'https://github.com/vishnuweb-a/e-commerce-backend', type: 'GitHub' },
    { title: 'ProductHive', link: 'https://github.com/vishnuweb-a/ProductHive', type: 'GitHub' },
    { title: 'Real-time Chat Application', link: 'https://github.com/vishnuweb-a/web-socket', type: 'GitHub' },
    { title: 'JEE Tracker Application', link: 'https://jee-analyser.vercel.app/', type: 'Live' },
    { title: 'Vidhya Ashram Portfolio', link: 'https://institutestaticapp-demo.vercel.app/', type: 'Live' },
  ];

  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime({
            targets: '.project-card',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: anime.stagger(100),
            easing: 'easeOutQuad'
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="projects" className="section" ref={sectionRef}>
      <h2>Major Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card" style={{ opacity: 0 }}> {/* Start invisible for animation */}
            <h3>{project.title}</h3>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View {project.type}</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
