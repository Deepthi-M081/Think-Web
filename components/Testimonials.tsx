export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding" aria-label="Testimonials">
      <div className="container">
        <span className="section-label">Kind Words</span>
        <h2 className="section-title">What Clients <span style={{ color: 'var(--accent-violet)' }}>Say</span>.</h2>

        <div className="testimonial-placeholder">
          <span className="big-icon">📝</span>
          <h3>No Reviews Available Right Now</h3>
          <p>Get in touch if you would like to support our team and share your feedback.</p>
          <span className="pill">Available soon</span>
        </div>

        {/*
        <div className="testimonials-grid">
          <article className="team-card" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
            <p>"Great team to work with. Smooth process and excellent communication from start to finish."</p>
            <h3 style={{ marginTop: '16px', color: 'var(--text-primary)' }}>Alex R.</h3>
            <p>Product Manager</p>
          </article>

          <article className="team-card" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
            <p>"They turned our idea into a polished product faster than we expected."</p>
            <h3 style={{ marginTop: '16px', color: 'var(--text-primary)' }}>Priya M.</h3>
            <p>Startup Founder</p>
          </article>

          <article className="team-card" style={{ alignItems: 'flex-start', textAlign: 'left', minHeight: 'auto', padding: '30px' }}>
            <p>"High-quality code, thoughtful UI decisions, and solid performance improvements."</p>
            <h3 style={{ marginTop: '16px', color: 'var(--text-primary)' }}>Daniel T.</h3>
            <p>Engineering Lead</p>
          </article>
        </div>
        */}
      </div>
    </section>
  );
}
