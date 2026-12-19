import React from "react";
import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, highlight, subtitle, align = "center" }) {
  return (
    <Reveal className={`section-heading section-heading-${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className="section-title">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h1>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionHeading;
