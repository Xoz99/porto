export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">
        — <span>02</span> Experience
      </div>
      <h2 className="exp-title">
        Tempat saya<br />
        <em>belajar &amp; bangun</em>.
      </h2>
      <div className="exp-list reveal">
        <div className="exp-row">
          <div className="exp-when">2026 — Now</div>
          <div className="exp-where">
            <div className="exp-org">BRIN</div>
            <div className="exp-role">Team Lead · Cloud DevOps · End-to-End</div>
          </div>
          <div className="exp-desc">
            Memimpin tim membangun sistem end-to-end untuk Badan Riset dan Inovasi Nasional &mdash;
            pegang Cloud &amp; DevOps (infrastruktur, deployment pipeline, monitoring), sekaligus arah
            teknis, pembagian kerja, dan kualitas delivery tim.
          </div>
        </div>
        <div className="exp-row">
          <div className="exp-when">2025 — Now</div>
          <div className="exp-where">
            <div className="exp-org">Bappenas</div>
            <div className="exp-role">Full Stack · Cloud · UI/UX</div>
          </div>
          <div className="exp-desc">
            Membangun sistem monitoring untuk program <strong>Makan Bergizi Gratis (MBG)</strong>{" "}
            &mdash; salah satu program prioritas Presiden Prabowo. Pegang full-stack development,
            infrastruktur cloud, sampai desain UI/UX untuk dashboard pemantauan distribusi program di
            tingkat nasional.
          </div>
        </div>
        <div className="exp-row">
          <div className="exp-when">2025 · Magang</div>
          <div className="exp-where">
            <div className="exp-org">Telkomsel</div>
            <div className="exp-role">Full Stack Dev · Data Analytics · UI/UX</div>
          </div>
          <div className="exp-desc">
            Tiga peran sekaligus &mdash; bangun fitur full-stack, olah &amp; visualisasikan data untuk
            pengambilan keputusan, sekaligus mendesain interface yang clean dan accessible.
          </div>
        </div>
      </div>
    </section>
  );
}
