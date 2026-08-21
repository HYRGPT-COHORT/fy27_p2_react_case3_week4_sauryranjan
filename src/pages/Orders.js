import React, { useEffect, useState } from "react";
import { Alert, Card, Spinner, Table } from "react-bootstrap";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Orders() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      if (!user?.userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get(
          `/Orders/history/${user.userId}`
        );

        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch {
        setError("Unable to load your order history.");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [user?.userId]);

  function formatOrderDate(orderDate) {
    return new Date(orderDate).toLocaleString();
  }

  if (loading) {
    return (
      <div className="text-center mt-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading orders...</p>
      </div>
    );
  }

  return (
    <section>
       <style>{`
    .order-history-heading {
      color: #273b18;
      font-family: "Cosmic", "Trebuchet MS", cursive;
      font-size: 2.5rem;
      
      font-weight: 800;
      letter-spacing: 0.02em;
    }
  `}</style>

  <h1 className="order-history-heading mb-4">Order History</h1>

  

      {error && <Alert variant="danger">{error}</Alert>}

      {!error && orders.length === 0 && (
        <Alert variant="info">You have not placed any orders yet.</Alert>
      )}

      {orders.map((order) => (
        <Card className="mb-4 shadow-sm" key={order.orderId}>
          <Card.Header className="d-flex justify-content-between">
            <strong>Order #{order.orderId}</strong>
            <span>{formatOrderDate(order.orderDate)}</span>
          </Card.Header>

          <Card.Body>
            <p className="mb-2">
              <strong>Payment method:</strong> {order.paymentMethod}
            </p>

            <Table responsive bordered hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {order.items?.map((item) => (
                  <tr key={`${order.orderId}-${item.productId}`}>
                    <td>{item.productName}</td>
                    <td>{item.quantity}</td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td>${Number(item.total).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <h5 className="text-end">
              Order Total: ${Number(order.totalAmount).toFixed(2)}
            </h5>
          </Card.Body>
        </Card>
      ))}
    </section>
  );
}

export default Orders;