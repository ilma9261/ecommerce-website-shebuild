import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  // Show brief visual feedback when a product is added to the cart
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // Format rating safely in case an API item omits rating data
  const ratingRate = product.rating?.rate ?? 0;
  const ratingCount = product.rating?.count ?? 0;

  return (
    <article className="product-card">
      {/* Clickable product image linking to Product Details */}
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
          <span className="product-category-pill">{product.category}</span>
        </div>
      </Link>

      {/* Card body: title, rating, price, and actions */}
      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-rating" aria-label={`Rated ${ratingRate} out of 5`}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <strong>{ratingRate.toFixed(1)}</strong>
            <span className="rating-count">({ratingCount})</span>
          </span>
          <span className="product-price">${product.price.toFixed(2)}</span>
        </div>

        <h3 className="product-title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>

        <div className="product-card-actions">
          <button
            type="button"
            className={`btn btn-primary btn-add-cart ${justAdded ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {justAdded ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline btn-view-details"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
