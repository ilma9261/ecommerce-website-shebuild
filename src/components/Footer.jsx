import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Store brand summary */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="brand-mark brand-mark-light" aria-hidden="true">
              V
            </span>
            <span className="brand-name">Velora</span>
          </Link>
          <p className="footer-description">
            Thoughtfully curated everyday essentials, accessories, and apparel
            delivered through a fast, minimal shopping experience.
          </p>
        </div>

        {/* Navigation links */}
        <div className="footer-column">
          <h3 className="footer-heading">Shop</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/#products">All Products</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
          </ul>
        </div>

        {/* Project / API details */}
        <div className="footer-column">
          <h3 className="footer-heading">Information</h3>
          <ul className="footer-links">
            <li>
              <a
                href="https://fakestoreapi.com"
                target="_blank"
                rel="noreferrer"
              >
                Fake Store API
              </a>
            </li>
            <li>
              <span className="footer-static-item">Free Demo Shipping</span>
            </li>
            <li>
              <span className="footer-static-item">Milestone Project 2</span>
            </li>
          </ul>
        </div>

        {/* Customer care placeholder */}
        <div className="footer-column">
          <h3 className="footer-heading">Connect</h3>
          <ul className="footer-links">
            <li>
              <span className="footer-static-item">support@velorastore.demo</span>
            </li>
            <li>
              <span className="footer-static-item">Mon – Fri, 9 AM – 6 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {currentYear} Velora Storefront. Built with React &amp; Vite.</p>
          <p className="footer-note">
            Demo e-commerce project — no real transactions are processed.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
