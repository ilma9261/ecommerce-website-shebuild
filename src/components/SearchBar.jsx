// Reusable search, category filter, and price sort toolbar
function SearchBar({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
  onClearFilters,
  hasActiveFilters,
}) {
  // Format category strings nicely (e.g., "men's clothing" -> "Men's Clothing")
  const formatCategory = (category) =>
    category.replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="controls-bar">
      {/* Real-time search input that filters products by title */}
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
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
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search products by title..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search products by title"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search query"
          >
            &times;
          </button>
        )}
      </div>

      {/* Category filter, sort dropdown, and clear filters button */}
      <div className="filter-group">
        <select
          className="control-select"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {formatCategory(category)}
            </option>
          ))}
        </select>

        <select
          className="control-select"
          value={sortOption}
          onChange={(event) => onSortChange(event.target.value)}
          aria-label="Sort products by price"
        >
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn-clear-filters"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
