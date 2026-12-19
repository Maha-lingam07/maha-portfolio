import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { SiMicrosoftazure, SiIbm, SiLinkedin, SiGooglecloud } from "react-icons/si";
import { BsPatchCheckFill, BsArrowUpRight } from "react-icons/bs";
import Particle from "./Particle";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import { certifications } from "../data/content";

const badges = {
  microsoft: { Icon: SiMicrosoftazure, color: "#3ea8ff" },
  ibm: { Icon: SiIbm, color: "#6f9bff" },
  linkedin: { Icon: SiLinkedin, color: "#3d9bf0" },
  google: { Icon: SiGooglecloud, color: "#ffb84d" },
};

function Certifications() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications &"
          highlight="badges"
          subtitle="Formal checkpoints along the way, across AI, databases, Linux and the cloud."
        />
        <Row className="g-4 justify-content-center">
          {certifications.map((c, i) => {
            const { Icon, color } = badges[c.issuerKey] || { Icon: BsPatchCheckFill, color: "#c770f0" };
            return (
              <Col md={6} key={c.title}>
                <Reveal delay={(i % 2) * 120} className="h-100">
                  <Spotlight className="cert-card" style={{ "--accent": color }}>
                    <span className="cert-shine" aria-hidden="true" />
                    <div className="cert-badge">
                      <Icon />
                    </div>
                    <div className="cert-body">
                      <span className="cert-issuer">{c.issuer}</span>
                      <h3 className="cert-title">{c.title}</h3>
                      <p className="cert-detail">{c.detail}</p>
                      <div className="cert-footer">
                        <span className="cert-verified">
                          <BsPatchCheckFill /> Certified
                        </span>
                        {c.link && (
                          <a href={c.link} target="_blank" rel="noreferrer" className="cert-link">
                            View credential <BsArrowUpRight />
                          </a>
                        )}
                      </div>
                    </div>
                  </Spotlight>
                </Reveal>
              </Col>
            );
          })}
        </Row>
      </Container>
    </Container>
  );
}
export default Certifications;
