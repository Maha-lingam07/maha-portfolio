import React from "react";
import { BsArrowUpRight } from "react-icons/bs";
import { liveLinks } from "../../data/content";

/* Scrolling "live now" strip under the navbar (homepage only). */
function LiveTicker() {
  if (!liveLinks.length) return null;
  // Repeat the list so the strip is always full, then double it for a seamless loop.
  const base = [];
  while (base.length < 6) base.push(...liveLinks);
  const items = [...base, ...base];
  return (
    <div className="live-ticker" role="region" aria-label="Live projects">
      <span className="live-ticker-badge">
        <span className="live-ticker-dot" /> LIVE
      </span>
      <div className="live-ticker-viewport">
        <div className="live-ticker-track">
          {items.map((l, i) => (
            <a
              key={i}
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="live-ticker-item"
              aria-hidden={i >= base.length}
              tabIndex={i >= base.length ? -1 : 0}
            >
              <span className="live-ticker-emoji" aria-hidden="true">{l.emoji}</span>
              {l.text}
              <BsArrowUpRight className="live-ticker-arrow" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LiveTicker;
