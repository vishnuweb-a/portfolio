import React, { useEffect, useRef } from 'react';

const Cursor = () => {
  const cursorRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const cursor = cursorRef.current;

    // Create particle container
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '9999';
    document.body.appendChild(particleContainer);

    const colors = ['#9400D3', '#4B0082', '#0000FF', '#00FF00', '#FFFF00', '#FF7F00', '#FF0000']; // VIBGYOR

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      const size = Math.random() * 5 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = color;
      particle.style.position = 'absolute';
      particle.style.borderRadius = '50%';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.pointerEvents = 'none';
      particle.style.transition = 'transform 0.5s linear, opacity 0.5s linear';

      particleContainer.appendChild(particle);
      particlesRef.current.push({ element: particle, createdAt: Date.now() });

      // Animate away
      setTimeout(() => {
        const destX = (Math.random() - 0.5) * 50;
        const destY = (Math.random() - 0.5) * 50;
        particle.style.transform = `translate(${destX}px, ${destY}px)`;
        particle.style.opacity = '0';
      }, 10);

      // Cleanup
      setTimeout(() => {
        if (particle.parentNode) particle.parentNode.removeChild(particle);
      }, 600);
    };

    const handleMouseMove = (e) => {
      createParticle(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (particleContainer.parentNode) particleContainer.parentNode.removeChild(particleContainer);
    };
  }, []);

  return null; // Logic-only component for global effect
};

export default Cursor;
