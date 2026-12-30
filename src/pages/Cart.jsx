import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Cart() {
  // Retrieve global cart items, derived totals, and update functions from Context
  const {
    cartItems,
    totalItems,
    subtotal,
    grandTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  // Empty cart view when there are no items added
  if (cartItems.length === 0) {
    return (
      <section className="container cart-page">
        <div className="status-card empty-cart-card">
          <div className="empty-cart-icon" aria-hidden="true">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h1 className="status-title">Your cart is empty</h1>
          <p className="status-message">
            Looks like you haven&apos;t added any products yet. Explore our
            collection and find something you love.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container cart-page">
      <div className="cart-header">
        <div>
          <h1 className="page-title">Shopping Cart</h1>
          <p className="page-subtitle">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>
        <button
          type="button"
          className="btn-clear-cart"
          onClick={clearCart}
        >
          Clear Cart
        </button>
      </div>

      {/* Cart item list */}
      <div className="cart-items-list">
        {cartItems.map((item) => {
          const itemTotal = item.price * item.quantity;

          return (
            <article key={item.id} className="cart-item">
              <Link
                to={`/product/${item.id}`}
                className="cart-item-image-link"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-image"
                />
              </Link>

              <div className="cart-item-details">
                <span className="cart-item-category">{item.category}</span>
                <h2 className="cart-item-title">
                  <Link to={`/product/${item.id}`}>{item.title}</Link>
                </h2>
                <p className="cart-item-unit-price">
                  Unit price: <strong>${item.price.toFixed(2)}</strong>
                </p>
              </div>

              {/* Quantity increment / decrement controls */}
              <div className="cart-item-quantity">
                <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label={`Decrease quantity of ${item.title}`}
                  >
                    &minus;
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => increaseQuantity(item.id)}
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Individual item subtotal and remove button */}
              <div className="cart-item-right">
                <p className="cart-item-total">${itemTotal.toFixed(2)}</p>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom order summary panel */}
      <aside className="cart-summary-card" aria-label="Cart summary">
        <div className="cart-summary-rows">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Total Number of Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-grand-total">
            <span>Grand Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-summary-actions">
          <Link to="/" className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
          <p className="summary-demo-note">
            Checkout is not required for this demo storefront.
          </p>
        </div>
      </aside>
    </section>
  );
}

export default Cart;
