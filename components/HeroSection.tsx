'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const particles: Particle[] = [];
    const count = 60; // Reduced from 160 to fix severe main thread blocking in O(N^2) connection loops
    let animationFrameId: number;

    function resize() {
      if (!canvas) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        w = canvas.width = rect.width;
        h = canvas.height = rect.height;
      }
    }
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

    function drawConnections() {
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
    }

    function drawLogoText() {
        if (!ctx) return;
        ctx.save();
        const cx = w / 2, cy = h / 2;
        ctx.font = `bold ${Math.min(w, h) * 0.12}px 'Outfit', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const grad = ctx.createLinearGradient(cx - 120, cy, cx + 120, cy);
        grad.addColorStop(0, 'rgba(139, 92, 255, 0.04)');
        grad.addColorStop(0.5, 'rgba(160, 255, 106, 0.06)');
        grad.addColorStop(1, 'rgba(139, 92, 255, 0.04)');
        ctx.fillStyle = grad;
        ctx.fillText('DeepThinkWeb', cx, cy);
        ctx.restore();
    }

    function animate() {
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        drawLogoText();
        animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" aria-label="Hero" style={{ position: 'relative' }}>
      <canvas ref={canvasRef} id="heroCanvas" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', zIndex: 0 }}></canvas>
      <div className="content" style={{ zIndex: 1, position: 'relative' }}>
          <div className="terminal-cursor" aria-label="Headline">
              We Build the Web, <span style={{ color: 'var(--accent-violet)' }}>Differently</span>
              <span className="cursor"></span>
          </div>
          <p className="subhead">DeepThinkWeb blends performance, design, and startup energy to craft digital experiences that stand out.</p>
          <div className="cta-group">
              <Link href="/projects" className="cta-primary">View Our Work</Link>
              <Link href="/#contact" className="cta-secondary">Start a Project</Link>
          </div>
      </div>
      <div className="scroll-hint" aria-hidden="true" style={{ zIndex: 2 }}>
          <span>SCROLL</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
      </div>
    </section>
  );
}
