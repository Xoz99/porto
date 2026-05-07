export default function Education() {
  return (
    <section id="education">
      <div className="about-left">
        <div className="section-label">
          — <span>03</span> Education
        </div>
        <h2 className="edu-school">
          Telkom<br />
          <em>University</em>
        </h2>
        <div className="edu-program">Teknik Telekomunikasi · S1</div>
        <div className="edu-meta">
          <div className="edu-meta-item">
            <span>Lokasi</span>
            Bandung, ID
          </div>
          <div className="edu-meta-item">
            <span>Fokus</span>
            Networking · Wireless
          </div>
        </div>
      </div>
      <div className="edu-note reveal">
        <p>
          Background <strong>Teknik Telekomunikasi</strong> jadi fondasi yang ngebentuk cara saya
          berpikir tentang sistem &mdash; bukan cuma kode, tapi juga lapisan jaringan, sinyal, dan
          protokol di bawahnya. Itu yang bikin proyek seperti <strong>Nusa Mesh</strong> &mdash; chat
          tanpa internet berbasis BLE multi-hop &mdash; berasa natural buat saya.
        </p>
        <p style={{ marginTop: "1rem" }}>
          Kombinasi engineering telekomunikasi + software development jadi differensiator: paham
          bagaimana data bergerak dari atas (UI) sampai bawah (radio), dan bisa bangun produk yang
          benar-benar bekerja di kondisi terbatas.
        </p>
      </div>
    </section>
  );
}
