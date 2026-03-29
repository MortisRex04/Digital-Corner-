import React from 'react';

const Services = () => {
  const servicesList = [
    {
      title: 'Développement Web',
      description: 'Création de sites performants, accessibles et sur-mesure avec les dernières technologies (React, Node).',
      icon: '💻'
    },
    {
      title: 'Design UI/UX',
      description: 'Conception d\'interfaces esthétiques, modernes (Glassmorphism, Dark mode) et centrées sur l\'utilisateur.',
      icon: '✨'
    },
    {
      title: 'Optimisation SEO',
      description: 'Amélioration de votre visibilité sur les moteurs de recherche pour attirer plus de clients qualifiés.',
      icon: '🚀'
    },
    {
      title: 'Apprentissage en Anglais avancé',
      description: 'Maîtrisez l\'anglais pour propulser votre carrière internationale.',
      icon: '🇬🇧'
    },
    {
      title: 'Français',
      description: 'Perfectionnez votre maîtrise de la langue française pour une communication sans faille.',
      icon: '🇫🇷'
    },
    {
      title: 'Gestion de communauté',
      description: 'Animation et gestion de votre image sur les réseaux sociaux et autres plateformes.',
      icon: '📱'
    }
  ];

  return (
    <section id="services" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Nos <span className="text-gradient">Services</span></h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto' }}>
            L'excellence technologique au service de vos ambitions. Découvrez ce que Digital Corner peut faire pour vous.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {servicesList.map((svc, idx) => (
            <div key={idx} className="glass" style={{ padding: '2.5rem', transition: 'transform 0.3s ease' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{svc.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{svc.title}</h3>
              <p className="text-secondary">{svc.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
