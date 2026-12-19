import React from "react";

/* A card wrapper whose glow follows the mouse. */
function Spotlight({ children, className = "", style, as: Tag = "div", ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`spotlight ${className}`} style={style} onMouseMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

export default Spotlight;
