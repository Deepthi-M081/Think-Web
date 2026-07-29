'use client';
import { useState, useEffect } from 'react';
import { PROJECTS } from './data';
import Image from 'next/image';

export default function Portfolio() {
  const [view, setView] = useState('reel');
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null);

  const filteredProjects = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeProject]);

  const navigateModal = (delta: number) => {
    if (!activeProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === activeProject.id);
    const newIndex = (currentIndex + delta + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[newIndex]);
  };

  return (
    <>
      <section id="portfolio" className="section-padding" aria-label="Portfolio">
        <div className="container">
            <div className="portfolio-header">
                <div>
                    <span className="section-label">Featured Work</span>
                    <h2 className="section-title">Projects that <span style={{ color: 'var(--accent-violet)' }}>pioneer</span>.</h2>
                </div>
                <div className="controls">
                    <div className="view-toggle" role="group" aria-label="View toggle">
                        <button className={view === 'reel' ? 'active' : ''} onClick={() => setView('reel')}>Reel</button>
                        <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}>Grid</button>
                    </div>
                </div>
            </div>

            {view === 'reel' && (
              <div className="reel-wrapper" id="reelView">
                  <div className="reel" id="projectReel" style={{ '--copies': 2, '--duration': `${filteredProjects.length * 5}s` } as any}>
                      {[...filteredProjects, ...filteredProjects].map((p, i) => (
                        <div 
                          className="project-card" 
                          key={i}
                          onClick={() => setActiveProject(p)}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as any)._rect = e.currentTarget.getBoundingClientRect();
                          }}
                          onMouseMove={(e) => {
                            const rect = (e.currentTarget as any)._rect;
                            if (!rect) return;
                            const x = (e.clientX - rect.left) / rect.width - 0.5;
                            const y = (e.clientY - rect.top) / rect.height - 0.5;
                            e.currentTarget.style.transform = `perspective(1200px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
                          }}
                        >
                            <div className="mockup">
                                <div className="browser-bar">
                                    <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                                    <span className="url">{p.industry} · deepthinkweb.dev</span>
                                </div>
                                <Image src={p.image} alt={p.name} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                                <div className="overlay">
                                    <h3>{p.name}</h3>
                                    <p>{p.industry}</p>
                                    <div className="tech-stack">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                                    <div className="btn-group">
                                        <button className="primary">View Details</button>
                                        {p.live && (
                                          <button className="secondary" onClick={(event) => {
                                            event.stopPropagation();
                                            window.open(p.live, '_blank');
                                          }}>
                                            Live Site
                                          </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="info">
                                <div className="name">{p.name}</div>
                                <div className="industry">{p.industry}</div>
                                <div className="tech">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                                <div className="actions">
                                    <button className="live">View Details</button>
                                    {p.live && (
                                      <button className="live" onClick={(event) => {
                                        event.stopPropagation();
                                        window.open(p.live, '_blank');
                                      }}>
                                        Live Site
                                      </button>
                                    )}
                                </div>
                            </div>
                        </div>
                      ))}
                  </div>
              </div>
            )}

            {view === 'grid' && (
              <div id="portfolio-grid" className="active">
                  <div className="filter-bar" id="filterBar" role="tablist">
                      {['all', 'ecommerce', 'saas', 'landing', 'webapp', 'restaurant', 'fashion', 'cafe', 'ai', 'education', 'hotel'].map(f => (
                        <button 
                          key={f}
                          className={filter === f ? 'active' : ''} 
                          onClick={() => setFilter(f)}
                        >
                          {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                      ))}
                  </div>
                  <div className="grid-masonry" id="masonryGrid">
                      {filteredProjects.map(p => (
                        <div className="grid-item" key={p.id} onClick={() => setActiveProject(p)} style={{ cursor: 'pointer' }}>
                            <Image src={p.image} alt={p.name} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                            <div className="grid-overlay">
                                <h3>{p.name}</h3>
                                <span>{p.industry}</span>
                            </div>
                        </div>
                      ))}
                  </div>
              </div>
            )}
        </div>
      </section>

      {/* MODAL OVERLAY */}
      <div 
        className={`modal-overlay ${activeProject ? 'open' : ''}`} 
        id="modalOverlay" 
        role="dialog" 
        aria-label="Project Details Modal"
        aria-modal="true" 
        onClick={(e) => {
            if ((e.target as HTMLElement).className.includes('modal-overlay')) {
                setActiveProject(null);
            }
        }}
        style={{ zIndex: 100000 }} // Ensure it breaks out securely
      >
          <div className="modal-content">
              <button 
                className="modal-close" 
                id="modalClose" 
                aria-label="Close modal"
                onClick={() => setActiveProject(null)}
              >✕</button>
              <div className="modal-body" id="modalBody">
                  {activeProject && (
                    <>
                        <h2 id="modalTitle">{activeProject.name}</h2>
                        <p className="sub">{activeProject.industry} · {activeProject.tech.join(' · ')}</p>
                        
                        <div className="stats">
                            {Object.entries(activeProject.stats || {}).map(([k, v]) => (
                                <div className="stat" key={k}><div className="num">{v as any}</div><div className="label">{k}</div></div>
                            ))}
                        </div>
                        
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '8px' }}>Challenge</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{activeProject.challenge}</p>
                        
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Solution</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{activeProject.solution}</p>
                        
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Tech Stack</h3>
                        <div className="tech-used">{activeProject.tech.map(t => <span key={t}>{t}</span>)}</div>
                        
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Gallery</h3>
                        <div className="gallery">
                            <Image src={activeProject.image} alt={`${activeProject.name} screenshot 1`} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                            <Image src={activeProject.mockup} alt={`${activeProject.name} screenshot 2`} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                        </div>
                        
                        <button 
                          className="launch-btn" 
                          onClick={() => activeProject.live ? window.open(activeProject.live, '_blank') : alert('Site coming soon.')}
                        >
                            🚀 Launch Site
                        </button>
                    </>
                  )}
              </div>
              <div className="modal-nav">
                  <button id="modalPrev" onClick={() => navigateModal(-1)}>← Previous Project</button>
                  <button id="modalNext" onClick={() => navigateModal(1)}>Next Project →</button>
              </div>
          </div>
      </div>
    </>
  );
}
