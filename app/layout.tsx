import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/site-nav";
import { socialLinks } from "@/data/content";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: {
    default: "KOPISARA — Bukit Pasir Halang",
    template: "%s | KOPISARA",
  },
  description: "Peta, informasi wisata alam, edukasi SEHATARA, dan ruang jelajah Bukit Pasir Halang, Cigalontang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="KOPISARA, beranda">
              <span className="brand-logos" aria-hidden="true">
                <Image className="brand-logo" src="/branding/kkn-cigalontang.webp" alt="" width={40} height={40} priority />
                <Image className="brand-logo" src="/branding/pilaribin27.webp" alt="" width={40} height={40} priority />
              </span>
              <span className="brand-text"><strong>KOPISARA</strong><small>Bukit Pasir Halang</small></span>
            </Link>
            <SiteNav />
          </header>
          {children}
          <footer className="site-footer">
            <div className="footer-inner">
              <div className="footer-about">
                <strong className="footer-wordmark">KOPISARA</strong>
                <p>Kopi, Pemetaan, Informasi Wisata, dan Ruang Alam.</p>
                <p>Hutan Lindung Bukit Pasir Halang, Desa Cigalontang, Kabupaten Tasikmalaya.</p>
              </div>
              <nav className="footer-links" aria-label="Tautan footer">
                <Link href="/peta">Peta kawasan</Link>
                <Link href="/herbal">Herbal SEHATARA</Link>
                <Link href="/kemah">Panduan camp</Link>
                <Link href="/tentang">Tentang</Link>
              </nav>
              <nav className="footer-social" aria-label="Sosial media resmi kawasan">
                <h2>Sosial media</h2>
                {socialLinks.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">{social.name}<span aria-hidden="true">↗</span></a>)}
              </nav>
            </div>
            <p className="footer-credit">KKN Tematik 27 Universitas Siliwangi · 2026</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
