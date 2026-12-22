import type { Metadata } from "next";
import Link from "next/link";
import { kejoraGallery, localCampSections } from "@/data/content";

export const metadata: Metadata = { title: "Camp dan panduan berkunjung" };

function ContentBlock({ content }: { content: string }) {
  const lines = content.split("\n").map((line) => line.trim()).filter(Boolean);
  if (lines.length && lines.every((line) => line.startsWith("- ") || line.startsWith("* "))) {
    return <ul>{lines.map((line) => <li key={line}>{line.slice(2)}</li>)}</ul>;
  }
  return <p>{content.replace(/^#+\s*/, "")}</p>;
}

export default function CampPage() {
  const sections = localCampSections;
  const gallery = kejoraGallery;
  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">Jelajah dengan bijak</span><h1>Ruang untuk berkemah.</h1><p className="lead">Informasi praktis untuk menyiapkan kunjungan ke Bukit Pasir Halang dan menjaga kawasan bersama.</p></div></section>
      <section className="content-section container">
        <div className="safety-banner"><span aria-hidden="true">⌖</span><div><strong>Konfirmasi kondisi sebelum berangkat.</strong><p>Informasi akses, fasilitas, dan cuaca dapat berubah. Hubungi pengelola setempat untuk memastikan kondisi terbaru.</p></div></div>
        <div className="section-list">{sections.map((section) => <article className="card" key={section.slug}><span className="eyebrow">Panduan kawasan</span><h2 style={{ marginTop: 10, fontSize: 25 }}>{section.title}</h2><ContentBlock content={section.content} /></article>)}</div>
        <section className="section compact">
          <div className="section-heading"><div><span className="eyebrow">KEJORA · KKN Tematik 27 × DKR</span><h2>Jejak kegiatan</h2></div><p>Perkemahan dan penanaman pohon · 26–27 Desember 2026.</p></div>
          <div className="card-grid">{gallery.map((item) => <article className="card gallery-card" key={item.kind}>
            <div className={`gallery-placeholder gallery-${item.kind}`}><span aria-hidden="true">{item.kind === "after-movie" ? "▶" : item.kind === "live-report" ? "◉" : "▧"}</span><b>Segera hadir</b></div>
            <h3 style={{ marginTop: 15 }}>{item.title}</h3><p>{item.caption}</p>
          </article>)}</div>
          <div className="certificate-note"><span aria-hidden="true">✦</span><p><strong>Sertifikat resmi kegiatan</strong> disiapkan bagi sekolah dan peserta yang terlibat.</p></div>
        </section>
        <article className="card contact-card" style={{ marginBottom: 28 }}><span className="eyebrow">Kontak pengelola</span><h2 style={{ marginTop: 10, fontSize: 27 }}>Segera hadir.</h2><p className="muted" style={{ marginBottom: 0 }}>Informasi kontak pengelola akan ditambahkan setelah siap dipublikasikan.</p></article>
        <div className="feature-band"><div><span className="eyebrow">Bawa pulang kenangan, bukan sampah</span><h2>Jaga jejakmu tetap ringan.</h2><p>Hormati satwa dan tanaman, gunakan jalur yang ditandai, dan ikuti arahan pengelola.</p></div><Link className="button" href="/peta">Lihat peta kawasan →</Link></div>
      </section>
    </main>
  );
}
