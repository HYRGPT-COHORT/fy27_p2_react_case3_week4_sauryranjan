import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <aside className="shopping-menu">
      <style>{`
        .shopping-menu {
          width: 100%;
          min-height: 100%;
          box-sizing: border-box;
          padding: 28px 20px;
          background: #f1f7e8;
          border-right: 1px solid #dcebc5;
        }

        .shopping-menu-title {
          margin: 0 0 24px;
          padding: 0 18px 20px;
          color: #17200c;
          border-bottom: 1px solid #d8e7c2;
          font-size: 1.05rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .shopping-menu .menu-link {
          display: flex;
          align-items: center;
          min-height: 64px;
          margin-bottom: 12px;
          padding: 12px 18px;
          color: #3f5130;
          background: rgba(255, 255, 255, 0.62);
          border: 1px solid rgba(134, 188, 37, 0.18);
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 180ms ease, color 180ms ease,
            border-color 180ms ease, transform 180ms ease;
        }

        .shopping-menu .menu-link:hover {
          color: #17200c;
          background: #ffffff;
          border-color: #86bc25;
          transform: translateX(3px);
        }

        .shopping-menu .menu-link:focus-visible {
          outline: 3px solid rgba(0, 163, 224, 0.3);
          outline-offset: 2px;
        }

        .menu-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          margin-right: 14px;
          color: #568313;
          background: #e5f1d3;
          border-radius: 10px;
          font-weight: 800;
        }

        .menu-chevron {
          margin-left: auto;
          color: #86a36a;
          font-size: 1.45rem;
          line-height: 1;
        }

        @media (max-width: 576px) {
          .shopping-menu {
            padding: 20px 14px;
          }

          .shopping-menu-title {
            padding-left: 12px;
          }

          .shopping-menu .menu-link {
            min-height: 58px;
            padding: 10px 14px;
          }
        }
      `}</style>

      <h2 className="shopping-menu-title">Shopping Menu</h2>

      <Nav className="flex-column">
        <Nav.Link as={Link} to="/products" className="menu-link">
          <span className="menu-icon" aria-hidden="true">
            P
          </span>
          <span>Browse Products</span>
          <span className="menu-chevron" aria-hidden="true">
            ›
          </span>
        </Nav.Link>

        <Nav.Link as={Link} to="/cart" className="menu-link">
          <span className="menu-icon" aria-hidden="true">
            C
          </span>
          <span>Shopping Cart</span>
          <span className="menu-chevron" aria-hidden="true">
            ›
          </span>
        </Nav.Link>

        <Nav.Link as={Link} to="/orders" className="menu-link">
          <span className="menu-icon" aria-hidden="true">
            O
          </span>
          <span>Order History</span>
          <span className="menu-chevron" aria-hidden="true">
            ›
          </span>
        </Nav.Link>
      </Nav>
    </aside>
  );
}

export default Menu;