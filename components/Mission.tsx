'use client';
import { motion } from 'framer-motion';

export default function Mission() {
  return (
    <section id="mission" className="section-padding" aria-label="Our mission">
      <div className="container">
          <span className="section-label">Why DeepThinkWeb</span>
          <h2 className="section-title">Built different.<br />Built better.</h2>
          <div className="grid">
              <motion.div 
                className="mission-pillar visible" 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                  <div className="icon-wrap">
                      <svg viewBox="0 0 40 40">
                          <path d="M20 4 L4 20 L20 36 L36 20 Z" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M20 12 L12 20 L20 28 L28 20 Z" stroke="currentColor" strokeWidth="1.5" />
                          <circle cx="20" cy="20" r="2" fill="currentColor" />
                      </svg>
                  </div>
                  <h3>Websites & Web Apps</h3>
                  <p>From simple brand sites to complex web applications — we build it all with modern tech and clean code.</p>
              </motion.div>
              <motion.div 
                className="mission-pillar visible" 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                  <div className="icon-wrap">
                      <svg viewBox="0 0 40 40">
                          <rect x="6" y="6" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M14 14h12M14 20h8M14 26h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                  </div>
                  <h3>Digital Presence</h3>
                  <p>We care about your digital web presence and craft experiences that engage, convert, and leave a lasting impression.</p>
              </motion.div>
              <motion.div 
                 className="mission-pillar visible" 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ duration: 0.6, delay: 0.3 }}
              >
                  <div className="icon-wrap">
                      <svg viewBox="0 0 40 40">
                          <path d="M20 6 L6 20 L20 34 L34 20 Z" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M20 14v12M14 20h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                  </div>
                  <h3>Affordable & Full Support</h3>
                  <p>Quality doesnt have to break the bank. We offer competitive pricing with dedicated, long-term support.</p>
              </motion.div>
          </div>
      </div>
    </section>
  );
}
