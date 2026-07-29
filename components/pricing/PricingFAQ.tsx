'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from '@/app/pricing/page.module.css';

const faqs = [
    {
        question: "Why do you charge a monthly fee instead of a single big price?",
        answer: "Traditional web makers build a site, take your cash, and vanish. When your prices change or your system lags, you are left stranded. Our monthly support covers your high‑speed cloud hosting, active security maintenance, and custom text updates. Think of us as your external technical team — for less than the cost of a daily short‑eat break."
    },
    {
        question: "What happens if I want to cancel my monthly subscription?",
        answer: "Our starter tiers carry a **minimum 6‑month commitment** to balance our initial design and development investment. If you wish to close your account before that, a simple **LKR 10,000** configurations fee applies. After **12 consecutive months** of active subscription, full ownership of the web domain transfers to you cleanly."
    },
    {
        question: "Can I use a free subdomain indefinitely?",
        answer: "Yes. If you choose our Starter Plan, you can stay on your custom **yourbrand.netlify.app** subdomain forever. However, if you eventually want to register a merchant account to accept credit cards via local gateways, providers like **PayHere** require an official top‑level **.lk** or **.com** domain name — which we handle for you."
    },
    {
        question: "What's included in \"managed content updates\"?",
        answer: "Any text change, price tweak, menu item addition, banner swap, or product image update. Just send a message to our dedicated WhatsApp support channel, and we handle it — no dashboard login required. Starter plans include **2 updates/mo**, Business includes **5**, and Pro includes **unlimited**."
    },
    {
        question: "Do you build in Sinhala or Tamil?",
        answer: "Yes! Our **Business Growth** and **Pro E‑Commerce** plans include a bilingual toggle layout — **English + Sinhala** or **English + Tamil** — so you can address all local customer demographics natively."
    },
    {
        question: "What kind of businesses do you work with?",
        answer: "We partner with a wide range of Sri Lankan SMEs — from home bakers and cloud kitchens to retail shops, pharmacies, cafes, garment brands, wholesale distributors, and service providers. If you're ready to build a strong digital presence, we're ready to help."
    }
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  const formatAnswer = (text: string) => {
    // Replace **bold** with <strong>bold</strong>
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <section id="faq" className="section-padding" aria-label="Frequently asked questions" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
            <span className="section-label">💬 FAQ</span>
            <h2 className="section-title">Questions? We&apos;ve got <span style={{ color: 'var(--accent-violet)' }}>answers</span>.</h2>
            <p className="section-sub">Overcoming Your Hesitancy — transparent, straightforward, no fluff.</p>

            <div className={styles.faqList}>
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div key={index} className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}>
                            <button 
                                className={styles.question} 
                                aria-expanded={isOpen} 
                                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                            >
                                {faq.question}
                                <ChevronDown className={styles.icon} />
                            </button>
                            <div className={styles.answer}>
                                {formatAnswer(faq.answer)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    </section>
  );
}
