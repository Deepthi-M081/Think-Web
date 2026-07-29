'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      const scrollProgress = document.getElementById('scroll-progress');
      if (scrollProgress) {
        scrollProgress.style.width = progress + '%';
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    // Theme setup
    const savedTheme = localStorage.getItem('deepthinkweb-theme');
    if (savedTheme === 'light') {
       setIsDark(false);
       document.documentElement.setAttribute('data-theme', 'light');
    }
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    localStorage.setItem('deepthinkweb-theme', newTheme ? 'dark' : 'light');
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <div id="scroll-progress" role="progressbar" aria-label="Scroll progress"></div>
      <header className={`header ${isScrolled ? 'is-scrolled' : ''}`} role="banner">
          <div className="inner">
              <Link href="/" className="logo" aria-label="DeepThinkWeb home">
                  <Image src="/images/Logo.jpeg" alt="DeepThinkWeb Logo" width={32} height={32} style={{ borderRadius: '6px', objectFit: 'cover' }} />
                  <span className="brand">Deep<span className="highlight">ThinkWeb</span></span>
              </Link>
              <nav className="nav-links" aria-label="Main navigation">
                  <Link href="/">Home</Link>
                  <Link href="/projects">Work</Link>
                  <Link href="/services">Services</Link>
                  <Link href="/pricing">Pricing</Link>
                  <Link href="/team">Team</Link>
                  <Link href="/#contact" className="cta-btn">Get in Touch</Link>
              </nav>
              <ThemeToggle />
              <button className={`hamburger ${isMenuOpen ? 'active' : ''}`} aria-label="Toggle menu" aria-expanded={isMenuOpen} onClick={toggleMenu}>
                  <span></span><span></span><span></span>
              </button>
          </div>
      </header>
 
      <div className={`mobile-overlay ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      <nav className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} role="navigation" aria-label="Mobile navigation">
          <ul>
              <li><Link href="/" onClick={toggleMenu}>Home</Link></li>
              <li><Link href="/projects" onClick={toggleMenu}>Work</Link></li>
              <li><Link href="/services" onClick={toggleMenu}>Services</Link></li>
              <li><Link href="/pricing" onClick={toggleMenu}>Pricing</Link></li>
              <li><Link href="/team" onClick={toggleMenu}>Team</Link></li>
              <li><Link href="/#contact" className="cta-btn" onClick={toggleMenu}>Get in Touch</Link></li>
          </ul>
      </nav>
    </>
  );
}
