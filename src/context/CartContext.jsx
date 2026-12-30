import { createContext, useContext, useEffect, useState } from 'react';

// Key used to store and retrieve cart data in the browser's localStorage
const CART_STORAGE_KEY = 'velora_cart_items';

// Create the Context object that will hold global cart state and actions
export const CartContext = createContext(null);

/**
 * Safely reads saved cart items from localStorage on initial load.
 * Using a function initializer ensures this only runs once when the app mounts.
 */
function getInitialCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    // Fallback to an empty cart if JSON parsing or storage access fails
    console.error('Failed to read cart from localStorage:', error);
    return [];
  }
}

/**
 * CartProvider wraps the application and makes cart state available
 * to every component through React Context API (avoiding prop drilling).
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getInitialCart);

  // Persist cart changes to localStorage whenever cartItems updates.
  // This ensures cart contents remain intact after a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }, [cartItems]);

  // Add a product to the cart.
  // Prevents duplicate entries by increasing quantity if the product already exists.
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: 1,
        },
      ];
    });
  };

  // Increase quantity of a specific cart item by 1
  const increaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity of a specific cart item by 1.
  // If the quantity drops to 0, the item is automatically removed from the cart.
  const decreaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove a product completely from the cart regardless of quantity
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Clear all items from the cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Derived cart calculations kept in sync with cartItems
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal;

  // Value object shared across the entire component tree
  const contextValue = {
    cartItems,
    totalItems,
    subtotal,
    grandTotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

/**
 * Custom hook for clean access to CartContext inside functional components.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
