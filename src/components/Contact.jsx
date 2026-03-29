import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            message: formData.message 
          }
        ]);

      if (error) throw error;
      
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' }); // Reset form
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 5000);
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error.message);
      setStatus({ loading: false, success: false, error: 'Une erreur est survenue lors de l\'envoi de votre message. Veuillez réessayer.' });
    }
  };

  return (
    <section id="contact" style={{ position: 'relative' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Prêt à <span className="text-gradient">Commencer ?</span></h2>
          <p className="text-secondary">
            Contactez Digital Corner dès aujourd'hui et donnons vie à votre projet digital.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {status.success && (
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(76, 175, 80, 0.1)', color: '#4CAF50', border: '1px solid rgba(76, 175, 80, 0.3)', textAlign: 'center' }}>
              Votre message a été envoyé avec succès ! Nous vous recontacterons très vite.
            </div>
          )}
          
          {status.error && (
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(244, 67, 54, 0.1)', color: '#F44336', border: '1px solid rgba(244, 67, 54, 0.3)', textAlign: 'center' }}>
              {status.error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Nom complet</label>
              <input type="text" id="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" style={{ 
                width: '100%', padding: '1rem', borderRadius: '12px', 
                background: 'transparent', border: '1px solid var(--glass-border)',
                color: 'var(--text-primary)', fontSize: '1rem', outline: 'none'
              }} disabled={status.loading} />
            </div>
            <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="email" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Adresse e-mail</label>
              <input type="email" id="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" style={{ 
                width: '100%', padding: '1rem', borderRadius: '12px', 
                background: 'transparent', border: '1px solid var(--glass-border)',
                color: 'var(--text-primary)', fontSize: '1rem', outline: 'none'
              }} disabled={status.loading} />
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="message" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Votre message</label>
            <textarea id="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Comment pouvons-nous vous aider ?" style={{ 
              width: '100%', padding: '1rem', borderRadius: '12px', 
              background: 'transparent', border: '1px solid var(--glass-border)',
              color: 'var(--text-primary)', fontSize: '1rem', outline: 'none', resize: 'vertical'
            }} disabled={status.loading}></textarea>
          </div>

          <button type="submit" disabled={status.loading} className="btn btn-primary" style={{ 
            width: '100%', 
            marginTop: '1rem', 
            opacity: status.loading ? 0.7 : 1,
            cursor: status.loading ? 'not-allowed' : 'pointer'
          }}>
            {status.loading ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
