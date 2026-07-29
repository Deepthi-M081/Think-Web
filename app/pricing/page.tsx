import PricingHero from '@/components/pricing/PricingHero';
import PricingFAQ from '@/components/pricing/PricingFAQ';
import PricingForms from '@/components/pricing/PricingForms';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import { Rocket, TrendingUp, Crown, MessageCircle, Map, RefreshCw, Zap, Lightbulb, Check } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Pricing',
  description: 'Transparent, risk-free pricing for Sri Lankan businesses. No hidden fees, no surprises — just blazing-fast digital tools.',
};

export default function PricingPage() {
  return (
    <main>
      <PricingHero />

      {/* PRICING PLANS */}
      <section id="pricing" className="section-padding" aria-label="Pricing plans" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
              <span className="section-label">💎 Choose Your Plan</span>
              <h2 className="section-title">Pricing that <span style={{ color: 'var(--accent-violet)' }}>works</span> for you.</h2>
              <p className="section-sub">No lock-in tricks. Just honest, predictable pricing with real support built in.</p>

              <div className={styles.pricingGrid}>
                  {/* Plan 1 */}
                  <div className={styles.pricingCard}>
                      <span className={styles.planIcon}><Rocket size={40} strokeWidth={1.5} /></span>
                      <div className={styles.planName}>Subdomain Starter</div>
                      <span className={styles.planTag}>Perfect for home bakers &amp; cloud kitchens</span>
                      <div className={styles.priceBlock}>
                          <div><span className={styles.deposit}>LKR 14,500</span> <span className={styles.depositLabel}>setup</span></div>
                          <div className={styles.monthly}>LKR 2,000 <small>/ month · 12‑mo min</small></div>
                      </div>
                      <div className={styles.divider}></div>
                      <ul className={styles.features}>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Fully custom‑coded mobile catalog <span className={styles.highlight}>(up to 15 products)</span></span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Blazing‑fast cloud staging link <span className={styles.highlight}>(yourbrand.netlify.app)</span></span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Direct‑to‑WhatsApp order forwarding</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span><span className={styles.highlight}>2 content updates</span> per month via text</span></li>
                      </ul>
                      <div className={styles.valueAdd}>
                          <strong>Included:</strong> Free global cloud hosting, SSL security, and dedicated WhatsApp support channel. Your store stays fast and secure.
                      </div>
                      <Link href="#contact" className={styles.ctaPlan}><MessageCircle size={18} /> Launch a Free Preview</Link>
                  </div>

                  {/* Plan 2: Business Growth (Most Popular) */}
                  <div className={`${styles.pricingCard} ${styles.popular}`}>
                      <span className={styles.popularBadge}>🔥 Most Popular</span>
                      <span className={styles.planIcon}><TrendingUp size={40} strokeWidth={1.5} /></span>
                      <div className={styles.planName}>Business Growth</div>
                      <span className={styles.planTag}>Ideal for retail shops, cafes &amp; service providers</span>
                      <div className={styles.priceBlock}>
                          <div><span className={styles.deposit}>LKR 27,000</span> <span className={styles.depositLabel}>setup</span></div>
                          <div className={styles.monthly}>LKR 3,500 <small>/ month</small></div>
                      </div>
                      <div className={styles.divider}></div>
                      <ul className={styles.features}>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Multi‑page frontend <span className={styles.highlight}>(up to 5 custom layouts)</span></span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span><span className={styles.highlight}>English + Sinhala/Tamil</span> bilingual toggle</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Google Maps &amp; Business Profile native integration</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Bank transfer receipt + LANKAQR display infrastructure</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span><span className={styles.highlight}>5 managed updates</span> / mo via Message</span></li>
                      </ul>
                      <div className={styles.valueAdd}>
                          <strong>Includes:</strong> Full bilingual support, local discovery tools, and a mobile‑optimized admin panel — everything you need to connect with your community.
                      </div>
                      <Link href="#contact" className={styles.ctaPlan}><MessageCircle size={18} /> Talk to Our Design Team</Link>
                  </div>

                  {/* Plan 3: Pro E-Commerce Engine */}
                  <div className={styles.pricingCard}>
                      <span className={styles.planIcon}><Crown size={40} strokeWidth={1.5} /></span>
                      <div className={styles.planName}>Pro E‑Commerce Engine</div>
                      <span className={styles.planTag}>Built for wholesale, garment brands &amp; distributors</span>
                      <div className={styles.priceBlock}>
                          <div><span className={styles.deposit}>LKR 47,500</span> <span className={styles.depositLabel}>setup</span></div>
                          <div className={styles.monthly}>LKR 5,500 <small>/ month</small></div>
                      </div>
                      <div className={styles.divider}></div>
                      <ul className={styles.features}>
                          <li><span className={styles.check}><Check size={18} /></span> <span><span className={styles.highlight}>Unlimited</span> product catalog with advanced image optimization</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Official <span className={styles.highlight}>.lk or .com</span> domain registration &amp; management</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>PayHere / WebXpay payment gateway integration</span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span>Headless CMS admin panel <span className={styles.highlight}>(mobile‑optimized)</span></span></li>
                          <li><span className={styles.check}><Check size={18} /></span> <span><span className={styles.highlight}>Unlimited</span> price, banner &amp; text maintenance updates</span></li>
                      </ul>
                      <div className={styles.valueAdd}>
                          <strong>Enterprise‑grade:</strong> Full payment gateway support, custom domain, and a robust admin dashboard — built to handle serious volume without compromising speed.
                      </div>
                      <Link href="#contact" className={styles.ctaPlan}><MessageCircle size={18} /> Request Consultation</Link>
                  </div>
              </div>
          </div>
      </section>

      {/* GROWTH BOOSTERS */}
      <section id="boosters" className="section-padding" aria-label="Growth boosters" style={{ background: 'var(--bg-primary)' }}>
          <div className="container">
              <span className="section-label">⚡ Growth Boosters</span>
              <h2 className="section-title">Standalone <span style={{ color: 'var(--accent-violet)' }}>speed</span> enhancements.</h2>
              <p className="section-sub">Already have an online presence? Upgrade with these focused services — each engineered for maximum impact.</p>

              <div className={styles.boostersGrid}>
                  <div className={styles.boosterCard}>
                      <span className={styles.emoji}><Map size={36} strokeWidth={1.5} /></span>
                      <h4>Google Maps &amp; Local SEO Package</h4>
                      <div className={styles.priceTag}>LKR 10,000 <small>one‑time</small></div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>Full Google Business Profile setup, keyword tuning for &quot;near me&quot; searches, and a custom LANKAQR review card to collect 5‑star ratings at your counter.</p>
                      <Link href="#contact" className={styles.ctaBooster}>Get This &rarr;</Link>
                  </div>
                  <div className={styles.boosterCard}>
                      <span className={styles.emoji}><RefreshCw size={36} strokeWidth={1.5} /></span>
                      <h4>Legacy Website Replatforming</h4>
                      <div className={styles.priceTag}>LKR 30,000 <small>one‑time</small></div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>We migrate your old WordPress, Wix, or static site — copying your assets and rebuilding it on a modern, instant‑loading Next.js architecture.</p>
                      <Link href="#contact" className={styles.ctaBooster}>Get This &rarr;</Link>
                  </div>
                  <div className={styles.boosterCard}>
                      <span className={styles.emoji}><Zap size={36} strokeWidth={1.5} /></span>
                      <h4>Google Lighthouse Speed Optimization</h4>
                      <div className={styles.priceTag}>LKR 15,000 <small>one‑time</small></div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>We optimize your assets, deploy WebP/AVIF compression, and refactor scripts to achieve a perfect 100/100 performance score on mobile devices.</p>
                      <Link href="#contact" className={styles.ctaBooster}>Get This &rarr;</Link>
                  </div>
                  <div className={styles.boosterCard}>
                      <span className={styles.emoji}><Lightbulb size={36} strokeWidth={1.5} /></span>
                      <h4>On‑Demand Tech Consultancy</h4>
                      <div className={styles.priceTag}>LKR 5,000 <small>/ hour</small></div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>Expert advisory blocks to map PickMe Flash/Pronto APIs, evaluate payment merchant accounts, audit system security, or plan your next digital move.</p>
                      <Link href="#contact" className={styles.ctaBooster}>Book Now &rarr;</Link>
                  </div>
              </div>
          </div>
      </section>

      <PricingFAQ />
      <PricingForms />
      <Footer />
    </main>
  );
}
