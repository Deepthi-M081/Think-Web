'use client';

import { useState, useEffect, useRef } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import {
  ChevronsDown,
  Zap,
  Puzzle,
  Handshake,
  Leaf,
  Rocket,
  Users,
  Calendar,
  Globe,
  Check,
  Mail,
  Briefcase,
} from 'lucide-react';
import { FiLinkedin } from 'react-icons/fi';


const TEAM_DATA = [
  {
    name: 'Deepthi Mahendran',
    role: 'Founder & Lead Developer',
    bio: 'Deepthi is the architect behind every framework we ship. With a relentless focus on performance and clean code, she turns complex business requirements into elegant digital solutions. She believes great software is invisible — it just works.',
    funFact: '⚡ Coffee-powered coder for fun',
    linkedin: 'https://linkedin.com/in/deepthi-m081',
    image: '',
  },
  {
    name: 'R. Pranaw Dev',
    role: 'Operations & QA Associates',
    bio: 'Pranaw brings clarity to chaos. He translates business goals into actionable product roadmaps, ensuring every project we take on delivers real ROI. His strategic eye keeps the team focused on what matters most: your success.',
    funFact: '🎨 Loves learning new frameworks',
    linkedin: 'https://linkedin.com/in/ravichandran-pranaw-dev-47a97a382/',
    image: '',
  },
];

const VALUES = [
  {
    icon: Zap,
    title: 'Impact over Hours',
    desc: 'We trust you to get the job done and value deep work over busy work. Your output matters more than your screen time.',
  },
  {
    icon: Puzzle,
    title: 'Ownership & Autonomy',
    desc: "You'll own your projects from start to finish, with the freedom to make technical and strategic decisions. We're here to support, not micromanage.",
  },
  {
    icon: Handshake,
    title: 'Grow Together',
    desc: 'We invest in your growth — whether it\'s learning a new framework, attending a conference, or side projects. Your success is our success.',
  },
  {
    icon: Leaf,
    title: 'Remote-First, Sri Lanka Rooted',
    desc: "Work from anywhere, but stay connected to a team that understands the local market and global trends. We're building a future that transcends borders.",
  },
];

const IMPACT = [
  { number: '12+', label: 'Projects Shipped' },
  { number: '100%', label: 'Remote Culture' },
  { number: '48hrs', label: 'Avg. Sprint Cycle' },
  { number: '∞', label: 'Learning & Coffee Budget ☕' },
];

