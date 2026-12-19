import React from "react";

/*
 * MM monogram: a single "M" drawn as a small neural network
 * (nodes joined by edges) inside a hexagon. The outline draws itself
 * on load, the nodes pop in, and the hexagon turns on hover.
 */
function Logo({ size = 42, id = "nav", animated = true, className = "" }) {
  const grad = `logo-grad-${id}`;
  const glow = `logo-glow-${id}`;
  const nodes = [
    [19, 44],
    [19, 21],
    [32, 35],
    [45, 21],
    [45, 44],
  ];
  return (
    <svg
      className={`mm-logo ${animated ? "mm-logo-animated" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Mahalingam M logo"
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5ee7ff" />
          <stop offset="50%" stopColor="#c770f0" />
          <stop offset="100%" stopColor="#ff7ac6" />
        </linearGradient>
        <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g className="mm-logo-hex">
        <polygon
          className="mm-logo-outline"
          points="32,4 56.25,18 56.25,46 32,60 7.75,46 7.75,18"
          fill="rgba(199,112,240,0.08)"
          stroke={`url(#${grad})`}
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength="100"
        />
      </g>
      <polyline
        className="mm-logo-m"
        points={nodes.map((n) => n.join(",")).join(" ")}
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="100"
        filter={`url(#${glow})`}
      />
      {nodes.map(([cx, cy], i) => (
        <circle
          key={i}
          className="mm-logo-node"
          style={{ animationDelay: `${0.55 + i * 0.08}s` }}
          cx={cx}
          cy={cy}
          r={i === 2 ? 4.2 : 3.2}
          fill={i === 2 ? "#fff" : "#1b1429"}
          stroke={`url(#${grad})`}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export default Logo;
