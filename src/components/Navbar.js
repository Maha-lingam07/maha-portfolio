import React, { useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link, NavLink } from "react-router-dom";
import { AiOutlineHome, AiOutlineFundProjectionScreen } from "react-icons/ai";
import { BsSignpostSplit, BsPatchCheck, BsStars } from "react-icons/bs";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Home", icon: <AiOutlineHome /> },
  { to: "/project", label: "Projects", icon: <AiOutlineFundProjectionScreen /> },
  { to: "/journey", label: "Journey", icon: <BsSignpostSplit /> },
  { to: "/certifications", label: "Certifications", icon: <BsPatchCheck /> },
  { to: "/beyond-code", label: "Beyond Code", icon: <BsStars /> },
];

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  React.useEffect(() => {
    const scrollHandler = () => updateNavbar(window.scrollY >= 20);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);
  return (
    <Navbar expanded={expand} fixed="top" expand="md" className={navColour ? "sticky" : "navbar"}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand" onClick={() => updateExpanded(false)}>
          <Logo size={42} id="nav" />
          <span className="brand-text">
            <span className="brand-name">Mahalingam</span>
            <span className="brand-sub">AI · ML · Data</span>
          </span>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {links.map((l) => (
              <Nav.Item key={l.to}>
                <Nav.Link as={NavLink} to={l.to} end={l.to === "/"} onClick={() => updateExpanded(false)}>
                  {l.icon} {l.label}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default NavBar;
