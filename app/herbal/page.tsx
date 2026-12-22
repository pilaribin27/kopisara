import type { Metadata } from "next";
import Link from "next/link";
import HerbalCatalog from "@/components/herbal-catalog";
import { IconAlert, IconExternal } from "@/components/icons";
import { localPlants } from "@/data/content";

export const metadata: Metadata = { title: "Herbal SEHATARA" };

export default function HerbalPage() {
  return (
    <main>
      <header className="page-head">
        <div className="container">
          <p className="kicker">SEHATARA · Program kerja KKN</p>
          <h1>Tanaman di Pasir Halang</h1>
          <p className="lead" style={{ marginBottom: 24 }}>SEHATARA adalah salah satu program kerja KKN Tematik 27 UNSIL tentang edukasi hipertensi dan tanaman herbal Bukit Pasir Halang. Mini book ini merupakan salah satu keluarannya.</p>
          <Link className="text-link" href="/docs/sehatara-mini-book.pdf" target="_blank">Buka mini book PDF <IconExternal size={16} /></Link>
        </div>
      </header>
      <div className="page-body container">
        <div className="notice" role="note">
          <IconAlert size={20} />
          <div><strong>Informasi edukasi, bukan diagnosis atau resep.</strong>Tanaman herbal tidak menggantikan pemeriksaan atau obat dari tenaga kesehatan. Baca catatan keamanan pada setiap profil.</div>
        </div>
        <HerbalCatalog plants={localPlants} />
      </div>
    </main>
  );
}
