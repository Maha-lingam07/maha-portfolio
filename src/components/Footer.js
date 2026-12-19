import React from "react";
import { Container } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import Logo from "./Logo";
import { profile } from "../data/content";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <Container className="site-footer-inner">
        <div className="site-footer-brand">
          <Logo size={34} id="footer" animated={false} />
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.location} · © {year}</span>
          </div>
        </div>
        <p className="site-footer-note">Designed &amp; built with curiosity, React and a lot of coffee.</p>
        <ul className="site-footer-icons">
          <li>
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <AiFillGithub />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FaEnvelope />
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
export default Footer;
