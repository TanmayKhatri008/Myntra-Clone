import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import "./Home.css";

const categories = [
  { name: "Men", emoji: "👔", color: "#e8f4fd", link: "/products?category=Men", offer: "40-80% OFF" },
  { name: "Women", emoji: "👗", color: "#fef0f5", link: "/products?category=Women", offer: "50-70% OFF" },
  { name: "Kids", emoji: "🧒", color: "#f0faf0", link: "/products?category=Kids", offer: "30-60% OFF" },
  { name: "Footwear", emoji: "👟", color: "#fff8e6", link: "/products?subcategory=Footwear", offer: "Up to 60% OFF" },
  { name: "Accessories", emoji: "⌚", color: "#f5f0ff", link: "/products?subcategory=Accessories", offer: "Min 40% OFF" },
  { name: "Ethnic", emoji: "🥻", color: "#fff0f0", link: "/products?subcategory=Ethnic Wear", offer: "Starts ₹499" },
];

const brands = ["Nike", "Adidas", "Puma", "Levis", "H&M", "Roadster", "HRX", "Fossil", "Aldo", "Ray-Ban"];

function Home() {
  const allProducts = useSelector((s) => s.products.allProducts);
  const trending = [...allProducts].sort((a, b) => b.reviews - a.reviews).slice(0, 8);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-tag">🔥 Big Fashion Festival</span>
            <h1 className="hero-title">
              Discover Your <span>Perfect Style</span>
            </h1>
            <p className="hero-subtitle">
              Shop from India's largest fashion destination. Explore 50,000+ styles from 5,000+ brands with up to 80% off.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary">Shop Now →</Link>
              <Link to="/products?category=Women" className="btn-secondary">Women's Picks</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="stat-number">5K+</div>
                <div className="stat-label">Brands</div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">10M+</div>
                <div className="stat-label">Customers</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            {[
              { bg: "linear-gradient(135deg, #fce4ec, #f8bbd0)", emoji: "👕", label: "Men's Wear" },
              { bg: "linear-gradient(135deg, #e8eaf6, #c5cae9)", emoji: "👗", label: "Women's Wear" },
              { bg: "linear-gradient(135deg, #e0f7fa, #b2ebf2)", emoji: "👟", label: "Footwear" },
              { bg: "linear-gradient(135deg, #fff3e0, #ffe0b2)", emoji: "💎", label: "Accessories" },
            ].map((c, i) => (
              <div className="hero-card" key={i} style={{ background: c.bg }}>
                <div className="hero-card-inner">
                  <span style={{ fontSize: "64px", marginBottom: "12px" }}>{c.emoji}</span>
                  <div className="hero-card-label">{c.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <span className="section-tag">Categories</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
        </div>
        <div className="categories-grid">
          {categories.map((c) => (
            <Link to={c.link} className="category-card" key={c.name}>
              <div className="category-icon" style={{ background: c.color }}>
                <span>{c.emoji}</span>
              </div>
              <h3>{c.name}</h3>
              <p>{c.offer}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="deals-banner">
        <div className="deals-banner-inner">
          <div className="deals-text">
            <h2>End of Season Sale</h2>
            <p>Up to 80% OFF on 5 Lakh+ styles. Limited time offer!</p>
          </div>
          <Link to="/products" className="deals-cta">Explore Now</Link>
        </div>
      </div>

      <div className="brand-strip">
        <div className="brand-strip-inner">
          {brands.map((b) => (
            <span className="brand-item" key={b}>{b}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-header">
          <span className="section-tag">Trending</span>
          <h2 className="section-title">Trending Now</h2>
          <p className="section-subtitle">Top picks loved by millions</p>
        </div>
        <div className="trending-grid">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
