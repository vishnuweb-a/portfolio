import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime({
            targets: ['.education-card', '.skills-card'],
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: anime.stagger(200),
            easing: 'easeOutQuad'
          });

          anime({
            targets: '.skill-item',
            scale: [0, 1],
            opacity: [0, 1],
            delay: anime.stagger(100, { start: 500 }),
            easing: 'spring(1, 80, 10, 0)'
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
    <section id="about" className="section" ref={sectionRef}>
      <h2>About Me</h2>
      <div className="education-card" style={{ opacity: 0, marginBottom: '2rem' }}>
        <h3>Education</h3>
        <ul>
          <li><strong>SRM University Sonipat Haryana</strong> - B.Tech (Current, 1st Sem CGPA: 9.91)</li>
          <li><strong>St Pauls High School</strong> - 12th (92%)</li>
          <li><strong>St Pauls Academy</strong> - 10th (ICSE, 93%)</li>
        </ul>
      </div>
      <div className="skills-card" style={{ opacity: 0 }}>
        <h3>Core Foundation</h3>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-icon" dangerouslySetInnerHTML={{ __html: skill.svg }} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const skills = [
  { name: 'HTML', svg: '<svg viewBox="0 0 24 24" fill="#E34F26"><path d="M12 2L2 5l2 15 8 2 8-2 2-15-10-3zm0 18l-5.5-1.5L5 9h14l-1.5 9.5L12 20z"/></svg>' },
  { name: 'CSS', svg: '<svg viewBox="0 0 24 24" fill="#1572B6"><path d="M12 2L2 5l2 15 8 2 8-2 2-15-10-3zm0 18l-5.5-1.5L5 9h14l-1.5 9.5L12 20z"/></svg>' },
  { name: 'Javascript', svg: '<svg viewBox="0 0 24 24" fill="#F7DF1E"><rect x="2" y="2" width="20" height="20" rx="2"/><path fill="#000" d="M6 6h12v12H6z"/></svg>' },
  { name: 'Node.js', svg: '<svg viewBox="0 0 24 24" fill="#339933"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 17.5L4.5 15V9L12 5.5 19.5 9v6L12 19.5z"/></svg>' },
  { name: 'GSAP', svg: '<svg viewBox="0 0 24 24" fill="#88CE02"><circle cx="12" cy="12" r="10"/></svg>' },
  { name: 'WebSocket', svg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/></svg>' },
  { name: 'AI Agents', svg: '<svg viewBox="0 0 24 24" fill="#00d4ff"><circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1" fill="#000"/><circle cx="15" cy="10" r="1" fill="#000"/><path d="M9 14s1.5 2 3 2 3-2 3-2" stroke="#000" fill="none"/></svg>' }
];

export default About;
