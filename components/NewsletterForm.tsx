'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setStatus('success');
        setMessage(data.message || 'Subscribed successfully!');
        setEmail('');
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setMessage(data.error || 'Subscription failed.');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column' }}>
      <input 
        type="email" 
        name="email"
        autoComplete="email"
        placeholder="Enter your email" 
        aria-label="Email for newsletter" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={status === 'loading'}
        style={{ marginBottom: '8px' }}
      />
      <button 
        type="submit" 
        className="btn" 
        disabled={status === 'loading' || status === 'success'}
      >
        {status === 'loading' ? 'Wait...' : status === 'success' ? 'Joined!' : 'Subscribe'}
      </button>
      
      {status === 'success' && (
        <p style={{ color: '#4ade80', fontSize: '0.85rem', marginTop: '8px' }}>{message}</p>
      )}
      {status === 'error' && (
        <p style={{ color: '#f87171', fontSize: '0.85rem', marginTop: '8px' }}>{message}</p>
      )}
    </form>
  );
}
