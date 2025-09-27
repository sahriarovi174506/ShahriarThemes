import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import BtnText from "./btntext";

const Footer = () => {
  return (
    <footer className="pt_100 pb_30">
      <Container>
        {/* Top Section */}
        <Row className="pb_80 footer_top">
          {/* About */}
          <Col md={3}>
            <h5 className="title_24 pb_15">About Us</h5>
            <p>
              We provide the best products at unbeatable prices. Shop with confidence and enjoy fast delivery and great customer support.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3}>
            <h5 className="title_24 pb_15">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/shop">Shop</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={3}>
            <h5 className="title_24 pb_15">Contact Us</h5>
            <ul className="list-unstyled">
              <li>Email: <a href="mailto:support@example.com">support@example.com</a></li>
              <li>Phone: <a href="tel:+1234567890">+1 234 567 890</a></li>
              <li>Address: 123 Market Street, City, Country</li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col md={3}>
            <h5 className="title_24 pb_15">Subscribe</h5>
            <p>Get the latest updates and offers.</p>
            <Form className="email_form">
              <Form.Group controlId="formEmail">
                <Form.Control type="email" placeholder="Your email" />
              </Form.Group>
              <Button type="submit" className="button button_one">
                <BtnText text='Subscribe' />
              </Button>
            </Form>
          </Col>
        </Row>

        {/* Bottom Section */}
        <Row className="pt-5 border-top footer_bottom">
          <Col md={6}>
            <div className="d-flex gap-3">
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
            </div>
          </Col>
          <Col md={6} className="text-md-end mt-2 mt-md-0">
            &copy; {new Date().getFullYear()} YourCompany. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
