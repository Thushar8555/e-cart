import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-blue text-white mt-5 pt-4 pb-3">
      <Container>
        <Row>

          {/* About Section */}
          <Col md={4} className="mb-3">
            <h5>Zentro</h5>
            <p>
              Your one-stop destination for stylish and comfortable footwear.
              Quality products at affordable prices.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled ">
              <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
              <li><Link to="/wishlist" className="text-white text-decoration-none">Wishlist</Link></li>
              <li><Link to="/cart" className="text-white text-decoration-none">Cart</Link></li>
            </ul>
          </Col>

          {/* Contact / Social */}
          <Col md={4} className="mb-3">
            <h5>Contact Us</h5>
            <p>Email:thusharcs11@gmail.com</p>
            <div>
              <i className="fa-brands fa-facebook me-3"></i>
              <i className="fa-brands fa-instagram me-3"></i>
              <i className="fa-brands fa-twitter"></i>
            </div>
          </Col>

        </Row>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 Zentro. All Rights Reserved.
        </p>
      </Container>
    </footer>
  )
}

export default Footer
