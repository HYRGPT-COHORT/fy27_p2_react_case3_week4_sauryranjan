import React from "react";
import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Home.css";

const highlights = [
  {
    title: "Browse Products",
    text: "Explore available products with prices, categories, and stock information.",
    linkText: "Explore Products",
    link: "/products",
  },
  {
    title: "Manage Your Cart",
    text: "Add products, update quantities, remove items, and review your order total.",
    linkText: "Open Cart",
    link: "/cart",
  },
  {
    title: "Track Your Orders",
    text: "Review your completed purchases, payment methods, and order totals.",
    linkText: "View Orders",
    link: "/orders",
  },
];

function Home() {
  return (
    <section className="home-page">
      <Container fluid className="px-0">
        <section className="home-hero">
          <div className="hero-content">
            <Badge bg="success" className="home-badge">
              Shopping HUB
            </Badge>

            <h1>
              Shop More
              <br/>
              Pay Less
              <br/>
              Smile More</h1>

            <p className="hero-description">
              Discover useful products, manage your cart effortlessly, and
              complete your shopping experience with confidence.
            </p>

            <div className="hero-actions">
              <Button as={Link} to="/products" variant="success">
                Browse Products
              </Button>

              <Button as={Link} to="/orders" variant="outline-light">
                Order History
              </Button>
            </div>
          </div>

          <div className="hero-panel">
            <p className="hero-panel-label">YOUR SHOPPING JOURNEY</p>
            <div className="journey-step">
              <span>01</span>
              <strong>Choose</strong>
              <small>Find products you need</small>
            </div>

            <div className="journey-line" />

            <div className="journey-step">
              <span>02</span>
              <strong>Order</strong>
              <small>Manage your shopping cart</small>
            </div>

            <div className="journey-line" />

            <div className="journey-step">
              <span>03</span>
              <strong>Checkout</strong>
              <small>Place and track your order</small>
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="section-heading">
            <p className="section-kicker">SHOP WITH EASE</p>
            <h2>Everything is just a click away</h2>
            <p>
              Use the shopping tools below to move from product discovery to
              completed order.
            </p>
          </div>

          <Row className="g-4">
            {highlights.map((highlight, index) => (
              <Col md={4} key={highlight.title}>
                <Card className="highlight-card h-100">
                  <Card.Body>
                    <span className="highlight-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <Card.Title>{highlight.title}</Card.Title>
                    <Card.Text>{highlight.text}</Card.Text>

                    <Button
                      as={Link}
                      to={highlight.link}
                      variant="link"
                      className="highlight-link px-0"
                    >
                      {highlight.linkText} →
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="home-cta">
          <div>
            <p className="section-kicker mb-2">READY TO START?</p>
            <h2>Find something useful today.</h2>
            <p className="mb-0">
              Browse the current product catalog and build your cart.
            </p>
          </div>

          <Button as={Link} to="/products" variant="dark">
            Start Shopping
          </Button>
        </section>
      </Container>
    </section>
  );
}

export default Home;