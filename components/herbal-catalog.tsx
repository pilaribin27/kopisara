"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Plant } from "@/data/content";
import { plantImageBySlug } from "@/data/content";
import { IconClose, IconExternal, IconSearch } from "@/components/icons";

export default function HerbalCatalog({ plants }: { plants: Plant[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("Semua");
  const [activePlant, setActivePlant] = useState<Plant | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const tags = useMemo(() => ["Semua", ...Array.from(new Set(plants.flatMap((plant) => plant.tags))).sort((a, b) => a.localeCompare(b, "id"))], [plants]);
  const filtered = useMemo(() => plants.filter((plant) => {
    const text = `${plant.name} ${plant.scientificName} ${plant.otherNames} ${plant.tags.join(" ")}`.toLocaleLowerCase("id");
    return text.includes(query.toLocaleLowerCase("id")) && (activeTag === "Semua" || plant.tags.includes(activeTag));
  }), [plants, query, activeTag]);

  useEffect(() => {
    if (!activePlant) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePlant(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [activePlant]);

  return (
    <>
      <div className="herb-tools">
        <div className="search-box">
          <IconSearch size={20} />
          <input type="search" aria-label="Cari tanaman herbal" placeholder="Cari nama atau manfaat tanaman" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div className="filter-row" role="group" aria-label="Filter manfaat">
          {tags.map((tag) => <button className={`filter-chip${activeTag === tag ? " selected" : ""}`} type="button" key={tag} onClick={() => setActiveTag(tag)} aria-pressed={activeTag === tag}>{tag}</button>)}
        </div>
        <p className="result-count" aria-live="polite">{filtered.length} dari {plants.length} tanaman</p>
      </div>
      {filtered.length ? <div className="herb-grid">
        {filtered.map((plant) => <button className="herb-card" key={plant.slug} type="button" onClick={() => setActivePlant(plant)} aria-haspopup="dialog">
          <span className="plant-photo"><Image src={plantImageBySlug[plant.slug]} alt={`Tanaman ${plant.name}`} width={600} height={450} sizes="(max-width: 760px) 104px, (max-width: 1020px) 50vw, 360px" /></span>
          <span className="info">
            <span className="herb-title">{plant.name}</span>
            <span className="latin">{plant.scientificName}</span>
            <span className="tag-list">{plant.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</span>
            <span className="herb-summary">{plant.description}</span>
          </span>
        </button>)}
      </div> : <div className="empty-state">Tanaman yang cocok belum ditemukan. Coba kata pencarian atau manfaat lain.</div>}

      {activePlant && <div className="herb-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePlant(null); }}>
        <section className="herb-modal" role="dialog" aria-modal="true" aria-labelledby="herb-modal-title">
          <button ref={closeButton} className="modal-close" type="button" onClick={() => setActivePlant(null)} aria-label="Tutup detail tanaman"><IconClose size={20} /></button>
          <div className="herb-modal-image"><Image src={plantImageBySlug[activePlant.slug]} alt={`Tanaman ${activePlant.name}`} width={800} height={800} /></div>
          <div className="herb-modal-content">
            <h2 id="herb-modal-title">{activePlant.name}</h2>
            <p className="latin">{activePlant.scientificName}{activePlant.otherNames ? ` · ${activePlant.otherNames}` : ""}</p>
            <div className="tag-list">{activePlant.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            <h3>Yang dibahas dalam mini book</h3><p>{activePlant.description}</p>
            <h3>Pemanfaatan</h3><p>{activePlant.usage}</p>
            <h3>Batas bukti</h3><p>{activePlant.evidence}</p>
            <div className="medical-note"><strong>Catatan keamanan</strong>{activePlant.safety}</div>
            <a className="text-link" href="/docs/sehatara-mini-book.pdf" target="_blank" rel="noreferrer">Buka mini book SEHATARA <IconExternal size={16} /></a>
          </div>
        </section>
      </div>}
    </>
  );
}
