import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Simple scroll-reveal animations using IntersectionObserver
function initAnimations() {
  const map = {
    'fade-up': 'animate-fadeInUp',
    'fade': 'animate-fadeIn',
    'slide-left': 'animate-slideInLeft',
    'slide-right': 'animate-slideInRight',
  };

  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const name = el.getAttribute('data-animate') || 'fade';
      const cls = map[name] || map['fade'];
      el.classList.add(cls);
      obs.unobserve(el);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// Delay init slightly so React has mounted elements
setTimeout(initAnimations, 80);
