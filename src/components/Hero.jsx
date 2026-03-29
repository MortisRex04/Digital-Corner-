import React from 'react';

const Hero = () => {
  return (
    <section className="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(255,255,255,0) 70%)',
        filter: 'blur(60px)',
        zIndex: -1,
        borderRadius: '50%'
      }}></div>

      <div className="container" style={{ maxWidth: '800px', textAlign: 'center', margin: '0 auto' }}>
        <div className="animate-fade-in">
          <span style={{ 
            display: 'inline-block', 
            padding: '0.5rem 1rem', 
            background: 'var(--glass-bg)', 
            border: '1px solid var(--glass-border)', 
            borderRadius: '999px',
            fontSize: '0.875rem',
            color: 'var(--accent-primary)',
            marginBottom: '1.5rem',
            fontWeight: 600
          }}>
            L'agence digitale de demain
          </span>
          <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>
            Propulsez votre présence en ligne avec Digital Corner.
          </h1>
          <p className="text-secondary" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Nous concevons des expériences web dynamiques, esthétiques et performantes pour faire décoller votre activité.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#services" className="btn btn-primary">Découvrir nos services</a>
            <a href="#contact" className="btn btn-secondary">Nous contacter</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
