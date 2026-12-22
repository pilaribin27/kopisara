import Image from "next/image";
import Link from "next/link";
import { IconArrow } from "@/components/icons";
import { localPlants, localSpots } from "@/data/content";

const sections = [
  { href: "/peta", title: "Peta kawasan", copy: "Jalur trekking, titik wisata, kebun kopi, dan hutan bambu. Tersedia mode peta statis untuk sinyal yang lemah." },
  { href: "/herbal", title: "Herbal SEHATARA", copy: "Profil tanaman herbal setempat, lengkap dengan catatan keamanan dan batas bukti ilmiahnya." },
  { href: "/kemah", title: "Panduan camp", copy: "Akses dan parkir, perlengkapan, tata letak tenda di pilaribin27, serta etika menjaga kawasan." },
  { href: "/tentang", title: "Tentang", copy: "Profil KOPISARA, KKN Tematik 27, serta pihak-pihak yang terlibat dalam program." },
];

const places = [
  { slug: "curug-cigadog", label: "Daya tarik", className: "wide" },
  { slug: "pasir-halang", label: "Pintu masuk jalur", className: "tall" },
  { slug: "ibin", label: "Titik kawasan", className: "" },
  { slug: "kebun-kopi", label: "Kebun kopi", className: "" },
];

const preparation = [
  "Pastikan kondisi jalur, cuaca, dan fasilitas kepada pengelola setempat sebelum berangkat.",
  "Bawa air minum, jas hujan, lampu, kotak P3K, dan kantong sampah.",
  "Tetap di jalur yang ditandai. Jangan merusak tanaman atau mengganggu satwa.",
  "Bawa pulang semua sampahmu.",
];

export default function Home() {
  const spotBySlug = Object.fromEntries(localSpots.map((spot) => [spot.slug, spot]));
  return (
    <main>
      <section className="home-hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker">Hutan Lindung · Desa Cigalontang, Tasikmalaya</p>
              <h1>Bukit Pasir Halang</h1>
              <p className="lead">Peta jalur, titik kemah, dan panduan berkunjung untuk kawasan hutan lindung di Cigalontang. Disusun oleh KKN Tematik 27 Universitas Siliwangi bersama warga dan pengelola setempat.</p>
              <div className="button-row">
                <Link className="button" href="/peta">Buka peta kawasan <IconArrow size={18} /></Link>
                <Link className="text-link" href="/kemah">Panduan berkunjung</Link>
              </div>
            </div>
            <figure className="hero-photo">
              <div className="ratio"><Image src="/images/spot/pilar.webp" alt="Pemandangan lembah dan perbukitan dari area pilaribin27" width={1200} height={900} sizes="(max-width: 1020px) 100vw, 560px" priority /></div>
              <figcaption>Pemandangan dari area camping pilaribin27.</figcaption>
            </figure>
          </div>
          <dl className="facts">
            <div><dt>Status kawasan</dt><dd>Hutan lindung</dd></div>
            <div><dt>Desa</dt><dd>Cigalontang</dd></div>
            <div><dt>Titik pada peta</dt><dd>{localSpots.length} lokasi</dd></div>
            <div><dt>Profil herbal</dt><dd>{localPlants.length} tanaman</dd></div>
          </dl>
        </div>
      </section>

      <section className="section container">
        <div className="section-head"><h2>Isi situs ini</h2></div>
        <ul className="index-list">
          {sections.map((item, i) => (
            <li key={item.href}>
              <Link className="index-row" href={item.href}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <IconArrow size={22} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>Beberapa titik di kawasan</h2>
          <Link className="text-link" href="/peta">Lihat semuanya di peta <IconArrow size={16} /></Link>
        </div>
        <div className="place-grid">
          {places.map((place) => {
            const spot = spotBySlug[place.slug];
            if (!spot?.imageUrl) return null;
            return (
              <figure className={`place ${place.className}`} key={place.slug}>
                <div className="ratio"><Image src={spot.imageUrl} alt={`Foto ${spot.name}`} width={1200} height={900} sizes="(max-width: 760px) 100vw, 560px" /></div>
                <figcaption><strong>{spot.name}</strong><span>{place.label}</span></figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="prep">
          <div>
            <h2>Sebelum berangkat</h2>
            <p className="muted">Empat hal yang paling sering terlewat. Panduan lengkapnya ada di halaman camp.</p>
            <Link className="text-link" href="/kemah">Baca panduan lengkap <IconArrow size={16} /></Link>
          </div>
          <ol>{preparation.map((item) => <li key={item}>{item}</li>)}</ol>
        </div>
      </section>

      <section className="band">
        <div className="container event">
          <div className="event-date">26–27 Desember<small>KEJORA 2026 · Perkemahan dan penanaman pohon</small></div>
          <div>
            <h2>Kegiatan KKN Tematik 27 bersama DKR</h2>
            <p>Perkemahan dan penanaman pohon di Bukit Pasir Halang. Dokumentasi foto, laporan langsung, dan after-movie akan ditambahkan setelah kegiatan berlangsung.</p>
            <Link className="button on-dark" href="/kemah#kejora">Lihat halaman kegiatan <IconArrow size={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
