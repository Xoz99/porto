export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">
        — <span>05</span> Projects
      </div>
      <h2 className="projects-title">Karya pilihan</h2>

      <div className="projects-grid reveal">
        {/* PROJECT 1: AI ASSISTANT */}
        <div className="project-card">
          <div className="card-preview">
            <div className="preview-inner">
              <div className="p1-bg">
                <div className="p1-grid"></div>
                <div className="p1-glow"></div>
                <div className="p1-window">
                  <div className="p1-topbar">
                    <div className="p1-dot" style={{ background: "#ff5f57" }}></div>
                    <div className="p1-dot" style={{ background: "#febc2e" }}></div>
                    <div className="p1-dot" style={{ background: "#28c840" }}></div>
                    <span className="p1-title">AI_ASSISTANT.exe</span>
                  </div>
                  <div className="p1-msg">
                    <div className="p1-bubble user">Buatin gue itinerary Bali 3 hari</div>
                    <div className="p1-clearfix"></div>
                  </div>
                  <div className="p1-msg">
                    <div className="p1-bubble ai">
                      Hari 1: Ubud → Tegalalang...
                      <br />
                      Hari 2: Seminyak &amp; Tanah Lot
                    </div>
                    <div className="p1-clearfix"></div>
                  </div>
                  <div className="p1-typing">
                    <div className="p1-dot-anim"></div>
                    <div className="p1-dot-anim"></div>
                    <div className="p1-dot-anim"></div>
                  </div>
                  <div className="p1-clearfix"></div>
                </div>
              </div>
            </div>
            <div className="card-overlay">
              <a href="#" className="overlay-link">
                Lihat Project →
              </a>
            </div>
          </div>
          <div className="card-body">
            <div className="card-tag-row">
              <span className="card-tag">OpenAI API</span>
              <span className="card-tag">React</span>
              <span className="card-tag">Node.js</span>
              <span className="card-tag">Generative AI</span>
            </div>
            <div className="card-num">01.</div>
            <div className="card-title">AI Personal Assistant</div>
            <div className="card-desc">
              AI chatbot berbasis GPT API dengan custom generative AI engine buatan sendiri. Mendukung
              konteks percakapan panjang, custom persona, dan integrasi dengan berbagai layanan.
            </div>
            <div className="card-footer">
              <span className="card-badge new">Live</span>
              <span className="card-arrow">→</span>
            </div>
          </div>
        </div>

        {/* PROJECT 2: NUSA MESH */}
        <div className="project-card">
          <div className="card-preview">
            <div className="preview-inner">
              <div className="p2-bg">
                <div className="p2-no-wifi">NO INTERNET</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="p2-watermark" src="/NUSAMESH.PNG" alt="Nusa Mesh logo" />
                <div className="p2-phone">
                  <div className="p2-notch"></div>
                  <div className="p2-screen">
                    <div className="p2-appbar">
                      <div className="p2-avatar">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/NUSAMESH.PNG" alt="Nusa Mesh logo" />
                      </div>
                      <span className="p2-appname">Nusa Mesh</span>
                      <span className="p2-offline-badge">BLE ✓</span>
                    </div>
                    <div className="p2-chat">
                      <div className="p2-cb them">Sinyal disini ilang bro</div>
                      <div className="p2-cb me">Santai, BLE mesh nyambung</div>
                      <div className="p2-cb them">Jangkauan brp?</div>
                      <div className="p2-cb me">500m, multi-hop antar HP 🔥</div>
                    </div>
                    <div className="p2-input-bar">
                      <div className="p2-input-pill"></div>
                      <div className="p2-send-btn">
                        <div className="p2-send-arrow"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-overlay">
              <a
                href="https://github.com/Xoz99"
                target="_blank"
                rel="noopener noreferrer"
                className="overlay-link"
              >
                Lihat di GitHub →
              </a>
            </div>
          </div>
          <div className="card-body">
            <div className="card-tag-row">
              <span className="card-tag">Kotlin</span>
              <span className="card-tag">Bluetooth LE</span>
              <span className="card-tag">Mesh Network</span>
              <span className="card-tag">Multi-hop</span>
              <span className="card-tag">Android</span>
              <span className="card-tag">PWA</span>
            </div>
            <div className="card-num">02.</div>
            <div className="card-title">Nusa Mesh — Chat Tanpa Internet</div>
            <div className="card-desc">
              Aplikasi chat offline berbasis Bluetooth Low Energy (BLE) dengan multi-hop network &mdash;
              jangkauan hingga 500 meter tanpa internet, tanpa pulsa, tanpa server. Setiap HP jadi node
              sekaligus repeater. Solusi komunikasi untuk daerah terpencil &amp; situasi darurat saat
              bencana.
            </div>
            <div className="card-footer">
              <span className="card-badge new">Featured in Media</span>
              <span className="card-arrow">→</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-strip">
        <span className="strip-text">+ lebih banyak project menyusul...</span>
        <a
          href="https://github.com/Xoz99"
          target="_blank"
          rel="noopener noreferrer"
          className="strip-cta"
        >
          Lihat semua di GitHub →
        </a>
      </div>
    </section>
  );
}
