'use client';
import { motion } from 'framer-motion';

export default function OurPromise() {
  return (
    <section id="our-promise" className="section-padding" aria-label="Our Promise" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <blockquote style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', lineHeight: 1.4, fontWeight: 500, color: 'var(--text-primary)', margin: '0 0 30px 0', fontStyle: 'italic' }}>
            &quot;I believe that technology should work for you, not against you. We strip away the jargon, handle the edge hosting and security, and deliver a premium online presence that converts. At DeepThinkWeb, we give you an easy tech life, period&quot;
          </blockquote>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
            &mdash; Our Promise
          </p>
        </motion.div>
      </div>
    </section>
  );
}
