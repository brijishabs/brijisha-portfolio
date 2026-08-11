import React from 'react';
import { GiBrain } from 'react-icons/gi';
import { FaRobot, FaEye, FaCode } from 'react-icons/fa';
import './About.css';

const whatIDo = [
  {
    icon: <GiBrain />,
    title: 'Machine Learning',
    desc: 'Building predictive models and data-driven solutions.',
    color: '#8b5cf6',
  },
  {
    icon: <FaRobot />,
    title: 'Artificial Intelligence',
    desc: 'Exploring AI techniques to solve real-world problems.',
    color: '#00e5ff',
  },
  {
    icon: <FaEye />,
    title: 'Computer Vision',
    desc: 'Working with image processing and computer vision tasks.',
    color: '#10b981',
  },
  {
    icon: <FaCode />,
    title: 'Web Development',
    desc: 'Creating responsive and user friendly web interfaces.',
    color: '#f59e0b',
  },
  {
    icon: <FaRobot />,
    title: 'Prompt Engineering',
    desc: 'Designing effective prompts and workflows for AI-powered solutions.',
    color: '#f472b6',
  },
];

const stats = [
  { value: '10+', label: 'Projects' },
  { value: '2', label: 'Internships' },
  { value: '5+', label: 'Certifications' },
];

export default function About() {
  return (
    <section id="about" className="about-section" data-animate="fade-up">
      <div className="container">
        <h2 className="section-title">ABOUT ME</h2>

        <div className="about-text">
          <p>
            I recently completed my B.E. in Computer Science and Engineering from <span className="highlight">Mar Ephraem College of Engineering & Technology</span> with a CGPA of 8.85.
          </p>
          <p>
            I am passionate about <span className="highlight">Machine Learning</span>, Artificial Intelligence, Computer Vision and building real-world applications.
          </p>
          <p>
           I enjoy exploring emerging technologies, continuously expanding my skills, and transforming ideas into impactful applications.
          </p>
        </div>

        {/* What I Do */}
        <div className="what-i-do">
          <div className="wid-header">
            <span className="wid-line" />
            <span className="wid-title">WHAT I DO</span>
            <span className="wid-line" />
          </div>

          <div className="wid-grid">
            {whatIDo.map((item, i) => (
              <div className="wid-card card" key={i}>
                <div className="wid-icon" style={{ color: item.color, borderColor: item.color + '40', background: item.color + '10' }}>
                  {item.icon}
                </div>
                <div className="wid-content">
                  <h3 className="wid-title-text" style={{ color: item.color }}>{item.title}</h3>
                  <p className="wid-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="stats-section">
          <div className="stats-header">
            <span className="wid-line" />
            <span className="wid-title">MY STATS</span>
            <span className="wid-line" />
          </div>
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div className="stat-card card" key={i}>
                <span className="stat-value glow-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
