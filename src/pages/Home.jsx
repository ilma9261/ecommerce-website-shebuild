import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const API_BASE_URL = 'https://fakestoreapi.com';

function Home() {
  const location = useLocation();

  // Product & category data fetched from the Fake Store API
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Request lifecycle states for loading indicator and error feedback
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & sort states managed locally on the listing page
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  // Helper counter used to re-trigger the fetch effect when clicking Retry
  const [retryCount, setRetryCount] = useState(0);

  // Fetch both products and categories when the component mounts (or retries)
  useEffect(() => {
    const controller = new AbortController();

    async function fetchStoreData() {
      setLoading(true);
      setError(null);

      try {
        // Fetch products and categories in parallel for faster page load
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(`${API_BASE_URL}/products`, { signal: controller.signal }),
          fetch(`${API_BASE_URL}/products/categories`, {
            signal: controller.signal,
          }),
        ]);

        if (!productsRes.ok) {
          throw new Error('Unable to load products right now.');
        }
        if (!categoriesRes.ok) {
          throw new Error('Unable to load product categories right now.');
        }

        const [productsData, categoriesData] = await Promise.all([
          productsRes.json(),
          categoriesRes.json(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        // Ignore abort errors caused by React StrictMode or page navigation
        if (err.name !== 'AbortError') {
          setError(
            err.message ||
              'Something went wrong while fetching products. Please try again.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStoreData();

    // Cleanup function aborts pending requests if the user leaves the page
    return () => controller.abort();
  }, [retryCount]);

  // Smoothly scroll to the products section when navigating via /#products
  useEffect(() => {
    if (location.hash === '#products') {
      const section = document.getElementById('products');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  // Reset all search, category, and sorting controls back to their defaults
  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortOption('default');
  };

  // Combine category filter, title search, and price sorting.
  // A shallow copy is used so the original products state is never mutated.
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredAndSortedProducts = products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === '' ||
        product.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === 'price-asc') {
        return a.price - b.price;
      }
      if (sortOption === 'price-desc') {
        return b.price - a.price;
      }
      return 0;
    });

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    sortOption !== 'default';

  const scrollToProducts = () => {
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      {/* Minimal editorial hero section */}
      <section className="hero">
        <div className="container hero-content">
          <span className="hero-eyebrow">New Season Collection</span>
          <h1 className="hero-title">
            Everyday essentials, thoughtfully curated.
          </h1>
          <p className="hero-subtitle">
            Explore modern apparel, refined jewelry, and smart electronics
            sourced live for a clean, effortless shopping experience.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={scrollToProducts}
            >
              Shop Collection
            </button>
            <span className="hero-meta">
              Free demo shipping &middot; Persistent cart
            </span>
          </div>
        </div>
      </section>

      {/* Main product catalog section */}
      <section id="products" className="catalog-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              {loading
                ? 'Fetching live catalog...'
                : error
                  ? 'Catalog temporarily unavailable'
                  : `Showing ${filteredAndSortedProducts.length} of ${products.length} products`}
            </p>
          </div>
        </div>

        {/* Search, category dropdown, and price sort toolbar */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortOption={sortOption}
          onSortChange={setSortOption}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Conditional rendering for loading, error, empty, and grid states */}
        {loading ? (
          <Loader message="Loading products from store..." />
        ) : error ? (
          <div className="status-card error-card" role="alert">
            <h3 className="status-title">Oops! Couldn&apos;t load products</h3>
            <p className="status-message">{error}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Try Again
            </button>
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <div className="status-card empty-card">
            <h3 className="status-title">No matching products found</h3>
            <p className="status-message">
              Try adjusting your search term or selecting a different category.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleClearFilters}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
