"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const items = [
  { href: "/peta", label: "Peta", icon: "⌖" },
  { href: "/herbal", label: "Herbal", icon: "✿" },
  { href: "/kemah", label: "Camp", icon: "△" },
  { href: "/tentang", label: "Info", icon: "i" },
];

function Navigation({ pathname }: { pathname: string }) {
  return (
    <nav className="main-nav" aria-label="Navigasi utama">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} className={`nav-link${active ? " active" : ""}`} href={item.href} aria-current={active ? "page" : undefined}>
            <span className={`nav-icon nav-icon-${item.label.toLowerCase()}`} aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function ActiveNavigation() {
  const pathname = usePathname();
  return <Navigation pathname={pathname} />;
}

export default function SiteNav() {
  return <Suspense fallback={<Navigation pathname="" />}><ActiveNavigation /></Suspense>;
}
