import React, { useEffect, useState } from "react";
import { Alert, Button, Card, Form, Spinner, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Cart() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCart() {
    try {
      const response = await api.get(`/Cart/${user.userId}`);
      setCartItems(Array.isArray(response.data) ? response.data : []);
    } catch {
      setError("Unable to load your cart.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.userId) {
      loadCart();
    }
  }, [user?.userId]);

  async function updateQuantity(cartItemId, quantity) {
    if (quantity < 1) {
      return;
    }

    try {
      setError("");
      await api.put(`/Cart/${cartItemId}`, { quantity });
      await loadCart();
    } catch {
      setError("Unable to update the quantity.");
    }
  }

  async function removeItem(cartItemId) {
    try {
      setError("");
      await api.delete(`/Cart/${cartItemId}`);
      await loadCart();
    } catch {
      setError("Unable to remove the item.");
    }
  }

  async function handleCheckout() {
    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setCheckoutLoading(true);
      setError("");
      setSuccess("");

      await api.post("/Orders/checkout", {
        userId: user.userId,
        paymentMethod,
      });

      setSuccess("Order placed successfully.");
      setCartItems([]);
    } catch (checkoutError) {
      const message =
        checkoutError.response?.data?.message ||
        "Unable to complete checkout.";

      setError(String(message));
    } finally {
      setCheckoutLoading(false);
    }
  }

  const cartTotal = cartItems.reduce((total, item) => {
    const price = Number(item.product?.price || 0);
    const quantity = Number(item.quantity || 0);

    return total + price * quantity;
  }, 0);

  if (loading) {
    return (
      <div className="text-center mt-4">
        <Spinner animation="border" />
        <p className="mt-2">Loading cart...</p>
      </div>
    );
  }

  return (
    <div>
       <style>{`
    .shopping-cart-heading {
      color: #273b18;
      font-family: "Cosmic", "Trebuchet MS", cursive;
      font-size: 2.5rem;
      
      font-weight: 800;
      letter-spacing: 0.02em;
    }
  `}</style>

  <h1 className="shopping-cart-heading mb-4">Shopping Cart</h1>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {cartItems.length === 0 && !success && (
        <Alert variant="info">Your cart is empty.</Alert>
      )}

      {cartItems.length > 0 && (
        <Card className="shadow-sm">
          <Card.Body>
            <Table responsive bordered hover>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => {
                  const price = Number(item.product?.price || 0);
                  const quantity = Number(item.quantity || 0);

                  return (
                    <tr key={item.cartItemId}>
                      <td>{item.product?.productName || "Product"}</td>
                      <td>${price.toFixed(2)}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          onClick={() =>
                            updateQuantity(item.cartItemId, quantity - 1)
                          }
                          disabled={quantity <= 1}
                        >
                          -
                        </Button>

                        <span className="mx-3">{quantity}</span>

                        <Button
                          size="sm"
                          variant="outline-secondary"
                          onClick={() =>
                            updateQuantity(item.cartItemId, quantity + 1)
                          }
                        >
                          +
                        </Button>
                      </td>
                      <td>${(price * quantity).toFixed(2)}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => removeItem(item.cartItemId)}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>

            <div className="text-end">
              <h4>Total: ${cartTotal.toFixed(2)}</h4>

              <Form.Select
                className="mb-3 ms-auto"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
                style={{ maxWidth: "220px" }}
              >
                <option>Credit Card</option>
                {/* <option>Debit Card</option>
                <option>Cash on Delivery</option> */}
              </Form.Select>

              <Button
                variant="success"
                onClick={handleCheckout}
                disabled={checkoutLoading}
              >
                {checkoutLoading ? "Processing..." : "Checkout"}
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}

      {success && (
        <Button
          className="mt-3"
          variant="primary"
          onClick={() => navigate("/orders")}
        >
          View Order History
        </Button>
      )}
    </div>
  );
}

export default Cart;