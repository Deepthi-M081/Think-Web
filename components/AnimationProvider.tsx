'use client';
import { useEffect } from 'react';

export default function AnimationProvider() {
  useEffect(() => {
    const missionPillars = document.querySelectorAll('.mission-pillar');
    const missionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const delay = parseInt((entry.target as HTMLElement).dataset.delay || '0') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
            }
        });
    }, { threshold: 0.2 });
    
    missionPillars.forEach(p => missionObserver.observe(p));

    const timelineSteps = document.querySelectorAll('.timeline-step');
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
        const progress = document.getElementById('timelineProgress');
        if (progress) {
            const pct = timelineSteps.length > 1 ? (Math.max(0, maxActive) / (timelineSteps.length - 1)) * 100 : 0;
            progress.style.width = pct + '%';
        }
    }, { threshold: 0.4, rootMargin: '0px 0px -40px 0px' });
    timelineSteps.forEach(step => timelineObserver.observe(step));

    return () => { missionPillars.forEach(p => missionObserver.unobserve(p));
        timelineSteps.forEach(step => timelineObserver.unobserve(step));
    };
  }, []);

  return null;
}
