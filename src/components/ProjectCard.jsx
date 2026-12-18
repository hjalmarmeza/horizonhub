import React, { useEffect, useState } from 'react';

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const checkStatus = async () => {
      // Delay to avoid network hit on mobile
      await new Promise(r => setTimeout(r, Math.random() * 2000));
      try {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), 8000);
        await fetch(project.url, { mode: 'no-cors', signal: controller.signal, cache: 'no-cache' });
        clearTimeout(id);
        setStatus('online');
      } catch {
        setStatus('offline');
      }
    };
    checkStatus();
  }, [project.url]);

  // Artistic placeholder generator
  const getArtisticPlaceholder = (name, tag) => {
    const gradients = {
      'Salud': 'linear-gradient(135deg, #FF375F, #FF6482)',
      'Seguridad': 'linear-gradient(135deg, #FF9F0A, #FFD60A)',
      'Finanzas': 'linear-gradient(135deg, #30D158, #63E6BE)',
      'Música': 'linear-gradient(135deg, #BF5AF2, #DA8FFF)',
      'Productividad': 'linear-gradient(135deg, #5E5CE6, #7D7AFF)',
      'IA': 'linear-gradient(135deg, #0A84FF, #64D2FF)',
      'Default': 'linear-gradient(135deg, #2C2C2E, #48484A)'
    };

    const emojis = {
      'Seguridad': '🛡️',
      'Asistente de Voz': '🎙️',
      'Gestión': '🍽️',
      'Ahorro Inteligente': '💰',
      'Finanzas': '💳',
      'Juego IA': '🕹️',
      'Clima & Emoción': '🌈',
      'Asistente de Código': '💻',
      'Juego WebCam': '🏎️',
      'Landing Page': '✨',
      'Networking': '📇',
      'Salud Ocular': '👁️'
    };

    const key = Object.keys(gradients).find(k => tag.includes(k)) || 'Default';
    const emoji = emojis[Object.keys(emojis).find(k => tag.includes(k) || name.includes(k))] || '🚀';

    return (
      <div className="artistic-placeholder" style={{ background: gradients[key] }}>
        <span className="placeholder-emoji">{emoji}</span>
        <span className="placeholder-text-inner">{name}</span>
      </div>
    );
  };

  const statusLabel = status === 'online' ? 'Activo' : status === 'offline' ? 'Inactivo' : 'Verificando';

  return (
    <a
      href={project.url}
      className={`project-card ${project.featured ? 'featured' : ''}`}
      data-category={project.tag}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="card-glass-highlight" aria-hidden="true" />

      <div className="card-top-row">
        <span className="tag">{project.tag}</span>
        <div className="card-badges">
          {project.featured && <span className="featured-badge">Destacado</span>}
          <span className={`status-pill ${status}`} title={`Estado: ${statusLabel}`}>
            <span className="status-dot" />
          </span>
        </div>
      </div>

      <div className="image-container">
        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            decoding="async"
            fetchpriority={project.featured ? 'high' : 'low'}
            onError={() => setImageError(true)}
          />
        ) : (
          getArtisticPlaceholder(project.name, project.tag)
        )}
      </div>

      <div className="project-info">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="launch-arrow" aria-hidden="true">↗</span>
        </div>
        {project.description && (
          <p className="project-description">{project.description}</p>
        )}
      </div>
    </a>
  );
};

export default ProjectCard;
