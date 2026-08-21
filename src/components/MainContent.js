import React from "react";
import { Alert, Card, Col, Row } from "react-bootstrap";

function MainContent() {
  const features = [
    {
      title: "Browse Products",
      description: "View and search products available in the store.",
    },
    {
      title: "Manage Cart",
      description: "Add products, update quantities, and remove items.",
    },
    {
      title: "Place Orders",
      description: "Review your cart and place orders using available payment methods.",
    },
  ];

  return (
    <main className="main-content">
      <Alert variant="success">
        Welcome to the ABC Shopping application.
      </Alert>

      <h1 className="mb-4">Online Shopping Platform</h1>

      <Row>
        {features.map((feature) => (
          <Col md={4} key={feature.title} className="mb-3">
            <Card className="h-100">
              <Card.Body>
                <Card.Title>{feature.title}</Card.Title>
                <Card.Text>{feature.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </main>
  );
}

export default MainContent;