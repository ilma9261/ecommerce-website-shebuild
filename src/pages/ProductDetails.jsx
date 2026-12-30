import { useEffect, useState, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import { CartContext } from '../context/CartContext';

const API_BASE_URL = 'https://fakestoreapi.com';

function ProductDetails() {
  // Read the dynamic product ID from the route URL (/product/:id)
  const { id } = useParams();
  const { addToCart, cartItems } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [justAdded, setJustAdded] = useState(false);

  // Fetch the selected product whenever the URL id parameter changes
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProductById() {
      setLoading(true);
      setError(null);
      setProduct(null);

      try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Could not fetch this product. Please try again.');
        }

        // Fake Store API can return an empty body for non-existent product IDs
        const rawText = await response.text();
        if (!rawText) {
          throw new Error('Product not found.');
        }

        const data = JSON.parse(rawText);
        if (!data || !data.id) {
          throw new Error('Product not found.');
        }

        setProduct(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err.message ||
              'Something went wrong while loading product details.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProductById();

    return () => controller.abort();
  }, [id]);

  // Check if this product is already inside the shopping cart
  const existingCartItem = product
    ? cartItems.find((item) => item.id === product.id)
    : null;

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  if (loading) {
    return (
      <section className="container details-page">
        <Loader message="Loading product details..." />
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="container details-page">
        <div className="status-card error-card" role="alert">
          <h2 className="status-title">Product Unavailable</h2>
          <p className="status-message">
            {error || 'We could not find the product you were looking for.'}
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const ratingRate = product.rating?.rate ?? 0;
  const ratingCount = product.rating?.count ?? 0;

  // Render 5 star icons filled proportionally based on rounded rating
  const roundedStars = Math.round(ratingRate);

  return (
    <section className="container details-page">
      {/* Back navigation link */}
      <Link to="/" className="back-link">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Products
      </Link>

      <div className="details-layout">
        {/* Left: Large product image */}
        <div className="details-image-panel">
          <img
            src={product.image}
            alt={product.title}
            className="details-image"
          />
        </div>

        {/* Right: Product metadata, full description, and actions */}
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>

          <div className="details-rating-row">
            <div className="star-row" aria-label={`Rated ${ratingRate} out of 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={star <= roundedStars ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className={star <= roundedStars ? 'star-filled' : 'star-empty'}
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span className="details-rating-text">
              <strong>{ratingRate.toFixed(1)}</strong> ({ratingCount} reviews)
            </span>
          </div>

          <p className="details-price">${product.price.toFixed(2)}</p>

          <div className="details-divider" />

          <div className="details-description-block">
            <h2 className="details-section-label">Description</h2>
            <p className="details-description">{product.description}</p>
          </div>

          <div className="details-actions">
            <button
              type="button"
              className={`btn btn-primary btn-lg ${justAdded ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {justAdded ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>

            <Link to="/cart" className="btn btn-outline btn-lg">
              View Cart
            </Link>
          </div>

          {existingCartItem && (
            <p className="in-cart-note">
              You currently have <strong>{existingCartItem.quantity}</strong>{' '}
              {existingCartItem.quantity === 1 ? 'item' : 'items'} of this
              product in your cart.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
