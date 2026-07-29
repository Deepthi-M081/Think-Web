'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Basic terminal animation logic translated from original script
    // Adding class .fade-out after a short delay
    const timer = setTimeout(() => {
       setIsVisible(false);
    }, 2500); // adjust timing as needed

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div id="preloader" role="status" aria-label="Loading" className={isVisible ? '' : 'fade-out'}>
        <div className="crt-overlay"></div>
        <div className="crt-scanline"></div>
        <div className="terminal" aria-live="polite">
            <div className="line"><span className="prompt">{'>'}</span><span className="cmd">initializing Deep ThinkWeb...</span><span className="cursor-blink"></span></div>
            <div className="line"><span className="prompt">{'>'}</span><span className="cmd">loading portfolio...</span></div>
            <div className="line"><span className="prompt">{'>'}</span><span className="cmd">compiling assets...</span></div>
            <div className="line"><span className="prompt">{'>'}</span><span className="cmd">ready.</span><span className="cursor-blink"></span></div>
        </div>
    </div>
  );
}
