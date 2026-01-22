import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime({
            targets: '.contact-content',
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 1000,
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
    <section id="contact" className="section" ref={sectionRef}>
      <div className="contact-content" style={{ opacity: 0, textAlign: 'center' }}>
        <h2>Contact</h2>
        <p style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Passionate for learning tech</p>
        <div className="social-links" style={{ justifyContent: 'center' }}>
          <a href="https://github.com/vishnuweb-a" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/vishnu-bhardwaj-81006b382" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
