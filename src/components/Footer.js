import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Footer() {
  const { pathname } = useLocation();
  const isFlowPage = pathname === "/" || pathname === "/products";
  const isFixedFooter = !isFlowPage;

  useEffect(() => {
    const previousPaddingBottom = document.body.style.paddingBottom;

    document.body.style.paddingBottom = isFixedFooter ? "92px" : "0";

    return () => {
      document.body.style.paddingBottom = previousPaddingBottom;
    };
  }, [isFixedFooter]);

  return (
    <footer
      className={`shopping-footer ${
        isFlowPage ? "flow-footer" : "fixed-footer"
      }`}
    >
      <style>{`
        :root {
          --footer-height: 72px;
        }

        .shopping-footer {
          width: 100%;
          box-sizing: border-box;
          color: #ffffff;
          background: #18202b;
          border-top: 4px solid #86bc25;
          box-shadow: 0 -4px 16px rgba(10, 10, 10, 0.16);
        }

        .shopping-footer.fixed-footer {
          position: fixed;
          right: 0;
          bottom: 0;
          left: 0;
          z-index: 1050;
          height: var(--footer-height);
        }

        .shopping-footer.flow-footer {
          position: static;
          height: var(--footer-height);
          margin-top: 0;
        }

        .shopping-footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          width: 100%;
          max-width: 1200px;
          height: 100%;
          box-sizing: border-box;
          margin: 0 auto;
          padding: 20px 32px;
        }

        .shopping-footer-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        .shopping-footer-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex: 0 0 44px;
          color: #18202b;
          background: #86bc25;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 800;
          letter-spacing: 0.04em;
        }

        .shopping-footer-title,
        .shopping-footer-tagline,
        .shopping-footer-copyright {
          margin: 0;
        }

        .shopping-footer-title {
          color: #ffffff;
          font-size: 1.15rem;
          font-weight: 700;
        }

        .shopping-footer-tagline,
        .shopping-footer-copyright {
          color: #b8c0ca;
          font-size: 0.82rem;
        }

        .shopping-footer-tagline {
          margin-top: 4px;
        }

        .shopping-footer-copyright {
          flex-shrink: 0;
          line-height: 1.5;
          text-align: right;
        }

        .shopping-footer-copyright strong {
          display: block;
          color: #86bc25;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        @media (max-width: 576px) {
          .shopping-footer-inner {
            gap: 12px;
            padding: 16px;
          }

          .shopping-footer-logo {
            width: 36px;
            height: 36px;
            flex-basis: 36px;
            border-radius: 9px;
            font-size: 0.75rem;
          }

          .shopping-footer-title {
            font-size: 0.95rem;
          }

          .shopping-footer-tagline {
            display: none;
          }

          .shopping-footer-copyright {
            font-size: 0.67rem;
          }

          .shopping-footer-copyright strong {
            font-size: 0.6rem;
          }
        }
      `}</style>

      <div className="shopping-footer-inner">
        <div className="shopping-footer-brand">
          <span className="shopping-footer-logo" aria-hidden="true">
            SH
          </span>

          <div>
            <p className="shopping-footer-title">Shopping HUB</p>
            <p className="shopping-footer-tagline">
              Simple shopping. Better experience.
            </p>
          </div>
        </div>

        <p className="shopping-footer-copyright">
          <strong>Official Store</strong>
          Call On: +91-100-700-549
          <br />
          Copyright 2026 S HUB Organization
        </p>
      </div>
    </footer>
  );
}

export default Footer;

