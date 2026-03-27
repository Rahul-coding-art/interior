import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';

import { navbarData } from '../../data/navbarData';
import { NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Header = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary mb-3">
      <Container fluid>

        {/* Logo */}
        <Navbar.Brand as={NavLink} to="/">
          <img
            src="/img/logo.svg"
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="logo"
          />
        </Navbar.Brand>

        {/* Toggle */}
        <Navbar.Toggle aria-controls="offcanvasNavbar" />

        {/* Offcanvas Menu */}
        <Navbar.Offcanvas
          id="offcanvasNavbar"
          placement="end"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <img
                src="/img/logo.svg"
                width="30"
                height="30"
                alt="logo"
              />
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>

            {/* Nav Links */}
            <Nav className="justify-content-end flex-grow-1 pe-3">

              {navbarData.map((item, i) => {
  const isHash = item.slug.includes("#");

  return (
    <Nav.Link
      as={isHash ? HashLink : NavLink}
      to={item.slug}
      key={i}
      smooth={isHash ? true : undefined}
    >
      {item.title}
    </Nav.Link>
  );
})}

            </Nav>

            {/* Button */}
            <Form className="d-flex">
              <Button variant="outline-success">Contact Us</Button>
            </Form>

          </Offcanvas.Body>
        </Navbar.Offcanvas>

      </Container>
    </Navbar>
  );
};

export default Header;