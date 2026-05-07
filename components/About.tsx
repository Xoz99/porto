export default function About() {
  return (
    <section id="about">
      <div className="about-left">
        <div className="section-label">
          — <span>01</span> Tentang
        </div>
        <h2 className="about-title">
          Halo, saya<br />
          <em>Andrian</em>
          <br />
          Adi Wahyono.
        </h2>
      </div>
      <div className="about-right reveal">
        <p>
          <strong>Founder Nusa Mesh</strong> sekaligus Full Stack Developer asal Karawang dengan hampir 2
          tahun pengalaman menggarap proyek negara &mdash; saat ini memimpin tim &amp; pegang Cloud DevOps
          di <strong>BRIN</strong>, sekaligus menangani full-stack, cloud, dan UI/UX di{" "}
          <strong>Bappenas</strong>. Sebelumnya magang di <strong>Telkomsel</strong> sebagai Full Stack
          Developer, Data Analyst, dan UI/UX Designer.
        </p>
        <p>
          Bangun AI systems, web apps &amp; tools end-to-end &mdash; dari frontend sampai backend, dari
          model sampai deployment. Spesialisasi di backend, tapi nyaman bolak-balik ke frontend, cloud,
          data, dan desain interface ketika dibutuhkan. Selalu percaya: kode yang baik bukan cuma yang
          jalan, tapi yang gampang dibaca, di-maintain, dan di-scale.
        </p>
        <p>
          Di luar pekerjaan, sudah lebih dari 20 proyek pribadi yang dibangun &mdash; eksperimen, side
          project, sampai produk yang dipakai komunitas. Sebagian terdokumentasi di GitHub, sisanya jadi
          bahan belajar yang membentuk cara saya berpikir tentang sistem.
        </p>
        <div className="stats-row">
          <div className="stat">
            <div className="stat-number">~2</div>
            <div className="stat-label">Tahun exp</div>
          </div>
          <div className="stat">
            <div className="stat-number">20+</div>
            <div className="stat-label">Total proyek</div>
          </div>
        </div>
      </div>
    </section>
  );
}
