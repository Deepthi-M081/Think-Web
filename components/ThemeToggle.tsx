'use client';
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  // Initialize from document attribute or localStorage
  useEffect(() => {
    const saved = localStorage.getItem('deepthinkweb-theme');
    if (saved) {
      setIsDark(saved === 'dark');
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      const docTheme = document.documentElement.getAttribute('data-theme');
      setIsDark(docTheme !== 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    localStorage.setItem('deepthinkweb-theme', newTheme ? 'dark' : 'light');
  };

  return (
    <button 
      onClick={toggleTheme} 
      className="theme-toggle-modern"
      aria-label="Toggle theme"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '30px',
        width: '56px',
        height: '30px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '0 4px',
        cursor: 'pointer',
        justifyContent: isDark ? 'flex-end' : 'flex-start',
        marginLeft: '1rem',
        transition: 'background 0.3s ease, border-color 0.3s ease'
      }}
    >
      <div style={{ position: 'absolute', left: '6px', top: '50%', transform: 'translateY(-50%)', opacity: isDark ? 0.4 : 1, transition: '0.3s' }}>
        <Sun size={14} color="var(--text-primary)" />
      </div>
      <div style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', opacity: isDark ? 1 : 0.4, transition: '0.3s' }}>
        <Moon size={14} color="var(--text-primary)" />
      </div>
      <motion.div 
        layout
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-violet)',
          zIndex: 2,
          boxShadow: '0 0 10px rgba(139, 92, 255, 0.5)'
        }}
      />
    </button>
  );
}
