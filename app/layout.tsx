import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: {
    default: "KOPISARA — Bukit Pasir Halang",
    template: "%s | KOPISARA",
  },
  description: "Peta, informasi wisata alam, edukasi SEHATARA, dan ruang jelajah Bukit Pasir Halang, Cigalontang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="KOPISARA, beranda">
              <span className="brand-logos" aria-hidden="true">
                <Image className="brand-logo" src="/branding/kkn-cigalontang.webp" alt="" width={40} height={40} priority />
                <Image className="brand-logo" src="/branding/pilaribin27.webp" alt="" width={40} height={40} priority />
              </span>
              <span><strong>KOPISARA</strong><small>Bukit Pasir Halang</small></span>
            </Link>
            <SiteNav />
          </header>
          {children}
          <footer className="site-footer">
            <div className="footer-brand"><strong>KOPISARA</strong></div>
            <p>Kopi, Pemetaan, Informasi Wisata, dan Ruang Alam.</p>
            <p className="muted">Hutan Lindung Bukit Pasir Halang · Desa Cigalontang · Tasikmalaya</p>
            <p className="footer-credit">KKN Tematik 27 Universitas Siliwangi · 2026</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
