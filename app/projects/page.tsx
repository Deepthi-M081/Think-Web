'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import Footer from '@/components/Footer';
import { PROJECTS, Project } from '@/components/data';
import styles from './page.module.css';

// Lucide React Icons
import {
  MousePointer2,
  ChevronsDown,
  BarChart3,
  Rocket,
  Coins,
  Trophy,
  Smartphone,
  Globe,
  Calendar,
  Check
} from 'lucide-react';

export default function ProjectsPage() {
  const [view, setView] = useState('reel');
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [status, setStatus] = useState(''); // idle, loading, sent
  const [loadCalendly, setLoadCalendly] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const filteredProjects = filter === 'all' ? PROJECTS : PROJECTS.filter((p: Project) => p.category === filter);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  // Modal navigation
  const navigateModal = (delta: number) => {
    if (!activeProject) return;
    const currentIndex = PROJECTS.findIndex((p: Project) => p.id === activeProject.id);
    const newIndex = (currentIndex + delta + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[newIndex]);
  };

  // Canvas particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w: number, h: number;
    let animationFrameId: number;
    const count = 130;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      pulse: number;
      pulseSpeed: number;
    }

    const particles: Particle[] = [];

    const resize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const createParticle = (): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: 1.2 + Math.random() * 2.5,
      opacity: 0.3 + Math.random() * 0.5,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.01 + Math.random() * 0.02
    });

    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.3;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 255, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const drawLogoText = () => {
      ctx.save();
      const cx = w / 2, cy = h / 2;
      ctx.font = `bold ${Math.min(w, h) * 0.1}px var(--font-heading)`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const grad = ctx.createLinearGradient(cx - 100, cy, cx + 100, cy);
      grad.addColorStop(0, 'rgba(139, 92, 255, 0.03)');
      grad.addColorStop(0.5, 'rgba(174, 82, 231, 0.05)');
      grad.addColorStop(1, 'rgba(139, 92, 255, 0.03)');
      ctx.fillStyle = grad;
      ctx.fillText('Work', cx, cy);
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.pulse += p.pulseSpeed;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const r = p.radius * (0.8 + 0.2 * Math.sin(p.pulse));
        const alpha = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 255, ${alpha})`;
        ctx.fill();

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        grad.addColorStop(0, `rgba(139, 92, 255, ${alpha * 0.15})`);
        grad.addColorStop(1, 'rgba(139, 92, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        ctx.fill();
      });
      drawConnections();
      drawLogoText();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('sent');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('idle');
      }
    } catch {
      setStatus('idle');
    }
  };

  const copies = filteredProjects.length < 3 ? 6 : 2;
  const project = activeProject;

  return (
    <main>
      {loadCalendly && (
        <>
          <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
          <Script
            src="https://assets.calendly.com/assets/external/widget.js"
            strategy="afterInteractive"
            onLoad={() => {
              // @ts-expect-error Calendly is appended dynamically
              if (window.Calendly) {
                // @ts-expect-error Calendly is appended dynamically
                window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
              }
            }}
          />
        </>
      )}

      {/* HERO */}
      <section id="hero" className={styles.projectsHero} aria-label="Work hero">
        <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true"></canvas>
        <div className={styles.heroContent}>
          <span className={styles.badge}>🔧 Live Frameworks</span>
          <h1 className={styles.heroTitle}>Engineered <span className="highlight" style={{ color: 'var(--accent-violet)' }}>Blueprints</span> &amp; Frameworks</h1>
          <p className={styles.subhead}>
            We don&apos;t just design templates. We engineer production-ready, high-speed web infrastructure built specifically to load instantly on weak local mobile signals. Explore our active, custom-coded system blueprints.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="#blueprints" className={styles.ctaPrimary}>Explore Blueprints</Link>
            <Link href="#framework-hook" className={styles.ctaSecondary}>Why Frameworks?</Link>
          </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
          <span>SCROLL</span>
          <ChevronsDown size={18} />
        </div>
      </section>

      {/* BLUEPRINTS SHOWCASE */}
      <section id="blueprints" className="section-padding" aria-label="Engineered blueprints" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="portfolio-header">
            <div>
              <span className="section-label">⚙️ Active Frameworks</span>
              <h2 className="section-title">Production-ready <span style={{ color: 'var(--accent-violet)' }}>engines</span>.</h2>
            </div>
            <div className="controls">
              <div className="view-toggle" role="group" aria-label="View toggle">
                <button className={view === 'reel' ? 'active' : ''} onClick={() => setView('reel')} aria-pressed={view === 'reel'}>Reel</button>
                <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-pressed={view === 'grid'}>Grid</button>
              </div>
            </div>
          </div>

          {/* Reel View */}
          {view === 'reel' && (
            <div className="reel-wrapper" id="reelView">
              <div className="reel" id="projectReel" style={{ '--copies': copies, '--duration': `${Math.max(filteredProjects.length * 4, 20)}s` } as any}>
                {(Array(copies).fill(filteredProjects).flat() as Project[]).map((p: Project, index: number) => {
                  const projectFeatures = p.features && p.features.length ? p.features : [
                    'High-performance architecture',
                    'Mobile-first design',
                    'Production-ready deployment'
                  ];
                  return (
                    <div
                      key={`${p.id}-${index}`}
                      className="project-card"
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
                        e.currentTarget.style.transform = `perspective(1200px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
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
                        <div className="overlay" style={{ padding: '24px 28px' }}>
                          <div className="project-type" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-violet)', textTransform: 'uppercase', marginBottom: '4px' }}>{p.projectType || 'Web Framework'}</div>
                          <h3>{p.name}</h3>
                          <p style={{ fontSize: '0.9rem', margin: '8px 0 12px' }}>{p.description}</p>
                          <div className="tech-stack">{p.tech.map((t: string) => <span key={t}>{t}</span>)}</div>
                          <div className="btn-group" style={{ marginTop: '16px' }}>
                            <button className="primary" onClick={(e) => { e.stopPropagation(); setActiveProject(p); }}>Case Study</button>
                            {p.live && (
                              <button className="secondary" onClick={(e) => {
                                e.stopPropagation();
                                window.open(p.live, '_blank');
                              }}>
                                Live Site
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="info">
                        <div className="project-type" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-violet)', textTransform: 'uppercase', marginBottom: '4px' }}>{p.projectType || 'Web Framework'}</div>
                        <div className="name">{p.name}</div>
                        <div className="industry" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>{p.tech.join(' · ')}</div>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>{p.description}</p>
                        <div className="features" style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                          {projectFeatures.slice(0, 3).map((feat: string, idx: number) => (
                            <div className="feat" key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              <span className="check" style={{ color: 'var(--accent-lime)' }}>✓</span> {feat}
                            </div>
                          ))}
                        </div>
                        <div className="benchmark" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-lime)', background: 'var(--accent-lime-dim)', padding: '4px 14px', borderRadius: '50px', display: 'inline-block', border: '1px solid rgba(160, 255, 106, 0.08)' }}>⚡ {p.benchmark || '100/100 Lighthouse Score'}</div>
                        <div className="actions" style={{ display: 'flex', gap: '12px', marginTop: '14px' }}>
                          <button className="live" onClick={(e) => { e.stopPropagation(); setActiveProject(p); }} style={{ background: 'var(--accent-violet)', color: '#fff', border: 'none', borderRadius: '50px', padding: '6px 18px', fontSize: '0.8rem', fontWeight: 500 }}>Case Study</button>
                          {p.live && (
                            <button className="live" onClick={(e) => {
                              e.stopPropagation();
                              window.open(p.live, '_blank');
                            }} style={{ background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', borderRadius: '50px', padding: '6px 18px', fontSize: '0.8rem', fontWeight: 500 }}>
                              Live Site
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grid View */}
          {view === 'grid' && (
            <div id="portfolio-grid" className="active">
              <div className="filter-bar" id="filterBar" role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
                {['all', 'ecommerce', 'saas', 'landing', 'webapp', 'restaurant', 'fashion', 'cafe', 'education', 'hotel', 'beauty'].map((f: string) => (
                  <button
                    key={f}
                    className={filter === f ? 'active' : ''}
                    onClick={() => setFilter(f)}
                    role="tab"
                    aria-selected={filter === f}
                  >
                    {f === 'all' ? 'All' : f === 'webapp' ? 'Web Apps' : f === 'ecommerce' ? 'E‑commerce' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <div className="grid-masonry" id="masonryGrid">
                {filteredProjects.map((p: Project) => (
                  <div
                    className="grid-item"
                    key={p.id}
                    onClick={() => setActiveProject(p)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Image src={p.image} alt={p.name} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                    <div className="grid-overlay">
                      <div className="grid-type" style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{p.projectType || 'Framework'}</div>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#fff', fontSize: '1.1rem' }}>{p.name}</h4>
                      <div className="grid-tech" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                        {p.tech.slice(0, 3).map((t: string) => (
                          <span key={t} style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', padding: '2px 10px', borderRadius: '50px', background: 'rgba(139, 92, 255, 0.25)', color: '#fff' }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Frameworks? Section */}
      <section id="framework-hook" className="section-padding" aria-label="Why your website is an asset" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div className={styles.hookWrapper}>
            <div className={styles.hookLeft}>
              <span className={styles.badge} style={{ color: 'var(--accent-lime)', background: 'var(--accent-lime-dim)', border: '1px solid rgba(170, 98, 246, 0.1)' }}>📈 Your Website = Your Business Asset</span>
              <h2 className="section-title">Why Your Website Is the <span style={{ color: 'var(--accent-violet)' }}>Most Valuable</span> Asset in Your Digital Ecosystem</h2>
              <p>
                Your website isn&apos;t a cost center — it&apos;s a revenue-generating machine that works 24/7, builds
                trust, captures leads, and automates sales. It&apos;s your most scalable marketing channel and your
                brand&apos;s digital headquarters. We engineer every framework to maximize that asset value: lightning
                speed, conversion‑focused design, and future‑proof technology that keeps you ahead of the
                competition. Because when your website performs, your business grows.
              </p>
              <Link href="#contact" className={styles.ctaHook}>Build Your Digital Asset</Link>
            </div>
            <div className={styles.hookRight}>
              <div className={styles.iconGrid}>
                <div className={styles.iconBox}><BarChart3 size={32} /></div>
                <div className={styles.iconBox}><Rocket size={32} /></div>
                <div className={styles.iconBox}><Coins size={32} /></div>
                <div className={styles.iconBox}><Trophy size={32} /></div>
                <div className={styles.iconBox}><Smartphone size={32} /></div>
                <div className={styles.iconBox}><Globe size={32} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding" aria-label="Contact">
        <div className="container">
          <div className="contact-grid">
            <div className="left">
              <h2 className="title">Ready to Build Your <span style={{ color: 'var(--accent-violet)' }}>Digital Asset</span>?</h2>
              <p className="sub">Pick a framework, tell us your business goals, and we&apos;ll engineer a website that drives real ROI.</p>
              <form className="contact-form" id="contactForm" noValidate onSubmit={handleSubmit}>
                <div className="field">
                  <input type="text" id="name" name="name" autoComplete="name" placeholder=" " required aria-required="true" />
                  <label htmlFor="name">Your Name</label>
                </div>
                <div className="field">
                  <input type="email" id="email" name="email" autoComplete="email" placeholder=" " required aria-required="true" />
                  <label htmlFor="email">Email Address</label>
                </div>
                <div className="field">
                  <textarea id="message" name="message" placeholder=" " required aria-required="true"></textarea>
                  <label htmlFor="message">Tell us about your business and goals</label>
                </div>
                <button type="submit" className={`submit-btn ${status === 'sent' ? 'sent' : ''}`} disabled={status === 'loading' || status === 'sent'}>
                  <span>{status === 'sent' ? 'Sent!' : status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                  <span className="plane">✈</span>
                </button>
                {status === 'sent' && (
                  <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(167, 139, 250, 0.1)', color: 'var(--accent-violet)', borderRadius: '8px', border: '1px solid rgba(167, 139, 250, 0.2)', textAlign: 'center', fontWeight: 'bold' }}>
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
              </form>
            </div>
            <div className="right">
              <div className="globe-placeholder">
                <div className="badge">🌍 Remote-First</div>
                <Globe size={64} style={{ color: 'var(--accent-violet)', margin: '16px 0' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Distributed team, global impact.</p>
                <div className="tech-note" style={{ marginTop: '10px', fontSize: '0.85rem', color: 'var(--accent-lime)' }}>⚡ Next.js · Prisma · APIs</div>
              </div>
              <a
                href=""
                onClick={(e) => {
                  e.preventDefault();
                  // @ts-expect-error Calendly is appended dynamically
                  if (window.Calendly) {
                    // @ts-expect-error Calendly is appended dynamically
                    window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
                  } else {
                    setLoadCalendly(true);
                  }
                }}
                className="calendly-placeholder"
                style={{ textDecoration: 'none' }}
              >
                <span style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={18} /> Book a call</span>
                <span className="mock-btn">Schedule Here →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP MODAL */}
      {project && (
        <div
          className={`modal-overlay open`}
          id="caseModal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if ((e.target as HTMLElement).className.includes('modal-overlay')) {
              setActiveProject(null);
            }
          }}
          style={{ zIndex: 100000 }}
        >
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
            >✕</button>
            <div className="modal-body">
              <h2>{project.name}</h2>
              <p className="sub">{project.industry} · {project.projectType || 'Web Framework'} · {project.tech.join(' · ')}</p>

              <div className="stats">
                {Object.entries((project.stats as Record<string, string>) || {}).map(([k, v]: [string, string]) => (
                  <div className="stat" key={k}>
                    <div className="num">{v}</div>
                    <div className="label">{k}</div>
                  </div>
                ))}
              </div>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '8px' }}>Challenge</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{project.challenge}</p>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Solution</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{project.solution}</p>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Tech Stack</h3>
              <div className="tech-used">
                {project.tech.map((t: string) => <span key={t}>{t}</span>)}
              </div>

              {project.features && (
                <>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Key Features</h3>
                  <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px', marginTop: '4px' }}>
                    {project.features.map((f: string, idx: number) => <li key={idx}>{f}</li>)}
                  </ul>
                </>
              )}

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Performance</h3>
              <p style={{ color: 'var(--accent-lime)', fontFamily: 'var(--font-mono)', background: 'var(--accent-lime-dim)', padding: '8px 16px', borderRadius: 'var(--radius-sm)', display: 'inline-block', border: '1px solid rgba(160, 255, 106, 0.08)' }}>
                ⚡ {project.benchmark || '100/100 Lighthouse Score'}
              </p>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginTop: '16px' }}>Gallery</h3>
              <div className="gallery">
                <Image src={project.image} alt={`${project.name} screenshot 1`} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                {project.mockup && (
                  <Image src={project.mockup} alt={`${project.name} screenshot 2`} width={800} height={500} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                )}
              </div>

              <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  className="launch-btn"
                  onClick={() => project.live ? window.open(project.live, '_blank') : alert('Site coming soon.')}
                >
                  🚀 Launch Site
                </button>
              </div>
            </div>

            <div className="modal-nav">
              <button id="modalPrev" onClick={() => navigateModal(-1)}>← Previous Project</button>
              <button id="modalNext" onClick={() => navigateModal(1)}>Next Project →</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
