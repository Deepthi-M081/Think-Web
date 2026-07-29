'use client';
import { useState } from 'react';
import Script from 'next/script';

export default function Contact() {
  const [status, setStatus] = useState(''); // idle, loading, sent
  const [loadCalendly, setLoadCalendly] = useState(false);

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
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('sent');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus('idle'), 5000);
      }
      else setStatus('idle');
    } catch {
      setStatus('idle');
    }
  };

  return (
    <>
      {loadCalendly && (
        <>
          <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
          <Script 
             src="https://assets.calendly.com/assets/external/widget.js" 
             strategy="afterInteractive" 
             onLoad={() => {
               // @ts-expect-error Calendly is appended dynamically
               if (window.Calendly) window.Calendly.initPopupWidget({url: 'https://calendly.com/thinkweb-service-com'});
             }}
          />
        </>
      )}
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
    </>
  );
}
