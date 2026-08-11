import React, { useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaJava } from 'react-icons/fa';
import { SiPython, SiTensorflow, SiOpencv, SiPandas, SiNumpy, SiScikitlearn } from 'react-icons/si';
import { GiBrain } from 'react-icons/gi';
import { MdOutlineStorage } from 'react-icons/md';
import { BsLightningChargeFill } from 'react-icons/bs';
import { HiAcademicCap } from 'react-icons/hi';
import './Hero.css';

const techStack = [
  { icon: <SiPython />, label: 'Python', color: '#3b82f6' },
  { icon: <FaJava />, label: 'Java', color: '#f59e0b' },
  { icon: <GiBrain />, label: 'Machine\nLearning', color: '#8b5cf6' },
  { icon: <BsLightningChargeFill />, label: 'Deep\nLearning', color: '#00e5ff' },
  { icon: <MdOutlineStorage />, label: 'SQL', color: '#10b981' },
  { icon: <SiTensorflow />, label: 'TensorFlow', color: '#f97316' },
  { icon: <SiOpencv />, label: 'OpenCV', color: '#22c55e' },
  { icon: <SiPandas />, label: 'Pandas', color: '#6366f1' },
  { icon: <SiNumpy />, label: 'NumPy', color: '#0ea5e9' },
  { icon: <SiScikitlearn />, label: 'Scikit-learn', color: '#f472b6' },
];

export default function Hero() {
  const imgRef = useRef(null);

  return (
    <section id="home" className="hero-section" data-animate="fade-up">
      <div className="container">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            <p className="hero-greeting animate-fadeInUp">Hi, I'm</p>
            <h1 className="hero-name">
              <span className="name-line glow-text">Brijisha</span>
              <span className="name-line glow-text">B S</span>
            </h1>
            <div className="hero-badge">
              <span className="badge-dot" />
              Aspiring AI/ML Engineer
            </div>
            <p className="hero-bio">
              Exploring the future through Artificial Intelligence, Machine Learning, and intelligent automation. Driven by curiosity, innovation, and the pursuit of creating smart solutions that make a meaningful impact in the digital world.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                VIEW PROJECTS
              </a>
              <a href="#connect" className="btn btn-secondary">
                CONNECT WITH ME
              </a>
            </div>

            {/* Social Links */}
            <div className="hero-socials">
              <a href="https://github.com/brijishabs" target="_blank" rel="noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/brijisha-b-s-54b51624a/" target="_blank" rel="noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="mailto:brijisha2004@gmail.com" className="social-link">
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Right: Profile Image */}
          <div className="hero-image-wrap">
            <div className="profile-ring-outer">
              <div className="profile-ring-inner">
                <img
                  ref={imgRef}
                  src="./profile.png"
                  alt="Brijisha B S"
                  className="profile-img"
                />
              </div>
              <div className="ring-decoration ring-1" />
              <div className="ring-decoration ring-2" />
              <div className="ring-glow" />
            </div>
            {/* Floating particles */}
            <span className="particle p1" />
            <span className="particle p2" />
            <span className="particle p3" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-arrow" />
          <div className="scroll-arrow" />
          <div className="scroll-arrow" />
        </div>

        {/* Tech Stack */}
        <div className="tech-stack-section">
          <div className="tech-stack-header">
            <span className="ts-line" />
            <span className="ts-title">TECH STACK</span>
            <span className="ts-line" />
          </div>
          <div className="tech-grid">
            {techStack.map((tech, i) => (
              <div className="tech-item" key={i}>
                <div className="tech-icon" style={{ color: tech.color, borderColor: tech.color + '40', boxShadow: `0 0 12px ${tech.color}30` }}>
                  {tech.icon}
                </div>
                <span className="tech-label">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education Snapshot */}
        <div className="education-box card">
          <div className="edu-icon">
            <HiAcademicCap />
          </div>
          <div className="edu-info">
            <div className="edu-text">
              <p className="edu-title">EDUCATION SNAPSHOT</p>
              <p className="edu-degree">B.E Computer Science and Engineering</p>
              <p className="edu-college">Mar Ephraem College of Engineering & Technology</p>
            </div>
            <div className="edu-cgpa">
              <span className="cgpa-label">CGPA</span>
              <span className="cgpa-value glow-text">8.85</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
