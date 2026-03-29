import React from 'react';

const About = () => {
  return (
    <section id="about" style={{ background: 'var(--bg-secondary)', padding: '6rem 0' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
        <div style={{ flex: '1 1 400px' }}>
          <div className="glass" style={{ height: '400px', width: '100%', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(168,85,247,0.2) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '4rem' }}>🎓</span>
          </div>
        </div>
        <div style={{ flex: '1 1 400px' }}>
          <h2 className="heading-lg">À Propos de <br /><span className="text-gradient">Digital Corner</span></h2>
          <p className="text-secondary" style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
            Fondée avec la vision de révolutionner l'apprentissage et la prestation de services digitaux,
            Digital Corner combine expertise technique et design premium.
          </p>
          <p className="text-secondary" style={{ marginBottom: '2rem' }}>
            Nous croyons en un web ouvert, esthétiquement irréprochable et extrêmement rapide.
            Notre équipe d'experts vous accompagne de l'idée initiale jusqu'au déploiement final, tout en garantissant une expérience utilisateur hors du commun.
          </p>
          <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}><span style={{ color: 'var(--accent-primary)' }}>✓</span> Design Premium</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}><span style={{ color: 'var(--accent-primary)' }}>✓</span> Performance</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}><span style={{ color: 'var(--accent-primary)' }}>✓</span> Évolutivité</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}><span style={{ color: 'var(--accent-primary)' }}>✓</span> Innovation</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
