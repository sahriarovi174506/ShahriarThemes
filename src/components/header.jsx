import { NavLink } from "react-router-dom";
import { Navbar, Container, Nav } from "react-bootstrap";
import { useState, useEffect } from "react";
import BtnText from "./btntext";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY >= 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar expand="lg" className={isSticky ? "menu_sticky" : ""}>
      <Container>
        <NavLink className="navbar-brand" to="/">
          <span>Shahriar</span>Themes
        </NavLink>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse
          id="navbar-nav"
          className="d-flex align-items-center gap-5"
        >
          <Nav className="ms-auto">
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/"
              end
            >
              Home
            </NavLink>
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/templates"
            >
              Free Templates
            </NavLink>
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/services"
            >
              Services
            </NavLink>
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/about"
            >
              About
            </NavLink>
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/blog"
            >
              Blog
            </NavLink>
            <NavLink 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} 
              to="/contact"
            >
              Contact
            </NavLink>
          </Nav>
          <a className="button button_one" href="#">
            <BtnText text="Free Templates" />
          </a>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
