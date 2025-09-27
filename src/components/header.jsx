import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import BtnText from './btntext';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled 10px or more from top
      if (window.scrollY >= 10) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header>
      <Navbar expand="lg" className={isSticky ? 'menu_sticky' : ''}>
        <Container>
          <Navbar.Brand href="#"><span>Shahriar</span>Themes</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav" className='d-flex align-items-center gap-5'>
            <Nav className="ms-auto">
              <Nav.Link href="#free-templates">Free Templates</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#blog">Blog</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
            <a className="button button_one" href="#">
              <BtnText text="Free Templates" />
            </a>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;