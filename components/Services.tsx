'use client';
import { useState } from 'react';
import { SERVICES } from './data';

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="services" className="section-padding" aria-label="Services">
      <div className="container">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Services that <span style={{ color: 'var(--accent-violet)' }}>transform</span>.</h2>
          <div className="services-tabs" role="tablist">
              {SERVICES.map((s, idx) => (
                <button 
                  key={idx}
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={activeTab === idx ? 'active' : ''} 
                  onClick={() => setActiveTab(idx)}
                >
                  {s.name}
                </button>
              ))}
          </div>
          <div className="service-panels">
              {SERVICES.map((s, idx) => (
                <div key={idx} className={`service-panel ${activeTab === idx ? 'active' : ''}`} role="tabpanel" style={{ display: activeTab === idx ? 'flex' : 'none' }}>
                    <div className="desc">
                        <h3>{s.name}</h3>
                        <p>{s.desc}</p>
                        <div className="timeline">
                            {s.timeline.map((step, stepIdx) => (
                              <div className="step" key={stepIdx}>
                                  <span className="num">{stepIdx + 1}</span>
                                  <span>{step}</span>
                                  {stepIdx < s.timeline.length - 1 ? <span className="line"></span> : null}
                              </div>
                            ))}
                        </div>
                        <a href="#contact" className="cta-talk">Lets Talk</a>
                    </div>
                    <div className="icon-large" dangerouslySetInnerHTML={{ __html: s.icon }}></div>
                </div>
              ))}
          </div>
      </div>
    </section>
  );
}
