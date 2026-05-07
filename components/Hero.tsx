export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg-number">FS</div>

      <div className="hero-top">
        <div className="hero-meta">
          <span className="hero-meta-label">Status</span>
          <span className="hero-meta-value">
            <span className="status-dot"></span>
            Available for work
          </span>
        </div>
        <div className="hero-meta">
          <span className="hero-meta-label">Based in</span>
          <span className="hero-meta-value">Indonesia — UTC+7</span>
        </div>
        <div className="hero-meta">
          <span className="hero-meta-label">Currently</span>
          <span className="hero-meta-value">BAPPENAS X BRIN</span>
        </div>
        <div className="hero-meta hero-meta-right">
          <span className="hero-meta-label">Portfolio</span>
          <span className="hero-meta-value">2026 / Edition 01</span>
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">Founder Nusa Mesh · Full Stack Developer</div>
        <h1 className="hero-name">
          ANDRIAN<br />
          <em>ADI WAHYONO</em>
        </h1>
        <p className="hero-tagline">
          Build AI systems, web apps &amp; tools end-to-end &mdash; from frontend to backend, model to
          deployment.
        </p>
        <div className="hero-cta-row">
          <a href="#projects" className="btn-primary">
            Lihat Karya →
          </a>
          <a href="#contact" className="btn-ghost">
            Hubungi saya
          </a>
        </div>
      </div>

      <div className="scroll-cue">Scroll</div>
    </section>
  );
}
