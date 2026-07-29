'use client';
import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from './data';

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const timelineSteps = containerRef.current.querySelectorAll('.timeline-step');
    let maxActive = -1;
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = Array.from(timelineSteps).indexOf(entry.target);
                if (idx > maxActive) maxActive = idx;
            }
        });
        
        timelineSteps.forEach((step, i) => {
            step.classList.toggle('active', i <= maxActive);
        });
        
        const progress = containerRef.current?.querySelector('#timelineProgress') as HTMLElement;
        if (progress) {
            const pct = timelineSteps.length > 1 ? (Math.max(0, maxActive) / (timelineSteps.length - 1)) * 100 : 0;
            progress.style.width = pct + '%';
        }
    }, { threshold: 0.4, rootMargin: '0px 0px -40px 0px' });
    
    timelineSteps.forEach(step => timelineObserver.observe(step));
    
    return () => {
        timelineSteps.forEach(step => timelineObserver.unobserve(step));
    };
  }, []);

  return (
    <section id="process" className="section-padding" aria-label="Our process">
      <div className="container">
          <span className="section-label">How We Work</span>
          <h2 className="section-title">From concept to <span style={{ color: 'var(--accent-violet)' }}>launch</span>.</h2>
          <div className="timeline-horizontal" id="timeline" role="list" ref={containerRef}>
              <div className="progress-line" id="timelineProgress" aria-hidden="true"></div>
              {PROCESS_STEPS.map((step, idx) => (
                <div key={idx} className="timeline-step" role="listitem">
                    <div className="icon">{step.icon}</div>
                    <div className="label">{step.label}</div>
                    <div className="desc">{step.desc}</div>
                </div>
              ))}
          </div>
      </div>
    </section>
  );
}
