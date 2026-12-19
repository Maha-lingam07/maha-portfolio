import React from "react";
import { Container } from "react-bootstrap";
import Socials from "./Socials";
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
        <Socials className="site-footer-icons" />
      </Container>
    </footer>
  );
}
export default Footer;
