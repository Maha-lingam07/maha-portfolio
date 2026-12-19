import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import Skillset from "./Skillset";
import Reveal from "../Reveal";
import CountUp from "../CountUp";
import SectionHeading from "../SectionHeading";
import { about } from "../../data/content";

function Home2() {
  return (
    <>
      <Container fluid className="home-about-section" id="about">
        <Container>
          <SectionHeading eyebrow="01 · About" title="Let me" highlight="introduce myself" />
          <Row className="align-items-center">
            <Col lg={8} className="intro-copy">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 120}>
                  <p className="intro-paragraph">{p}</p>
                </Reveal>
              ))}
              <Reveal delay={400} className="interest-chips">
                {about.interests.map((t) => (
                  <span className="chip chip-accent" key={t}>
                    {t}
                  </span>
                ))}
              </Reveal>
            </Col>
            <Col lg={4} className="myAvtar">
              <Reveal variant="zoom">
                <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable glareMaxOpacity={0.15} glareBorderRadius="50%">
                  <div className="avatar-frame">
                    <img src={myImg} className="img-fluid" alt="Illustrated avatar of Mahalingam" />
                  </div>
                </Tilt>
              </Reveal>
            </Col>
          </Row>
          <Row className="stats-row">
            {about.highlights.map((h, i) => (
              <Col xs={6} lg={3} key={h.label}>
                <Reveal delay={i * 100} className="stat-card">
                  <div className="stat-value gradient-text">
                    <CountUp value={h.value} />
                  </div>
                  <div className="stat-label">{h.label}</div>
                </Reveal>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>
      <Container fluid className="skills-section">
        <Container>
          <SectionHeading
            eyebrow="02 · Skillset"
            title="What I"
            highlight="work with"
            subtitle="Grouped by the problems I solve, not just the tools I know."
          />
          <Skillset />
        </Container>
      </Container>
    </>
  );
}
export default Home2;
