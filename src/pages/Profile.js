import React from "react";
import { Alert, Card, Col, Row } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <Alert variant="warning">Please log in to view your profile.</Alert>;
  }

  return (
    <section>
      <style>{`
    .profile-heading {
      color: #273b18;
      font-family: "Cosmic", "Trebuchet MS", cursive;
      font-size: 2.5rem;
      
      font-weight: 800;
      letter-spacing: 0.02em;
    }
  `}</style>

  <h1 className="profile-heading mb-4">My Profile</h1>

      <Row>
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Personal Information</Card.Title>

              <p className="mt-3">
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p className="mb-0">
                <strong>Mobile:</strong> {user.mobile}
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </section>
  );
}

export default Profile;