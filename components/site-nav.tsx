"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { IconInfo, IconLeaf, IconMap, IconTent } from "@/components/icons";

const items = [
  { href: "/peta", label: "Peta", Icon: IconMap },
  { href: "/herbal", label: "Herbal", Icon: IconLeaf },
  { href: "/kemah", label: "Camp", Icon: IconTent },
  { href: "/tentang", label: "Info", Icon: IconInfo },
];

function Navigation({ pathname }: { pathname: string }) {
  return (
    <nav className="main-nav" aria-label="Navigasi utama">
      {items.map(({ href, label, Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={href} className={`nav-link${active ? " active" : ""}`} href={href} aria-current={active ? "page" : undefined}>
            <Icon className="nav-icon" size={22} />
            <span>{label}</span>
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
