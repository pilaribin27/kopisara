import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Tentang KOPISARA" };

const mainCollaborators = [
  { name: "Universitas Siliwangi", logo: "/branding/unsil.webp" },
  { name: "KKN Tematik 27 Desa Cigalontang", logo: "/branding/kkn-cigalontang.webp" },
  { name: "Pemerintah Desa Cigalontang", logo: "/branding/desa-cigalontang.webp" },
  { name: "DKR · Dewan Kerja Ranting", logo: "/branding/logo-dkr.webp" },
];
const supportingPartners = [
  { name: "Perum Perhutani", logo: "" },
  { name: "KTH Giri Makmur", logo: "/branding/logo-kth.webp" },
];

function PartnerGroup({ title, partners }: { title: string; partners: { name: string; logo: string }[] }) {
  return <section className="partner-group"><h3>{title}</h3><div className="partner-grid">{partners.map((partner) => <article className="partner-card" key={partner.name}>
    {partner.logo ? <Image className="partner-logo" src={partner.logo} alt={`Logo ${partner.name}`} width={90} height={90} /> : <div className="partner-logo-placeholder" aria-label={`Logo ${partner.name} belum tersedia`}>Logo<br />belum tersedia</div>}
    <strong>{partner.name}</strong>
  </article>)}</div></section>;
}

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero"><div className="container"><span className="eyebrow">Tentang kawasan dan program</span><h1>Ruang alam Cigalontang.</h1><p className="lead">KOPISARA — Kopi, Pemetaan, Informasi Wisata, dan Ruang Alam — menyatukan informasi wisata Bukit Pasir Halang, edukasi SEHATARA, dan kegiatan komunitas.</p></div></section>
      <section className="content-section container">
        <div className="split-section">
          <div><span className="eyebrow">Hutan Lindung Bukit Pasir Halang</span><h2>Kenali, jelajahi, dan jaga bersama.</h2><p className="lead">Berada di Desa Cigalontang, Kabupaten Tasikmalaya. Situs ini menjadi panduan untuk mengenal titik kawasan, menyiapkan kunjungan, dan membaca materi edukasi.</p><div className="button-row"><Link className="button" href="/peta">Buka peta</Link><Link className="button secondary" href="/kemah">Panduan kemah</Link></div></div>
          <div className="card"><span className="eyebrow">Program KKN Tematik 27</span><h3 style={{ marginTop: 15 }}>pilaribin27</h3><p className="muted">Area camping ground utama pada jalur Pasir Halang.</p><h3>SEHATARA</h3><p className="muted">Edukasi hipertensi dan katalog 12 tanaman herbal kawasan.</p><h3>KEJORA</h3><p className="muted">Perkemahan dan penanaman pohon, 26–27 Desember 2026.</p></div>
        </div>

        <section className="section compact">
          <div className="section-heading"><div><span className="eyebrow">Kredit dan kolaborasi</span><h2>Berjalan bersama.</h2></div><p>Peran penyelenggara dan mitra ditampilkan pada kelompok terpisah.</p></div>
          <div className="credit-stack">
            <PartnerGroup title="Diselenggarakan bersama · Kolaborator utama" partners={mainCollaborators} />
            <PartnerGroup title="Didukung oleh · Mitra" partners={supportingPartners} />
          </div>
        </section>

        <section className="feature-band kejora-about"><div><span className="eyebrow">KEJORA · 26–27 Desember 2026</span><h2>Dokumentasi kegiatan menyusul.</h2><p>Foto, live report, after-movie kolaborasi PDD KKN 27 × DKR, dan sertifikat resmi akan dicatat pada jejak kegiatan. Nama sekolah peserta berada di bagian riwayat/galeri kegiatan, bukan pada baris sponsor.</p></div><Link className="button" href="/kemah">Lihat halaman KEJORA</Link></section>

        <section className="section compact"><div className="feature-band"><div><span className="eyebrow">Materi edukasi</span><h2>Mini book SEHATARA.</h2><p>Salah satu keluaran program kerja KKN tentang edukasi hipertensi dan tanaman herbal.</p></div><Link className="button" href="/docs/sehatara-mini-book.pdf" target="_blank">Buka PDF ↗</Link></div></section>
      </section>
    </main>
  );
}
