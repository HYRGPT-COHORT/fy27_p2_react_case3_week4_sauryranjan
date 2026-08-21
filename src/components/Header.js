import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClassName = ({ isActive }) =>
  `nav-link px-3 py-2 rounded-pill text-nowrap small fw-semibold ${
    isActive ? "active" : ""
  }`;

const navLinkStyle = ({ isActive }) => ({
  color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.72)",
  backgroundColor: isActive ? "rgba(134, 188, 37, 0.2)" : "transparent",
  border: isActive
    ? "1px solid rgba(134, 188, 37, 0.55)"
    : "1px solid transparent",
  transition: "all 180ms ease",
});

function Header() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header
      className="d-flex justify-content-between align-items-center flex-wrap gap-3 px-3 px-md-4 py-3 text-white"
      style={{
        background:
          "linear-gradient(135deg, #111827 0%, #1f2937 55%, #111827 100%)",
        borderBottom: "3px solid #86BC25",
        boxShadow: "0 4px 18px rgba(0, 0, 0, 0.2)",
      }}
    >
      <Link
        to="/"
        className="d-flex align-items-center gap-2 text-white text-decoration-none"
      >
        <span
          className="d-flex align-items-center justify-content-center rounded-3 fw-bold"
          style={{
            width: "42px",
            height: "42px",
            color: "#17200c",
            backgroundColor: "#86BC25",
            boxShadow: "0 4px 10px rgba(134, 188, 37, 0.3)",
          }}
        >
          SH
        </span>

        <span>
          <span className="d-block fw-bold fs-5 lh-1">Shopping HUB</span>
          <span className="d-none d-sm-block text-white-50 small mt-1">
            Your everyday marketplace
          </span>
        </span>
      </Link>

      <nav
        className="d-flex align-items-center justify-content-end flex-wrap gap-1 gap-md-2"
        aria-label="Main navigation"
      >
        <NavLink
          to="/products"
          className={navLinkClassName}
          style={navLinkStyle}
        >
          Products
        </NavLink>

        <NavLink to="/cart" className={navLinkClassName} style={navLinkStyle}>
          Cart
        </NavLink>

        <NavLink to="/orders" className={navLinkClassName} style={navLinkStyle}>
          Orders
        </NavLink>

        {isLoggedIn ? (
          <>
            <NavLink
              to="/profile"
              className={navLinkClassName}
              style={navLinkStyle}
            >
              Profile
            </NavLink>

            <button
              type="button"
              className="btn btn-light btn-sm rounded-pill px-3 fw-semibold ms-md-2"
              onClick={handleLogout}
              style={{
                color: "#1f2937",
                transition: "transform 180ms ease, box-shadow 180ms ease",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className="btn btn-sm rounded-pill px-3 fw-semibold ms-md-2"
            style={{
              color: "#17200c",
              backgroundColor: "#86BC25",
              border: "1px solid #86BC25",
            }}
          >
            Login
          </NavLink>
        )}
      </nav>
    </header>
  );
}

export default Header;