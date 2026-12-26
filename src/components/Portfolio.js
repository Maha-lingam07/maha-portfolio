import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { FaCamera, FaPaintBrush, FaTools, FaTimes, FaHardHat } from "react-icons/fa";
import Particle from "./Particle";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { gallery, galleryCategories } from "../data/content";

/*
 * This page is still being built. While true, visitors see an
 * "under construction" sign instead of the gallery. Set it to false
 * once you've added your photos and drawings to `gallery` in content.js.
 */
const UNDER_CONSTRUCTION = true;

function UnderConstruction() {
  return (
    <Reveal variant="zoom" className="construction">
      <div className="construction-tape" aria-hidden="true" />
      <div className="construction-body">
        <span className="construction-icon" aria-hidden="true">
          <FaHardHat />
        </span>
        <h2>Under construction</h2>
        <p>I'm still putting this corner together. check back soon.</p>
        <div className="construction-progress" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="construction-tape" aria-hidden="true" />
    </Reveal>
  );
}

const categoryIcons = { Photography: FaCamera, Art: FaPaintBrush, Making: FaTools };
const comingSoon = {
  Photography: "Photo series developing…",
  Art: "Sketchbook being scanned…",
  Making: "Workshop notes on the way…",
};

function Tile({ item, onOpen }) {
  const Icon = categoryIcons[item.category] || FaTools;
  if (item.src) {
    return (
      <button type="button" className="gallery-tile has-image" onClick={() => onOpen(item)}>
        <img src={item.src} alt={item.title} loading="lazy" />
        <span className="gallery-caption">
          <strong>{item.title}</strong>
          {item.caption && <span>{item.caption}</span>}
        </span>
      </button>
    );
  }
  return (
    <div className={`gallery-tile gallery-placeholder ${item.placeholder ? "is-soon" : ""}`}>
      <Icon className="gallery-placeholder-icon" />
      <span className="gallery-tag">{item.category}</span>
      <strong>{item.title}</strong>
      {item.caption && <span className="gallery-placeholder-caption">{item.caption}</span>}
    </div>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Show a tasteful "coming soon" tile for any category that has no work yet.
  const withPlaceholders = [
    ...gallery,
    ...galleryCategories
      .filter((c) => !gallery.some((g) => g.category === c))
      .map((c) => ({ category: c, title: comingSoon[c], placeholder: true })),
  ];
  const visible = filter === "All" ? withPlaceholders : withPlaceholders.filter((g) => g.category === filter);

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <SectionHeading
          eyebrow="Others"
          title="Don't"
          highlight="Scroll"
          subtitle="Here is some unimportant stuffs, I advise not to waste your time here"
        />
        {UNDER_CONSTRUCTION ? (
          <UnderConstruction />
        ) : (
        <>
        <Reveal className="filter-bar" delay={100}>
          {["All", ...galleryCategories].map((c) => (
            <button
              type="button"
              key={c}
              className={`filter-btn ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </Reveal>
        <div className="gallery" key={filter}>
          {visible.map((item, i) => (
            <Reveal key={`${item.title}-${i}`} delay={i * 80} variant="zoom" className="gallery-item">
              <Tile item={item} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>
        </>
        )}
      </Container>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
            <FaTimes />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={open.src} alt={open.title} />
            <figcaption>
              <strong>{open.title}</strong>
              {open.caption && <span>{open.caption}</span>}
            </figcaption>
          </figure>
        </div>
      )}
    </Container>
  );
}

export default Portfolio;
