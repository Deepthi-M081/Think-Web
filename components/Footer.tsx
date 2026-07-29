import Link from 'next/link';
import Image from 'next/image';
import { FiGithub, FiDribbble, FiLinkedin, FiFacebook, FiInstagram } from 'react-icons/fi';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer id="footer" role="contentinfo">
      <div className="container">
          <div className="grid">
              <div className="brand">
                  <div className="logo">
                      <Image src="/images/Logo.jpeg" alt="DeepThinkWeb Logo" width={32} height={32} style={{ borderRadius: '6px', objectFit: 'cover' }} />
                      Deep<span className="highlight"> ThinkWeb</span>
                  </div>
                  <p>We build websites and web applications. We care about your digital presence — affordable, full-support, and quality-driven.</p>
                  <div className="social" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <a href="https://github.com/think-web-services" aria-label="GitHub" className="social-link"><FiGithub size={20} /></a>
                      <a href="https://dribbble.com/think-web/services" aria-label="Dribbble" className="social-link"><FiDribbble size={20} /></a>
                      <a href="https://www.linkedin.com/company/think-web-services" aria-label="LinkedIn" className="social-link"><FiLinkedin size={20} /></a>
                      <a href="https://web.facebook.com/profile.php?id=61591840040951" aria-label="Facebook" className="social-link"><FiFacebook size={20} /></a>
                      <a href="https://www.instagram.com/think_web_services" aria-label="Instagram" className="social-link"><FiInstagram size={20} /></a>
                  </div>
              </div>
              <div className="col">
                  <h3>Quick Links</h3>
                  <ul>
                      <li><Link href="/projects">Work</Link></li>
                      <li><Link href="/services">Services</Link></li>
                      <li><Link href="/pricing">Pricing</Link></li>
                      <li><Link href="/team">Team</Link></li>
                      <li><Link href="/#contact">Contact</Link></li>
                  </ul>
              </div>
              <div className="col">
                  <h3>Services</h3>
                  <ul>
                      <li><Link href="/services">Web Development</Link></li>
                      <li><Link href="/services">UI/UX Design</Link></li>
                      <li><Link href="/services">Performance Opt.</Link></li>
                      <li><Link href="/services">MVP Building</Link></li>
                  </ul>
              </div>
              <div className="col newsletter">
                  <h3>Stay in the loop</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '12px' }}>Get the latest from the forge.</p>
                  <NewsletterForm />
              </div>
          </div>
          <div className="bottom">
              <span>© <span className="year">{new Date().getFullYear()}</span> DeepThinkWeb. All rights reserved.</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>⚡ Built with 🤍 &amp; 🦋</span>
          </div>
      </div>
    </footer>
  );
}
