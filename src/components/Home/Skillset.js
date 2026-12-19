import React from "react";
import Reveal from "../Reveal";
import Spotlight from "../Spotlight";
import { skillGroups, dailyDrivers } from "../../data/content";

function Marquee() {
  const items = [...dailyDrivers, ...dailyDrivers];
  return (
    <div className="marquee" aria-label="Tools I use every day">
      <div className="marquee-track">
        {items.map(([name, icon], i) => (
          <span className="marquee-item" key={`${name}-${i}`} aria-hidden={i >= dailyDrivers.length}>
            <img src={icon} alt="" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skillset() {
  return (
    <>
      <Reveal>
        <Marquee />
      </Reveal>
      <div className="bento">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 110} className={`bento-cell bento-${g.size}`}>
            <Spotlight className="bento-card" style={{ "--accent": g.accent }}>
              <div className="bento-head">
                <span className="bento-index">0{gi + 1}</span>
                <h3>{g.title}</h3>
              </div>
              <p className="bento-blurb">{g.blurb}</p>
              <div className="skill-tiles">
                {g.core.map(([name, icon]) => (
                  <span className="skill-tile" key={name} title={name}>
                    {icon ? (
                      <img src={icon} alt="" aria-hidden="true" />
                    ) : (
                      <span className="skill-tile-mono" aria-hidden="true">
                        {name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
                      </span>
                    )}
                    {name}
                  </span>
                ))}
              </div>
              {g.extra.length > 0 && (
                <div className="skill-extra">
                  {g.extra.map((x) => (
                    <span className="chip" key={x}>
                      {x}
                    </span>
                  ))}
                </div>
              )}
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default Skillset;
