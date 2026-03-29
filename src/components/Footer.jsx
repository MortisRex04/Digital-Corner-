import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      borderTop: '1px solid var(--glass-border)', 
      padding: '4rem 0 2rem',
      marginTop: '4rem',
      background: 'var(--bg-secondary)'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>
              Web<span className="text-gradient">-Académie</span>
            </h3>
            <p className="text-secondary">
              Innovons ensemble pour un web plus performant et captivant.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Liens Rapides</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#services" className="text-secondary hover-white">Services</a></li>
              <li><a href="#about" className="text-secondary hover-white">À Propos</a></li>
              <li><a href="#contact" className="text-secondary hover-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Contact</h4>
            <p className="text-secondary">codjoabraham531@gmail.com</p>
            <p className="text-secondary">+229 0157605891</p>
          </div>
        </div>
        <div style={{ 
          textAlign: 'center', 
          paddingTop: '2rem', 
          borderTop: '1px solid var(--glass-border)',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          &copy; {new Date().getFullYear()} Digital Corner. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
