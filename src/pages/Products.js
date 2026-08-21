import React, { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./Products.css";

const productImages = {
  wirelesskeyboard:
    "https://images-na.ssl-images-amazon.com/images/I/712aS12pD5L.jpg",
  usbchub:
    "https://www.bing.com/th?id=OPAC.81XVlKM3i7JUZQ474C474&o=5&pid=21.1&w=128&h=128&rs=1&qlt=100&dpr=1.5&o=2&bw=6&bc=FFFFFF",
  laptopstand:
    "https://tse4.mm.bing.net/th/id/OIP.p4Ei4jmTMyZNG_26dNLNoAHaHa?r=0&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3",
  wirelessmouse:
    "https://th-test-11.slatic.net/p/9140963b23fff43584298224d8ff8167.jpg",
  mechanicalkeyboard:
    "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24055264/226317_Mechanical_Keyboard_Buying_Guide_JPorter_0009.jpg?quality=90&strip=all&crop=0,0,100,100",
  usbccharger:
    "https://m.media-amazon.com/images/I/611XTdWKM8L.jpg",
  fullhdwebcam:
    "https://www.justop.com/user/products/large/full-hd-1080p-usb-webcam-microphone-and-led-light-01.jpg",
  wirelessheadset:
    "https://i5.walmartimages.com/seo/Small-Bluetooth-Headphones-Wrap-Around-Head-Sports-Wireless-Headset-Built-Microphone-Crystal-Clear-Sound-Foldable-Carried-12-Hour-Battery-Life-Phones_2596b55d-f61e-486f-b912-cd5563bb9cbb.1d0a6decfe92da82b5eb51911db9b1fe.jpeg",
  hdmicable:
    "https://m.media-amazon.com/images/I/71P+8mUM3rL._AC_SL1500_.jpg",
};

function normalizeName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function getCategoryName(category) {
  if (!category) {
    return "No category";
  }

  if (typeof category === "string" || typeof category === "number") {
    return String(category);
  }

  return String(
    category.name ||
      category.categoryName ||
      category.title ||
      "No category"
  );
}

function getImageUrl(product) {
  const productName = product.name || product.productName;
  const imageKey = normalizeName(productName);

  return (
    productImages[imageKey] ||
    product.productUrl ||
    "https://placehold.co/600x400?text=No+Image"
  );
}

function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src =
    "https://placehold.co/600x400?text=Image+Unavailable";
}

function Products() {
  const { user, isLoggedIn } = useAuth();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [addingProductId, setAddingProductId] = useState(null);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");
  const [cartError, setCartError] = useState("");

  useEffect(() => {
    api
      .get("/Products")
      .then((response) => {
        const data = response.data;

        const productData = Array.isArray(data)
          ? data
          : data?.products || data?.data || [];

        setProducts(productData);
      })
      .catch(() => {
        setError("Products could not be loaded.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function handleAddToCart(productId) {
    if (!isLoggedIn || !user?.userId) {
      setCartError("Please log in before adding products to the cart.");
      setCartMessage("");
      return;
    }

    if (productId == null) {
      setCartError("Product ID is missing.");
      setCartMessage("");
      return;
    }

    try {
      setAddingProductId(productId);
      setCartMessage("");
      setCartError("");

      await api.post("/Cart/add", {
        userId: Number(user.userId),
        productId: Number(productId),
        quantity: 1,
      });

      setCartMessage("Product added to your cart.");
    } catch (requestError) {
      const serverMessage =
        requestError.response?.data?.message ||
        requestError.response?.data ||
        "Unable to add the product to your cart.";

      setCartError(String(serverMessage));
      setCartMessage("");
    } finally {
      setAddingProductId(null);
    }
  }

  const searchText = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const productName = String(
      product.name || product.productName || ""
    ).toLowerCase();

    const categoryName = getCategoryName(
      product.category || product.categoryName
    ).toLowerCase();

    return (
      productName.includes(searchText) ||
      categoryName.includes(searchText)
    );
  });

  if (loading) {
    return <h3>Loading products...</h3>;
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <section className="products-page">

        <style>{`
    .products-heading h1 {
      font-family: "Cosmic", "Trebuchet MS", cursive;
      font-size: 2.5rem;
      
      font-weight: 800;
      letter-spacing: 0.02em;
      color: #273b18;
    }
  `}</style>

      <div className="products-heading">
        <h1>Our Products</h1>
        <p>Choose from our available products.</p>
      </div>

      {cartMessage && <Alert variant="success">{cartMessage}</Alert>}
      {cartError && <Alert variant="danger">{cartError}</Alert>}

      <Form.Control
        className="product-search"
        type="text"
        placeholder="Search by product name or category"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <Row className="g-4 mt-2">
        {filteredProducts.map((product) => {
          const productId = product.id ?? product.productId;
          const productName =
            product.name || product.productName || "Unnamed product";
          const categoryName = getCategoryName(
            product.category || product.categoryName
          );
          const price = Number(product.price ?? 0);
          const quantity = Number(
            product.availableQuantity ?? product.stock ?? 0
          );

          const isAdding = addingProductId === productId;

          return (
            <Col md={4} key={productId || productName}>
              <Card className="product-card h-100">
                <Card.Img
                  variant="top"
                  src={getImageUrl(product)}
                  alt={productName}
                  className="product-image"
                  onError={handleImageError}
                />

                <Card.Body className="d-flex flex-column">
                  <Card.Title>{productName}</Card.Title>

                  <Card.Text className="product-information">
                    <span>
                      <strong>Category:</strong> {categoryName}
                    </span>

                    <span>
                      <strong>Price:</strong> ${price.toFixed(2)}
                    </span>

                    <span>
                      <strong>Available:</strong> {quantity}
                    </span>
                  </Card.Text>

                  {quantity > 0 ? (
                    <Button
                      variant="danger"
                      className="mt-auto"
                      onClick={() => handleAddToCart(productId)}
                      disabled={isAdding}
                    >
                      {isAdding ? "Adding..." : "Add to Cart"}
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      disabled
                      className="mt-auto"
                    >
                      Out of Stock
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {filteredProducts.length === 0 && (
        <Alert variant="warning" className="mt-4">
          No products found.
        </Alert>
      )}
    </section>
  );
}

export default Products;