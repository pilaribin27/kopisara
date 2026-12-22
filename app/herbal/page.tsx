import type { Metadata } from "next";
import Link from "next/link";
import HerbalCatalog from "@/components/herbal-catalog";
import { localPlants } from "@/data/content";

export const metadata: Metadata = { title: "Herbal SEHATARA" };

export default function HerbalPage() {
  const plants = localPlants;
  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">SEHATARA · Program kerja KKN</span><h1>Tanaman di Pasir Halang.</h1><p className="lead">SEHATARA adalah salah satu program kerja KKN Tematik 27 UNSIL tentang edukasi hipertensi dan tanaman herbal Bukit Pasir Halang. Mini book ini merupakan salah satu keluarannya.</p><div className="button-row" style={{ marginTop: 20 }}><Link className="button secondary small" href="/docs/sehatara-mini-book.pdf" target="_blank">Buka mini book PDF ↗</Link></div></div></section>
      <section className="content-section container">
        <div className="safety-banner"><span aria-hidden="true">!</span><div><strong>Informasi edukasi, bukan diagnosis atau resep.</strong><p>Tanaman herbal tidak menggantikan pemeriksaan atau obat dari tenaga kesehatan. Baca catatan keamanan pada setiap profil.</p></div></div>
        <HerbalCatalog plants={plants} />
      </section>
    </main>
  );
}
