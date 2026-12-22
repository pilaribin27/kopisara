import type { Metadata } from "next";
import Link from "next/link";
import { IconAlert, IconArrow } from "@/components/icons";
import { kejoraGallery, localCampSections } from "@/data/content";

export const metadata: Metadata = { title: "Camp dan panduan berkunjung" };

const kindLabel = { foto: "Foto", "live-report": "Live report", "after-movie": "After-movie" } as const;

function ContentBlock({ content }: { content: string }) {
  const lines = content.split("\n").map((line) => line.trim()).filter(Boolean);
  if (lines.length && lines.every((line) => line.startsWith("- ") || line.startsWith("* "))) {
    return <ul>{lines.map((line) => <li key={line}>{line.slice(2)}</li>)}</ul>;
  }
  return <p>{content.replace(/^#+\s*/, "")}</p>;
}

export default function CampPage() {
  return (
    <main>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Jelajah dengan bijak</p>
          <h1>Panduan berkemah</h1>
          <p className="lead">Informasi praktis untuk menyiapkan kunjungan ke Bukit Pasir Halang dan menjaga kawasan bersama.</p>
        </div>
      </header>

      <div className="page-body container">
        <div className="notice" role="note">
          <IconAlert size={20} />
          <div><strong>Konfirmasi kondisi sebelum berangkat.</strong>Informasi akses, fasilitas, dan cuaca dapat berubah. Hubungi pengelola setempat untuk memastikan kondisi terbaru.</div>
        </div>

        <div className="guide">
          <nav className="guide-nav" aria-label="Daftar isi panduan">
            <p>Isi panduan</p>
            <ol>{localCampSections.map((section) => <li key={section.slug}><a href={`#${section.slug}`}>{section.title}</a></li>)}</ol>
          </nav>
          <div>
            {localCampSections.map((section, i) => (
              <section className="guide-section" id={section.slug} key={section.slug}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
                <div className="body"><ContentBlock content={section.content} /></div>
              </section>
            ))}
          </div>
        </div>

        <section className="section" id="jejak" style={{ paddingBottom: 0 }}>
          <div className="section-head">
            <h2>Jejak kegiatan KEJORA</h2>
            <p>KKN Tematik 27 bersama DKR. Perkemahan dan penanaman pohon, 26–27 Desember 2026.</p>
          </div>
          <div className="log-grid">
            {kejoraGallery.map((item) => (
              <article key={item.kind}>
                <div className="placeholder"><b>Segera hadir</b><span className="muted" style={{ fontSize: 13 }}>{kindLabel[item.kind]}</span></div>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </article>
            ))}
          </div>
          <p className="aside-note"><strong>Sertifikat resmi kegiatan</strong> disiapkan bagi sekolah dan peserta yang terlibat.</p>
        </section>

        <div className="contact">
          <h2 style={{ fontSize: 28 }}>Kontak pengelola</h2>
          <p className="muted">Segera hadir. Informasi kontak akan ditambahkan setelah siap dipublikasikan.</p>
        </div>

        <div className="button-row" style={{ marginTop: 40 }}>
          <Link className="button" href="/peta">Lihat peta kawasan <IconArrow size={18} /></Link>
        </div>
      </div>
    </main>
  );
}
