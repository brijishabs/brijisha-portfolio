import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Connect from './components/Connect';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function App() {
  return (
    <>
      {/* Background effects */}
      <div className="bg-grid" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Connect />
      </main>

      <footer>
        <div className="footer-socials">
          <a href="https://github.com/brijishabs" target="_blank" rel="noreferrer" className="social-link" title="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/brijisha-b-s-54b51624a/" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:brijisha2004@gmail.com" className="social-link" title="Email">
            <FaEnvelope />
          </a>
        </div>
        <p>&copy; 2025 Brijisha B S. All rights reserved.</p>
      </footer>
    </>
  );
}
