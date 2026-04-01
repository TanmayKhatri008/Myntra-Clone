import { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { toggleCategory, toggleBrand, setSortBy, setDiscount, resetFilters } from "../store/productsSlice";
import ProductCard from "../components/ProductCard";
import { FiFilter, FiX } from "react-icons/fi";
import "./Products.css";

function Products() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { filteredProducts, allProducts, filters, sortBy } = useSelector((s) => s.products);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    dispatch(resetFilters());
    const cat = searchParams.get("category");
    const sub = searchParams.get("subcategory");
    if (cat) dispatch(toggleCategory(cat));
    if (sub) {
      const matchingCats = [...new Set(allProducts.filter(p => p.subcategory === sub).map(p => p.category))];
      matchingCats.forEach(c => dispatch(toggleCategory(c)));
    }
  }, [searchParams, dispatch, allProducts]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    allProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [allProducts]);

  const brandCounts = useMemo(() => {
    const counts = {};
    allProducts.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return counts;
  }, [allProducts]);

  const uniqueBrands = useMemo(() => Object.keys(brandCounts).sort(), [brandCounts]);

  return (
    <div className="products-page">
      {filterOpen && <div className="filter-overlay open" onClick={() => setFilterOpen(false)} />}

      <aside className={`products-sidebar ${filterOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Filters</h3>
          <button className="sidebar-clear" onClick={() => dispatch(resetFilters())}>Clear All</button>
        </div>

        <div className="filter-section">
          <h4>Category</h4>
          <div className="filter-options">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <label className="filter-option" key={cat}>
                <input
                  type="checkbox"
                  checked={filters.category.includes(cat)}
                  onChange={() => dispatch(toggleCategory(cat))}
                />
                {cat}
                <span className="count">({count})</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h4>Brand</h4>
          <div className="filter-options">
            {uniqueBrands.map((brand) => (
              <label className="filter-option" key={brand}>
                <input
                  type="checkbox"
                  checked={filters.brand.includes(brand)}
                  onChange={() => dispatch(toggleBrand(brand))}
                />
                {brand}
                <span className="count">({brandCounts[brand]})</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h4>Discount</h4>
          <div className="discount-options">
            {[10, 20, 30, 40, 50, 60].map((d) => (
              <button
                key={d}
                className={`discount-btn ${filters.discount === d ? "active" : ""}`}
                onClick={() => dispatch(setDiscount(filters.discount === d ? 0 : d))}
              >
                {d}%+
              </button>
            ))}
          </div>
        </div>
      </aside>

      <main className="products-main">
        <div className="products-topbar">
          <h2>
            All Products <span>({filteredProducts.length} items)</span>
          </h2>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <button className="mobile-filter-btn" onClick={() => setFilterOpen(true)}>
              <FiFilter /> Filters
            </button>
            <div className="sort-bar">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
                <option value="popularity">Popularity</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Better Discount</option>
                <option value="new">What's New</option>
              </select>
            </div>
          </div>
        </div>
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try adjusting your filters or search</p>
              <button className="btn-primary" style={{ marginTop: "16px" }} onClick={() => dispatch(resetFilters())}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Products;
