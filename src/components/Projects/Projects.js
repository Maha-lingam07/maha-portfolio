import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { BsGithub, BsArrowUpRight } from "react-icons/bs";
import Particle from "../Particle";
import ProjectCard from "./ProjectCards";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import { featuredProjects, otherProjects, profile } from "../../data/content";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <SectionHeading
          eyebrow="Featured work"
          title="Things I've"
          highlight="built"
          subtitle="Six projects I'm proudest of, spanning machine learning, generative AI, computer vision and hands-on materials research."
        />
        <Row className="g-4 featured-grid">
          {featuredProjects.slice(0, 6).map((project, i) => (
            <Col md={6} key={project.title}>
              <Reveal delay={(i % 2) * 140} className="h-100">
                <ProjectCard project={project} />
              </Reveal>
            </Col>
          ))}
        </Row>

        <Reveal className="other-projects">
          <h2 className="other-title">
            More <span className="gradient-text">projects</span>
          </h2>
          <ul className="other-list">
            {otherProjects.map((p) => (
              <li key={p.title}>
                <span className="other-bullet" />
                <div>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="other-name">
                      {p.title} <BsArrowUpRight />
                    </a>
                  ) : (
                    <span className="other-name">{p.title}</span>
                  )}
                  {p.summary && <span className="other-summary"> · {p.summary}</span>}
                </div>
              </li>
            ))}
            <li>
              <span className="other-bullet" />
              <div>
                <a href={profile.github} target="_blank" rel="noreferrer" className="other-name">
                  <BsGithub /> Explore everything else on GitHub <BsArrowUpRight />
                </a>
              </div>
            </li>
          </ul>
        </Reveal>
      </Container>
    </Container>
  );
}
export default Projects;
