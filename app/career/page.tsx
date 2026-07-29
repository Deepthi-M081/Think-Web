import Footer from '@/components/Footer';
import Link from 'next/link';

export default function CareerPage() {
  return (
    <main>
      <section className="section-padding" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="container">
          <span className="section-label">Join The Forge</span>
          <h2 className="section-title">Build the Future with Us.</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '40px' }}>
             We are a collective of developers, designers, and visionaries. Were always looking for talented folks to push the boundaries of the digital world.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/*
            <div className="team-card hiring" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
              <h3 style={{ color: 'var(--text-primary)' }}>Senior Frontend Engineer</h3>
              <p>Remote · Full-time</p>
              <Link href="/#contact" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>Apply Now</Link>
            </div>

            <div className="team-card hiring" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
              <h3 style={{ color: 'var(--text-primary)' }}>UI/UX Designer</h3>
              <p>Remote · Freelance</p>
              <Link href="/#contact" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>Apply Now</Link>
            </div>
            */}

            <div className="team-card hiring" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
              <h3 style={{ color: 'var(--text-primary)' }}>No Open Positions Available</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Get in touch if you would like to support our team.
              </p>
              <Link href="/#contact" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>Get In Touch</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
