import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import Reveal from "../Reveal";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { profile } from "../../data/content";

function Socials() {
  const items = [
    { href: profile.github, label: "GitHub", icon: <AiFillGithub />, external: true },
    { href: profile.linkedin, label: "LinkedIn", icon: <FaLinkedinIn />, external: true },
    { href: profile.huggingface, label: "Hugging Face", icon: <span className="hf-emoji">🤗</span>, external: true },
    { href: `mailto:${profile.email}`, label: "Email", icon: <FaEnvelope /> },
  ];
  return (
    <ul className="hero-socials">
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            aria-label={i.label}
            title={i.label}
            {...(i.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {i.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Home() {
  return (
    <section>
      <Container fluid className="home-section hero" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col lg={7} className="hero-copy">
              <span className="status-pill hero-anim" style={{ animationDelay: "0.1s" }}>
                <span className="status-dot" /> {profile.status}
              </span>
              <h1 className="hero-title hero-anim" style={{ animationDelay: "0.2s" }}>
                Hi, I'm <span className="wave" role="img" aria-label="waving hand">👋🏻</span>
                <br />
                <span className="hero-name">{profile.name}</span>
              </h1>
              <div className="hero-type hero-anim" style={{ animationDelay: "0.35s" }}>
                <Type />
              </div>
              <p className="hero-tagline hero-anim" style={{ animationDelay: "0.5s" }}>
                {profile.tagline}
              </p>
              <div className="hero-ctas hero-anim" style={{ animationDelay: "0.65s" }}>
                <Link to="/project" className="btn-glow">
                  See my work <FaArrowRight />
                </Link>
                <a href={`mailto:${profile.email}`} className="btn-ghost">
                  Let's talk
                </a>
              </div>
              <div className="hero-anim" style={{ animationDelay: "0.8s" }}>
                <Socials />
              </div>
            </Col>
            <Col lg={5} className="hero-art-col">
              <div className="hero-art">
                <span className="hero-ring hero-ring-1" />
                <span className="hero-ring hero-ring-2" />
                <img src={homeLogo} alt="Illustration of a developer working with AI and data" className="img-fluid hero-img" />
              </div>
            </Col>
          </Row>
          <a href="#about" className="scroll-cue" aria-label="Scroll to introduction">
            <span />
          </a>
        </Container>
      </Container>
      <Home2 />
      <Container className="contact-band-wrap">
        <Reveal variant="zoom" className="contact-band">
          <h2>
            Got a problem worth <span className="gradient-text">modelling?</span>
          </h2>
          <p>
            I'm always up for conversations about ML, LLM evaluation, or a project that needs a curious builder.
          </p>
          <div className="hero-ctas justify-content-center">
            <a href={`mailto:${profile.email}`} className="btn-glow">
              Say hello <FaArrowRight />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              Connect on LinkedIn
            </a>
          </div>
          <Socials />
        </Reveal>
      </Container>
    </section>
  );
}
export default Home;
