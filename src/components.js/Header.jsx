import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV = [
  { to: "/", label: "Ana səhifə", end: true },
  { to: "/products", label: "Məhsullar" },
  { to: "/contact", label: "Əlaqə" },
];

export default function Header({ cartCount = 0 }) {
  const [open, setOpen] = useState(false);

  const cls = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="AlmaCenterBaku ana səhifə">
            {/* ✅ Logo şəkli */}
            <img
              src="https://tap.azstatic.com/uploads/o350x350/2025%2F08%2F11%2F15%2F53%2F43%2Faa0c5462-24ad-4c80-b381-e0e78d67d55d%2F66008_-f1hpkebL9FYqnHCOa3oWQ.jpg"
              alt="AlmaCenter Logo"
              style={{
                width: "45px",
                height: "45px",
                objectFit: "contain",
                borderRadius: "8px",
              }}
            />
            <span>
              AlmaCenter<span style={{ color: "#0ea5e9" }}>Baku</span>
            </span>
          </Link>

          <nav className="nav desktop-nav" aria-label="Əsas naviqasiya">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={cls}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-right">
            <NavLink
              to="/cart"
              className={`${cls} cart-badge`}
              aria-label="Səbət"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61H19a2 2 0 001.98-1.71L23 6H6" />
              </svg>
              <span className="nav-cart-label">Səbət</span>
              {cartCount > 0 && (
                <span className="cart-count">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </NavLink>

            <button
              className="mobile-menu-btn"
              onClick={() => setOpen(true)}
              aria-label="Menyunu aç"
              aria-expanded={open}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="mobile-backdrop" onClick={() => setOpen(false)}>
          <nav
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menyu"
          >
            <div className="mobile-drawer-head">
              <Link to="/" className="brand" onClick={() => setOpen(false)}>
                {/* ✅ Mobile üçün də logo */}
                <img
                  src="https://tap.azstatic.com/uploads/o350x350/2025%2F08%2F11%2F15%2F53%2F43%2Faa0c5462-24ad-4c80-b381-e0e78d67d55d%2F66008_-f1hpkebL9FYqnHCOa3oWQ.jpg"
                  alt="AlmaCenter Logo"
                  style={{
                    width: "40px",
                    height: "40px",
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
                <span>
                  AlmaCenter<span style={{ color: "#0ea5e9" }}>Baku</span>
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Bağla"
                className="drawer-close"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="mobile-nav">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={cls}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </NavLink>
              ))}
              <NavLink
                to="/cart"
                className={cls}
                onClick={() => setOpen(false)}
              >
                Səbət {cartCount > 0 ? `(${cartCount})` : ""}
              </NavLink>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