export default function TeamPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState('');
  const [loadCalendly, setLoadCalendly] = useState(false);

  /* ── canvas animation ─────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    let animId: number;

    interface P {
      x: number; y: number; vx: number; vy: number;
      radius: number; opacity: number; pulse: number; pulseSpeed: number;
    }
    const particles: P[] = [];

    const resize = () => {
      if (!canvas.parentElement) return;
      const r = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = r.width;
      h = canvas.height = r.height;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 130; i++) {
      particles.push({
        x: Math.random() * (w || 1200),
        y: Math.random() * (h || 600),
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: 1.2 + Math.random() * 2.5,
        opacity: 0.3 + Math.random() * 0.5,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02,
      });
    }

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139,92,255,${(1 - d / 140) * 0.25})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.pulse += p.pulseSpeed;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const r = p.radius * (0.8 + 0.2 * Math.sin(p.pulse));
        const a = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,255,${a})`;
        ctx.fill();
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        g.addColorStop(0, `rgba(139,92,255,${a * 0.15})`);
        g.addColorStop(1, 'rgba(139,92,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        ctx.fill();
      });
      drawLines();
      // ghost text
      ctx.save();
      const cx = w / 2, cy = h / 2;
      ctx.font = `bold ${Math.min(w, h) * 0.1}px var(--font-heading)`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const grad = ctx.createLinearGradient(cx - 100, cy, cx + 100, cy);
      grad.addColorStop(0, 'rgba(139,92,255,0.03)');
      grad.addColorStop(0.5, 'rgba(174,82,231,0.05)');
      grad.addColorStop(1, 'rgba(139,92,255,0.03)');
      ctx.fillStyle = grad;
      ctx.fillText('Team', cx, cy);
      ctx.restore();
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  /* ── contact form ─────────────────────────────────── */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get('name'),
      email: fd.get('email'),
      message: fd.get('message'),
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

  return (
    <main>
      {loadCalendly && (
        <>
          <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
          <Script
            src="https://assets.calendly.com/assets/external/widget.js"
            strategy="afterInteractive"
            onLoad={() => {
              // @ts-expect-error calendly global
              if (window.Calendly) window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
            }}
          />
        </>
      )}

      {/* ── HERO ─────────────────────────────────────── */}
      <section id="hero" className={styles.teamHero} aria-label="Team hero">
        <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.badge}>👥 The Forge</span>
          <h1 className={styles.heroTitle}>
            The People Behind the <span style={{ color: 'var(--accent-violet)' }}>ThinkWeb</span>
          </h1>
          <p className={styles.subhead}>
            We&apos;re a tight-knit team of engineers, designers, and strategists who believe in crafting web
            experiences that matter. No egos, no corporate fluff just a shared obsession with building digital
            tools that actually work for your businesses.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="#team-grid" className={styles.ctaPrimary}>Meet the Team</Link>
            <Link href="#values" className={styles.ctaSecondary}>Our Culture</Link>
          </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
          <span>SCROLL</span>
          <ChevronsDown size={18} />
        </div>
      </section>

      {/* ── TEAM GRID ────────────────────────────────── */}
      <section
        id="team-grid"
        className="section-padding"
        aria-label="Team members"
        style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="container">
          <span className="section-label">👨‍💻 Meet the Forge</span>
          <h2 className="section-title">
            The <span style={{ color: 'var(--accent-violet)' }}>people</span> behind the code.
          </h2>
          <p className="section-sub">
            We&apos;re a remote-first team spread across Sri Lanka, united by a shared passion for clean code,
            bold design, and real business impact.
          </p>

          <div className={styles.teamGrid}>
            {TEAM_DATA.map((member) => (
              <div key={member.name} className={styles.teamCard}>
                <div className={styles.photoWrap}>
                  {member.image ? (
                    <Image
                      className={styles.photo}
                      src={member.image}
                      alt={member.name}
                      width={400}
                      height={400}
                      style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                    />
                  ) : (
                    <div className={styles.photoPlaceholder}>
                      <span className={styles.placeholderInitial}>{member.name.charAt(0)}</span>
                    </div>
                  )}
                  <span className={styles.roleBadge}>{member.role}</span>
                  <span className={styles.statusDot} title="Available for projects" />
                </div>
                <div className={styles.cardInfo}>
                  <div className={styles.memberName}>{member.name}</div>
                  <div className={styles.memberRole}>{member.role}</div>
                  <p className={styles.memberBio}>{member.bio}</p>
                  <div className={styles.funFact}>{member.funFact}</div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.connectBtn}
                  >
                    <FiLinkedin size={16} />
                    Connect
                  </a>
                </div>
              </div>
            ))}

            {/* Hiring card */}
            <div className={styles.hiringCard}>
              <div className={styles.hiringIcon}><Rocket size={52} strokeWidth={1.5} /></div>
              <h4>We&apos;re Hiring!</h4>
              <p>Join the forge and help us build the future of the Sri Lankan web.</p>
              <div className={styles.rolesList}>
                {/* {['Frontend Engineer', 'Backend Developer', 'UI/UX Designer', 'Project Manager'].map(r => (
                  <span key={r} className={styles.roleTag}>{r}</span>
                ))} */}
              </div>
              <Link href="#connect" className={styles.btnHiring}>Apply Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────── */}
      <section
        id="values"
        className="section-padding"
        aria-label="Our culture"
        style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="container">
          <span className="section-label">🧭 The Forge Mindset</span>
          <h2 className="section-title">
            Why you&apos;ll love <span style={{ color: 'var(--accent-violet)' }}>working here</span>.
          </h2>
          <p className="section-sub">
            We believe in async communication, radical candor, and continuous learning. We&apos;re building a
            place where the best idea wins, not the loudest voice.
          </p>

          <div className={styles.valuesGrid}>
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className={styles.valueCard}>
                <div className={styles.valueIcon}><Icon size={36} strokeWidth={1.5} /></div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS ─────────────────────────────── */}
      <section
        id="impact"
        className="section-padding"
        aria-label="Our impact"
        style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="container">
          <span className="section-label">📊 The Forge by Numbers</span>
          <h2 className="section-title">
            What we&apos;ve <span style={{ color: 'var(--accent-violet)' }}>built</span> together.
          </h2>
          <p className="section-sub">
            A snapshot of our journey so far — and the scale of impact you&apos;ll contribute to.
          </p>

          <div className={styles.impactGrid}>
            {IMPACT.map(({ number, label }) => (
              <div key={label} className={styles.impactStat}>
                <div className={styles.impactNumber}>{number}</div>
                <div className={styles.impactLabel}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DUAL CTA ─────────────────────────────────── */}
      <section
        id="connect"
        className="section-padding"
        aria-label="Connect with us"
        style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="container">
          <span className="section-label">🤝 Let&apos;s Connect</span>
          <h2 className="section-title">
            For <span style={{ color: 'var(--accent-violet)' }}>Clients</span> &amp;{' '}
            <span style={{ color: 'var(--accent-violet)' }}>Talent</span>.
          </h2>
          <p className="section-sub">
            Whether you&apos;re looking to build a digital asset or build your career — we&apos;re here for you.
          </p>

          <div className={styles.connectGrid}>
            {/* Clients */}
            <div className={styles.connectCard}>
              <span className={styles.cardTag}>💼 For Clients</span>
              <div className={styles.cardIconBig}><Briefcase size={44} strokeWidth={1.5} /></div>
              <h3>Start a Project</h3>
              <p>
                Ready to bring your vision to life? Let&apos;s talk about your goals, timeline, and budget.
                We&apos;ll help you build a digital asset that drives real ROI.
              </p>
              <div className={styles.featureList}>
                {['Custom web development', 'Performance & SEO optimization', '48-hour rapid deployment', 'Ongoing maintenance & support'].map(f => (
                  <div key={f} className={styles.feat}>
                    <Check size={16} className={styles.checkIcon} style={{ color: 'var(--accent-lime)', flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
              <a href="mailto:hello@deepthinkweb.dev" className={styles.btnSolid}>
                <Mail size={16} /> Start a Project →
              </a>
            </div>

            {/* Talent */}
            <div className={styles.connectCard}>
              <span className={styles.cardTag}>🚀 For Talent</span>
              <div className={styles.cardIconBig}><Users size={44} strokeWidth={1.5} /></div>
              <h3>Join the Forge</h3>
              <p>
                We&apos;re always on the lookout for curious, driven people who want to build meaningful things.
                Send us your portfolio, GitHub, or LinkedIn profile.
              </p>
              <div className={styles.featureList}>
                {['Remote-first culture', 'Ownership & autonomy', 'Continuous learning & growth', 'Work on high-impact projects'].map(f => (
                  <div key={f} className={styles.feat}>
                    <Check size={16} style={{ color: 'var(--accent-lime)', flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
              <a href="mailto:thinkwebcareers@gmail.com" className={styles.btnOutline}>
                Apply Now →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────── */}
      <section id="contact" className="section-padding" aria-label="Contact">
        <div className="container">
          <div className="contact-grid">
            <div className="left">
              <h2 className="title">
                Ready to Build <span style={{ color: 'var(--accent-violet)' }}>Something Great</span>?
              </h2>
              <p className="sub">Let&apos;s talk about your next project. No fluff, just real solutions.</p>
              <form className="contact-form" id="contactForm" noValidate onSubmit={handleSubmit}>
                <div className="field">
                  <input type="text" id="team-name" name="name" autoComplete="name" placeholder=" " required aria-required="true" />
                  <label htmlFor="team-name">Your Name</label>
                </div>
                <div className="field">
                  <input type="email" id="team-email" name="email" autoComplete="email" placeholder=" " required aria-required="true" />
                  <label htmlFor="team-email">Email Address</label>
                </div>
                <div className="field">
                  <textarea id="team-message" name="message" placeholder=" " required aria-required="true"></textarea>
                  <label htmlFor="team-message">Tell us about your project</label>
                </div>
                <button
                  type="submit"
                  className={`submit-btn ${status === 'sent' ? 'sent' : ''}`}
                  disabled={status === 'loading' || status === 'sent'}
                >
                  <span>{status === 'sent' ? 'Sent!' : status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                  <span className="plane">✈</span>
                </button>
                {status === 'sent' && (
                  <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(167,139,250,0.1)', color: 'var(--accent-violet)', borderRadius: '8px', border: '1px solid rgba(167,139,250,0.2)', textAlign: 'center', fontWeight: 'bold' }}>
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
                <div className="tech-note" style={{ marginTop: '10px' }}>⚡ Next.js · Prisma · APIs</div>
              </div>
              <a
                href=""
                onClick={(e) => {
                  e.preventDefault();
                  // @ts-expect-error calendly global
                  if (window.Calendly) {
                    // @ts-expect-error calendly global
                    window.Calendly.initPopupWidget({ url: 'https://calendly.com/thinkweb-service-com' });
                  } else {
                    setLoadCalendly(true);
                  }
                }}
                className="calendly-placeholder"
                style={{ textDecoration: 'none' }}
              >
                <span style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={18} /> Book a call
                </span>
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
