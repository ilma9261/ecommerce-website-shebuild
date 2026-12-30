import { useState, useContext } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Navbar() {
  // Access live cart item count from CartContext
  const { totalItems } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  // Close the mobile dropdown after clicking any link
  const closeMenu = () => setMenuOpen(false);

  // Smoothly scroll when already on the Home page
  const handleProductsClick = () => {
    closeMenu();

    if (location.pathname === '/') {
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container" aria-label="Main navigation">
        {/* Brand logo / store name */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            V
          </span>
          <span className="brand-name">Velora</span>
        </Link>

        {/* Desktop & mobile navigation links */}
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${
                  isActive && location.hash !== '#products' ? 'active' : ''
                }`
              }
              onClick={closeMenu}
            >
              Home
            </NavLink>
          </li>
          <li>
            <Link
              to="/#products"
              className={`nav-link ${
                location.pathname === '/' && location.hash === '#products'
                  ? 'active'
                  : ''
              }`}
              onClick={handleProductsClick}
            >
              Products
            </Link>
          </li>
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `nav-link nav-cart-link ${isActive ? 'active' : ''}`
              }
              onClick={closeMenu}
            >
              <svg
                className="icon"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Cart</span>
              <span
                className={`cart-badge ${totalItems > 0 ? 'has-items' : ''}`}
                aria-label={`${totalItems} items in cart`}
              >
                {totalItems}
              </span>
            </NavLink>
          </li>
        </ul>

        {/* Mobile actions: compact cart shortcut + hamburger menu toggle */}
        <div className="navbar-mobile-actions">
          <Link
            to="/cart"
            className="mobile-cart-icon"
            aria-label={`Shopping cart with ${totalItems} items`}
            onClick={closeMenu}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span
              className={`cart-badge ${totalItems > 0 ? 'has-items' : ''}`}
            >
              {totalItems}
            </span>
          </Link>

          <button
            type="button"
            className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
