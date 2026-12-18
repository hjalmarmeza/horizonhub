import React, { useState, useEffect, useRef, useMemo } from 'react';
import { projects } from './data/projects';
import ProjectCard from './components/ProjectCard';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todas');
  const searchInputRef = useRef(null);

  useEffect(() => {
    // iOS Background Heartbeat Activator
    function initAudioHack() {
      const silentAudio = document.getElementById('iosWakeAudio');
      if (silentAudio) {
        silentAudio.play().then(() => {
          console.log("🚀 iOS Background Heartbeat Activado");
          window.removeEventListener('touchstart', initAudioHack);
          window.removeEventListener('click', initAudioHack);
        }).catch(err => console.log("Audio Hack bloqueado:", err));
      }
    }
    window.addEventListener('touchstart', initAudioHack, { once: true });
    window.addEventListener('click', initAudioHack, { once: true });

    // Cmd+K / Ctrl+K Spotlight shortcut
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setSearchTerm('');
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filterCategories = ['Todas', 'Destacadas', 'IA', 'Productividad', 'Finanzas', 'Música', 'Salud'];

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.description && project.description.toLowerCase().includes(searchTerm.toLowerCase()));

      if (!matchesSearch) return false;
      if (activeFilter === 'Todas') return true;
      if (activeFilter === 'Destacadas') return Boolean(project.featured);
      return project.tag.toLowerCase().includes(activeFilter.toLowerCase());
    });
  }, [searchTerm, activeFilter]);

  return (
    <div className="spatial-canvas">
      {/* Ambient Apple-style Mesh Background */}
      <div className="ambient-aurora" aria-hidden="true">
        <div className="aurora-orb orb-1" />
        <div className="aurora-orb orb-2" />
        <div className="aurora-orb orb-3" />
      </div>

      <div className="hub-container">
        {/* Compact Spatial Hero */}
        <header className="hero-section">
          <div className="hero-content">
            <div className="hero-top-meta">
              <span className="ecosystem-pill">
                <span className="pulse-dot" />
                Horizon Ecosystem
              </span>
              <span className="stats-badge">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'App / Widget' : 'Apps & Widgets'}
              </span>
            </div>

            <h1 className="hero-title">Horizon Hub</h1>
            <p className="hero-subtitle">
              Tu ecosistema de aplicaciones, diseñado con precisión espacial.
            </p>

            {/* Spotlight Search Bar */}
            <div className="search-container">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Buscar en el ecosistema..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                aria-label="Buscar aplicaciones o widgets"
              />
              {searchTerm ? (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                >
                  ✕
                </button>
              ) : (
                <kbd className="search-shortcut" aria-hidden="true">⌘K</kbd>
              )}
            </div>
          </div>
        </header>

        {/* Category Filter Bar */}
        <nav className="filter-bar" aria-label="Filtrar por categoría">
          <div className="filter-pills">
            {filterCategories.map(category => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`filter-pill ${activeFilter === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </nav>

        {/* Launchpad Grid */}
        <main>
          {filteredProjects.length > 0 ? (
            <section className="launchpad-grid">
              {filteredProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </section>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">⌘</div>
              <h3>Sin resultados</h3>
              <p>No encontramos aplicaciones que coincidan con "{searchTerm}".</p>
              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('Todas');
                }}
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </main>

        <footer>
          <span>&copy; {new Date().getFullYear()} Hjalmar Meza</span>
          <span className="footer-sep">•</span>
          <span>Horizon Hub Spatial Edition</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
