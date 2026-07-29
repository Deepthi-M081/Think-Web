'use client';

import { useState, useEffect, useRef } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import Footer from '@/components/Footer';
import styles from './page.module.css';

// Lucide React Icons
import {
  Zap,
  ChevronDown,
  Tag,
  Check,
  Store,
  ShoppingBag,
  MapPin,
  RefreshCw,
  MessageSquare,
  Shield,
  TrendingUp,
  HeartHandshake,
  Mail,
  Phone,
  Globe,
  Calendar, 
  Send,
  Rocket
} from 'lucide-react';

export default function ServicesPage() {
  const [activeSolution, setActiveSolution] = useState(0);
  const [status, setStatus] = useState(''); // idle, loading, sent
  const [loadCalendly, setLoadCalendly] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Hero Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w: number, h: number;
    
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      pulse: number;
      pulseSpeed: number;
      reset: () => void;
      update: () => void;
      draw: () => void;
    }

    const particles: Particle[] = [];
    const count = 140;
    let animationFrameId: number;

    const resize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const createParticle = (): Particle => {
      const p = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        radius: 0,
        opacity: 0,
        pulse: 0,
        pulseSpeed: 0,
        reset() {
          this.x = Math.random() * w;
          this.y = Math.random() * h;
          this.vx = (Math.random() - 0.5) * 0.5;
          this.vy = (Math.random() - 0.5) * 0.5;
          this.radius = 1.2 + Math.random() * 2.5;
          this.opacity = 0.3 + Math.random() * 0.5;
          this.pulse = Math.random() * Math.PI * 2;
          this.pulseSpeed = 0.01 + Math.random() * 0.02;
        },
        update() {
          this.pulse += this.pulseSpeed;
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > w) this.vx *= -1;
          if (this.y < 0 || this.y > h) this.vy *= -1;
        },
        draw() {
          const r = this.radius * (0.8 + 0.2 * Math.sin(this.pulse));
          const alpha = this.opacity * (0.7 + 0.3 * Math.sin(this.pulse));
          ctx.beginPath();
          ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(139, 92, 255, ${alpha})`;
          ctx.fill();
          
          const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r * 3);
          grad.addColorStop(0, `rgba(139, 92, 255, ${alpha * 0.15})`);
          grad.addColorStop(1, 'rgba(139, 92, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(this.x, this.y, r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      p.reset();
      return p;
    };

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
      ctx.font = `bold ${Math.min(w, h) * 0.1}px var(--font-heading), 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const grad = ctx.createLinearGradient(cx - 120, cy, cx + 120, cy);
      grad.addColorStop(0, 'rgba(139, 92, 255, 0.03)');
      grad.addColorStop(0.5, 'rgba(160, 255, 106, 0.05)');
      grad.addColorStop(1, 'rgba(139, 92, 255, 0.03)');
      ctx.fillStyle = grad;
      ctx.fillText('Services', cx, cy);
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.update();
        p.draw();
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

  // Form submit handler (matches standard contact)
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
        headers: {
          'Content-Type': 'application/json',
        },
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

  const handleCalendlyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // @ts-expect-error Calendly is appended dynamically
    if (window.Calendly) {
      // @ts-expect-error Calendly is appended dynamically
      window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
    } else {
      setLoadCalendly(true);
    }
  };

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
               if (window.Calendly) window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
             }}
          />
        </>
      )}

      {/* HERO */}
      <section className={styles.servicesHero} aria-label="Services hero">
        <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true"></canvas>
        <div className={styles.heroContent}>
          <span className={styles.badge}>
            <Zap size={12} style={{ display: 'inline-block', marginRight: '4px', verticalAlign: 'middle' }} /> What We Deliver
          </span>
          <h1 className={styles.heroTitle}>Our <span className="highlight" style={{ color: 'var(--accent-violet)' }}>Services</span></h1>
          <p className={styles.subhead}>
            We engineer digital storefronts and hyper-local SEO strategies that convert Sri Lankan clicks into loyal, paying customers. Ditch the corporate fluff and expensive agencies. We deliver laser-focused, lightning-fast web ecosystems built specifically to scale SMBs in Sri Lanka.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="#core-solutions" className={styles.ctaPrimary}>Explore Solutions</Link>
            <Link href="#contact" className={styles.ctaSecondary}>Let's Talk</Link>
          </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
          <span>SCROLL</span>
          <ChevronDown size={18} />
        </div>
      </section>

      {/* CORE SOLUTIONS */}
      <section id="core-solutions" className="section-padding" aria-label="Core web solutions" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <span className="section-label">⚡ Core Web Solutions</span>
          <h2 className="section-title">Built for <span style={{ color: 'var(--accent-violet)' }}>Sri Lankan</span> business.</h2>
          <p className="section-sub">Two powerful tiers designed to match where you are — from first launch to full-scale commerce.</p>

          <div className={styles.solutionTabs} role="tablist" aria-label="Solution tiers">
            <button 
              className={activeSolution === 0 ? styles.active : ''} 
              onClick={() => setActiveSolution(0)}
              role="tab" 
              aria-selected={activeSolution === 0}
            >
              <span className={styles.icon}><Rocket size={18} /></span> Subdomain Starter Store
            </button>
            <button 
              className={activeSolution === 1 ? styles.active : ''} 
              onClick={() => setActiveSolution(1)}
              role="tab" 
              aria-selected={activeSolution === 1}
            >
              <span className={styles.icon}><Store size={18} /></span> Full-Scale E‑Commerce
            </button>
          </div>

          <div className={styles.solutionPanels}>
            {/* Panel 0: Subdomain Starter Store */}
            <div className={`${styles.solutionPanel} ${activeSolution === 0 ? styles.active : ''}`} role="tabpanel" style={{ display: activeSolution === 0 ? 'grid' : 'none' }}>
              <div className={styles.desc}>
                <span className={styles.meta}><Tag size={12} style={{ display: 'inline-block', marginRight: '4px', verticalAlign: 'middle' }} /> Ideal for startups, home bakers, and cloud kitchens ready to sell online.</span>
                <h3>The Subdomain Starter Store</h3>
                <p>Launch your online presence without the headache of infrastructure management. We build a stunning, mobile-first catalog site under your secure digital roof.</p>
                <div className={styles.featureList}>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>Rapid Deployment:</strong> Go live in under 48 hours with a fully functional storefront.</span>
                  </div>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>Zero Hosting Fees:</strong> Leverage our ultra-reliable global hosting infrastructure—zero cost to you.</span>
                  </div>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>Enterprise-Grade Security:</strong> Your source code is locked down and managed by our expert team, keeping your business data 100% secure.</span>
                  </div>
                </div>
                <Link href="#contact" className={styles.ctaSolution}>Start Your Store &rarr;</Link>
              </div>
              <div className={styles.iconLarge}>
                <Store size={140} strokeWidth={1} />
              </div>
            </div>

            {/* Panel 1: Full-Scale E‑Commerce */}
            <div className={`${styles.solutionPanel} ${activeSolution === 1 ? styles.active : ''}`} role="tabpanel" style={{ display: activeSolution === 1 ? 'grid' : 'none' }}>
              <div className={styles.desc}>
                <span className={styles.meta}><Tag size={12} style={{ display: 'inline-block', marginRight: '4px', verticalAlign: 'middle' }} /> For established brands, wholesalers, and multi-branch retailers demanding high performance.</span>
                <h3>Full-Scale E‑Commerce Systems</h3>
                <p>A robust, custom-coded commerce engine designed to handle thousands of transactions seamlessly—even during peak traffic spikes.</p>
                <div className={styles.featureList}>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>.lk Domain Authority:</strong> Boost brand trust with a premium local domain, fully integrated and configured.</span>
                  </div>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>Seamless Local Payments:</strong> Native integration with PayHere, WebXpay, and direct bank transfers for hassle-free checkouts.</span>
                  </div>
                  <div className={styles.feature}>
                    <span className={styles.check}><Check size={16} strokeWidth={2.5} /></span> 
                    <span><strong>Mobile Headless CMS:</strong> Manage your entire inventory, pricing, and promotions on the go from any mobile device.</span>
                  </div>
                </div>
                <Link href="#contact" className={styles.ctaSolution}>Launch Your Store &rarr;</Link>
              </div>
              <div className={styles.iconLarge}>
                <ShoppingBag size={140} strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH & OPTIMIZATION */}
      <section id="growth" className="section-padding" aria-label="Growth and optimization add-ons" style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <span className="section-label">🚀 Growth &amp; Optimization Add-ons</span>
          <h2 className="section-title">Supercharge your <span style={{ color: 'var(--accent-violet)' }}>digital</span> footprint.</h2>
          <p className="section-sub">Turn visibility into revenue with these powerful extensions — each engineered for Sri Lankan market realities.</p>

          <div className={styles.growthGrid}>
            {/* Tag 3: Google Maps */}
            <div className={styles.growthCard}>
              <span className={styles.number}>03</span>
              <span className={styles.iconWrap}><MapPin size={40} strokeWidth={1.5} /></span>
              <h3>Google Maps &amp; Local SEO Setup</h3>
              <p>Dominate local search results. When neighbors search for what you offer, your store appears first. Full Maps verification, LANKAQR review generation, and one-click routing.</p>
              <div className={styles.featureTags}>
                <span>Maps Verification</span>
                <span>LANKAQR Review System</span>
                <span>One-Click Directions</span>
              </div>
            </div>

            {/* Tag 4: Legacy Website Upgrade */}
            <div className={styles.growthCard}>
              <span className={styles.number}>04</span>
              <span className={styles.iconWrap}><RefreshCw size={40} strokeWidth={1.5} /></span>
              <h3>Legacy Website Upgrades &amp; Replatforming</h3>
              <p>Break free from outdated, sluggish templates. We seamlessly migrate your content to ultra-modern, high-performance code. Zero downtime, pure Next.js architecture.</p>
              <div className={styles.featureTags}>
                <span>Zero-Downtime Migration</span>
                <span>Next.js Transformation</span>
                <span>Serverless Hosting</span>
              </div>
            </div>

            {/* Tag 5: Speed Optimization */}
            <div className={styles.growthCard}>
              <span className={styles.number}>05</span>
              <span className={styles.iconWrap}><Zap size={40} strokeWidth={1.5} /></span>
              <h3>Blazing-Fast Speed Optimization</h3>
              <p>Blazing-fast load times, even on 3G networks. We engineer performance to keep your customers engaged. 100/100 Lighthouse scores, next-gen compression, and global edge caching.</p>
              <div className={styles.featureTags}>
                <span>100/100 Lighthouse Score</span>
                <span>Next-Gen Compression</span>
                <span>Global Edge Caching</span>
              </div>
            </div>

            {/* Tag 6: Social Media Hub */}
            <div className={styles.growthCard}>
              <span className={styles.number}>06</span>
              <span className={styles.iconWrap}><MessageSquare size={40} strokeWidth={1.5} /></span>
              <h3>Social Media Hub &amp; Tech Consultancy</h3>
              <p>Turn social media followers into paying customers. Unify your channels, automate WhatsApp funnels, integrate delivery APIs, and get expert payment advisory.</p>
              <div className={styles.featureTags}>
                <span>WhatsApp Automation</span>
                <span>Delivery API Integration</span>
                <span>Payment Advisory</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAINTENANCE ADVANTAGE */}
      <section id="maintenance" className="section-padding" aria-label="Maintenance advantage" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <span className="section-label">🛠️ The DeepThinkWeb Advantage</span>
          <h2 className="section-title">Maintenance that <span style={{ color: 'var(--accent-violet)' }}>works</span> for you.</h2>
          <p className="section-sub">We don't just build and leave. We become your dedicated tech partner, ensuring your business runs smoothly 24/7.</p>

          <div className={styles.maintenanceGrid}>
            <div className={styles.maintenanceCard}>
              <span className={styles.icon}><MessageSquare size={36} strokeWidth={1.5} /></span>
              <h4>Managed via WhatsApp</h4>
              <p>Need to update a price or add a product? Just WhatsApp us. We handle the tech, you handle the business.</p>
            </div>
            <div className={styles.maintenanceCard}>
              <span className={styles.icon}><Shield size={36} strokeWidth={1.5} /></span>
              <h4>Fortified Security</h4>
              <p>Active SSL monitoring, daily security sweeps, and zero vulnerability plugins. Your data is safe.</p>
            </div>
            <div className={styles.maintenanceCard}>
              <span className={styles.icon}><TrendingUp size={36} strokeWidth={1.5} /></span>
              <h4>Data-Driven Growth</h4>
              <p>We track performance and user behavior so we can continually optimize your site for maximum conversions.</p>
            </div>
          </div>

          <div className={styles.maintenanceCta}>
            <span className={styles.bigIcon}><HeartHandshake size={48} strokeWidth={1.5} /></span>
            <h3>Ready to scale with a tech team that actually cares?</h3>
            <p>We're with you for the long haul — from launch through every update, promotion, and growth spurt. No hidden fees, no surprises.</p>
            <Link href="#contact" className={styles.btn}>Start Your Partnership &rarr;</Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding" aria-label="Contact">
      <div className="container">
          <div className="contact-grid">
              <div className="left">
                  <h2 className="title">Ready to Build <span style={{ color: 'var(--accent-violet)' }}>Something Great</span>?</h2>
                  <p className="sub">Lets talk about your next project. No fluff, just real solutions.</p>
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
                          <label htmlFor="message">Tell us about your project</label>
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
                      <div className="globe-icon">🌐</div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Distributed team, global impact.</p>
                      <div className="tech-note">⚡ Next.js · Prisma · APIs</div>
                  </div>
                  <a 
                    href="" 
                    onClick={(e) => {
                      e.preventDefault();
                      // @ts-expect-error Calendly is appended dynamically
                      if (window.Calendly) {
                        // @ts-expect-error Calendly is appended dynamically
                        window.Calendly.initPopupWidget({url: 'https://calendly.com/thinkweb-service-com'});
                      } else {
                        setLoadCalendly(true);
                      }
                    }} 
                    className="calendly-placeholder" 
                    style={{ textDecoration: 'none' }}
                  >
                      <span style={{ color: 'var(--text-primary)' }}>📅 Book a call</span>
                      <span className="mock-btn">Schedule Here →</span>
                  </a>
              </div>
          </div>
      </div>
    </section>

      <Footer />
    </main>
  );
}
