import React from "react";
import { Container } from "react-bootstrap";
import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";
import Particle from "../Particle";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import Spotlight from "../Spotlight";
import { journey } from "../../data/content";

function ResumeNew() {
  return (
    <Container fluid className="resume-section">
      <Particle />
      <Container>
        <SectionHeading
          eyebrow="Journey"
          title="Experience &"
          highlight="Education"
          subtitle="From ceramics labs to large language models: where I've worked and what I've studied."
        />
        <div className="timeline">
          {journey.map((item, i) => {
            const Icon = item.type === "work" ? FaBriefcase : FaGraduationCap;
            return (
              <Reveal key={item.title} delay={i * 120} variant="left" className="timeline-item">
                <span className={`timeline-dot timeline-dot-${item.type}`}>
                  <Icon />
                </span>
                <Spotlight className="timeline-card">
                  <div className="timeline-top">
                    <span className={`timeline-tag timeline-tag-${item.type}`}>
                      {item.type === "work" ? "Experience" : "Education"}
                    </span>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <div className="timeline-org">
                    <span className="gradient-text">{item.org}</span>
                    <span className="timeline-place">
                      <FaMapMarkerAlt /> {item.place}
                    </span>
                    {item.score && <span className="timeline-score">{item.score}</span>}
                  </div>
                  {item.points && (
                    <ul className="timeline-points">
                      {item.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Container>
  );
}

export default ResumeNew;
