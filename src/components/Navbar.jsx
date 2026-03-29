import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'glass-nav' : ''}`} style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      padding: scrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
          Digital <span className="text-gradient">Corner</span>
        </a>
        <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <li><a href="#services" className="nav-link">Services</a></li>
          <li><a href="#about" className="nav-link">À Propos</a></li>
          <li><a href="#contact" className="nav-link btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
