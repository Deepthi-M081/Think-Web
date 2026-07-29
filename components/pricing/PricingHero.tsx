'use client';
 
import { useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import Link from 'next/link';
import styles from '@/app/pricing/page.module.css';
 
export default function PricingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w: number, h: number;
    const particles: Particle[] = [];
    const count = 130;
    
    let animationFrameId: number;
 
    const resize = () => {
        if (!canvas.parentElement) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        w = canvas.width = rect.width;
        h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);
 
    class Particle {
        x!: number;
        y!: number;
        vx!: number;
        vy!: number;
        radius!: number;
        opacity!: number;
        pulse!: number;
        pulseSpeed!: number;
 
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = 1.2 + Math.random() * 2.5;
            this.opacity = 0.3 + Math.random() * 0.5;
            this.pulse = Math.random() * Math.PI * 2;
            this.pulseSpeed = 0.01 + Math.random() * 0.02;
        }
        update() {
            this.pulse += this.pulseSpeed;
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > w) this.vx *= -1;
            if (this.y < 0 || this.y > h) this.vy *= -1;
        }
        draw() {
            if (!ctx) return;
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
    }
 
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
 
    const drawConnections = () => {
        if (!ctx) return;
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
        if (!ctx) return;
        ctx.save();
        const cx = w / 2, cy = h / 2;
        ctx.font = `bold ${Math.min(w, h) * 0.1}px 'Outfit', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const grad = ctx.createLinearGradient(cx - 100, cy, cx + 100, cy);
        grad.addColorStop(0, 'rgba(139, 92, 255, 0.03)');
        grad.addColorStop(0.5, 'rgba(160, 255, 106, 0.05)');
        grad.addColorStop(1, 'rgba(139, 92, 255, 0.03)');
        ctx.fillStyle = grad;
        ctx.fillText('Pricing', cx, cy);
        ctx.restore();
    };
 
    const animate = () => {
        if (!ctx) return;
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
 
  return (
    <section id="hero" className={styles.pricingHero} aria-label="Pricing hero">
        <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true"></canvas>
        <div className={styles.heroContent}>
            <span className={styles.badge}>💰 Transparent, Risk‑Free</span>
            <h1 className={styles.heroTitle}>Choose Your <span className="highlight" style={{ color: 'var(--accent-violet)' }}>Digital</span> Plan</h1>
            <p className={styles.subhead}>
                We believe in honest, straightforward pricing. No surprises, no hidden fees — just high‑performance web solutions with predictable monthly support. Launch your platform on ultra‑fast cloud infrastructure with a low onboarding deposit, and scale as you grow.
            </p>
            <div className={styles.ctaGroup}>
                <Link href="#pricing" className={styles.ctaPrimary}>View Plans</Link>
                <Link href="#faq" className={styles.ctaSecondary}>Read FAQ</Link>
            </div>
        </div>
        <div className={styles.scrollHint} aria-hidden="true">
            <span>SCROLL</span>
            <MousePointer2 size={16} />
        </div>
    </section>
  );
}
