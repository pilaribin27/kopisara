import Image from "next/image";
import Link from "next/link";

const programs = [
  { index: "01", title: "pilaribin27", copy: "Area camping ground dan titik jelajah pada jalur Pasir Halang.", href: "/peta", link: "Lihat peta" },
  { index: "02", title: "SEHATARA", copy: "Belajar tentang hipertensi dan mengenal 12 tanaman herbal setempat.", href: "/herbal", link: "Jelajahi herbal" },
  { index: "03", title: "KEJORA", copy: "Cerita perkemahan dan penanaman pohon KKN Tematik 27 UNSIL 2026.", href: "/kemah", link: "Kenal kegiatan" },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Jelajah alam · Belajar · Bertumbuh</span>
            <h1>Temukan cerita <span>Pasir Halang.</span></h1>
            <p className="lead">KOPISARA menghubungkan peta kawasan, informasi wisata, edukasi kesehatan, dan ruang alam di Desa Cigalontang.</p>
            <div className="button-row">
              <Link className="button" href="/peta">Buka peta kawasan <span aria-hidden="true">↗</span></Link>
              <Link className="button secondary" href="/herbal">Kenali SEHATARA</Link>
            </div>
            <div className="stat-row" aria-label="Informasi kawasan">
              <div className="stat"><strong>12</strong><span>tanaman herbal</span></div>
              <div className="stat"><strong>1</strong><span>jalur pada peta</span></div>
              <div className="stat"><strong>2026</strong><span>KEJORA · UNSIL</span></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Ilustrasi simbolik kawasan alam">
            <div className="hero-orbit" />
            <div className="hero-emblem"><div><strong>KOPISARA</strong><span>RUANG ALAM CIGALONTANG</span></div></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><span className="eyebrow">Satu kawasan, banyak cerita</span><h2>Kenali programnya</h2></div>
          <p>Mulai dari titik yang ingin kamu kunjungi, atau baca informasi kawasan sebelum berangkat.</p>
        </div>
        <div className="card-grid">
          {programs.map((program) => (
            <article className="card feature-card" key={program.index}>
              <span className="card-index">{program.index}</span>
              <h3>{program.title}</h3>
              <p>{program.copy}</p>
              <Link className="text-link" href={program.href}>{program.link} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="container split-section">
          <div className="image-panel">
            <Image src="/branding/desa-cigalontang.webp" alt="Lambang Desa Cigalontang" width={210} height={210} />
            <div className="image-caption">Hutan Lindung Bukit Pasir Halang · Desa Cigalontang</div>
          </div>
          <div>
            <span className="eyebrow">Kenali sebelum menjelajah</span>
            <h2>Alam yang dijaga bersama.</h2>
            <p className="lead">Rencanakan perjalanan dengan informasi jalur yang tersedia, ikuti arahan pengelola, dan bawa kembali sampahmu.</p>
            <div className="button-row"><Link className="button" href="/kemah">Panduan berkunjung</Link><Link className="button secondary" href="/tentang">Tentang kawasan</Link></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="feature-band">
          <div><span className="eyebrow">Rencanakan perjalanan</span><h2>Mulai dari peta.</h2><p>Temukan titik kawasan yang sudah tercatat dan buka arahan perjalanan melalui Google Maps.</p></div>
          <Link className="button" href="/peta">Jelajahi peta <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
