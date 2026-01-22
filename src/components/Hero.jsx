import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const Hero = () => {
  useEffect(() => {
    anime({
      targets: '.title',
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 1500,
      easing: 'easeOutExpo',
      delay: 500
    });

    anime({
      targets: '.subtitle',
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 1500,
      easing: 'easeOutExpo',
      delay: 1000
    });

    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 20;
      const y = (window.innerHeight / 2 - e.clientY) / 20;

      const img = document.querySelector('.hero-image');
      if (img) {
        img.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="title">Vishnu Bhardwaj</h1>
        <p className="subtitle">Developer & Tech Enthusiast</p>
      </div>
      <div className="hero-image-container">
        <img src="/src/assets/profile.jpg" alt="Vishnu Bhardwaj" className="hero-image" />
      </div>
    </section>
  );
};

export default Hero;
