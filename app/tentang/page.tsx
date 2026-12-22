import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrow, IconExternal } from "@/components/icons";

export const metadata: Metadata = { title: "Tentang KOPISARA" };

const mainCollaborators = [
  { name: "Universitas Siliwangi", logo: "/branding/unsil.webp" },
  { name: "KKN Tematik 27 Desa Cigalontang", logo: "/branding/kkn-cigalontang.webp" },
  { name: "Pemerintah Desa Cigalontang", logo: "/branding/desa-cigalontang.webp" },
  { name: "DKR · Dewan Kerja Ranting", logo: "/branding/logo-dkr.webp" },
];
const supportingPartners = [
  { name: "Perum Perhutani", logo: "/branding/perhutani.webp" },
  { name: "KTH Giri Makmur", logo: "/branding/logo-kth.webp" },
];

function PartnerGroup({ title, partners }: { title: string; partners: { name: string; logo: string }[] }) {
  return (
    <section className="partner-group">
      <h3>{title}</h3>
      <div className="partner-grid">
        {partners.map((partner) => (
          <article className="partner-card" key={partner.name}>
            {partner.logo ? <Image className="partner-logo" src={partner.logo} alt={`Logo ${partner.name}`} width={90} height={90} /> : <div className="partner-logo-placeholder" aria-label={`Logo ${partner.name} belum tersedia`}>Logo<br />belum tersedia</div>}
            <strong>{partner.name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Tentang kawasan dan program</p>
          <h1>Ruang alam Cigalontang</h1>
          <p className="lead">KOPISARA, singkatan dari Kopi, Pemetaan, Informasi Wisata, dan Ruang Alam, menyatukan informasi wisata Bukit Pasir Halang, edukasi SEHATARA, dan kegiatan komunitas.</p>
        </div>
      </header>

      <div className="page-body container">
        <div className="about-intro">
          <div>
            <h2>Kenali, jelajahi, dan jaga bersama</h2>
            <p className="lead">Hutan Lindung Bukit Pasir Halang berada di Desa Cigalontang, Kabupaten Tasikmalaya. Situs ini dibuat sebagai panduan untuk mengenal titik kawasan, menyiapkan kunjungan, dan membaca materi edukasi.</p>
            <div className="button-row">
              <Link className="button" href="/peta">Buka peta <IconArrow size={18} /></Link>
              <Link className="text-link" href="/kemah">Panduan camp</Link>
            </div>
          </div>
          <div>
            <p className="kicker">Program KKN Tematik 27</p>
            <dl className="program-list">
              <div><dt>pilaribin27</dt><dd>Area camping ground utama pada jalur Pasir Halang.</dd><Link className="text-link" href="/peta">Lihat di peta</Link></div>
              <div><dt>SEHATARA</dt><dd>Edukasi hipertensi dan katalog 12 tanaman herbal kawasan.</dd><Link className="text-link" href="/herbal">Buka katalog</Link></div>
              <div><dt>KEJORA</dt><dd>Perkemahan dan penanaman pohon, 26–27 Desember 2026.</dd><Link className="text-link" href="/kemah#kejora">Lihat kegiatan</Link></div>
            </dl>
          </div>
        </div>

        <section className="credits">
          <h2>Berjalan bersama</h2>
          <PartnerGroup title="Diselenggarakan bersama · Kolaborator utama" partners={mainCollaborators} />
          <PartnerGroup title="Didukung oleh · Mitra" partners={supportingPartners} />
        </section>

        <div className="doc-rows">
          <div className="doc-row">
            <h2>Mini book SEHATARA</h2>
            <p>Salah satu keluaran program kerja KKN tentang edukasi hipertensi dan tanaman herbal.</p>
            <Link className="button secondary" href="/docs/sehatara-mini-book.pdf" target="_blank">Buka PDF <IconExternal size={16} /></Link>
          </div>
          <div className="doc-row">
            <h2>Jejak KEJORA</h2>
            <p>Foto, live report, dan after-movie kolaborasi PDD KKN 27 dan DKR akan dicatat setelah kegiatan, bersama sertifikat resmi bagi sekolah dan peserta.</p>
            <Link className="button secondary" href="/kemah#kejora">Lihat halaman <IconArrow size={16} /></Link>
          </div>
        </div>
      </div>
    </main>
  );
}
