import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { FiHeart, FiStar, FiShoppingBag, FiTruck, FiRotateCcw, FiShield } from "react-icons/fi";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((s) => s.products.allProducts.find((p) => p.id === parseInt(id)));
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!product) {
    return (
      <div className="product-detail" style={{ textAlign: "center", padding: "80px 24px" }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn-primary" style={{ marginTop: "16px", display: "inline-flex" }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    const size = selectedSize || product.sizes[0];
    dispatch(addToCart({ ...product, selectedSize: size }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const placeholderBg = `hsl(${(product.id * 47) % 360}, 60%, 85%)`;

  return (
    <div className="product-detail">
      <div className="product-detail-grid">
        <div className="pd-gallery">
          <div className="pd-main-image">
            {!imgError ? (
              <img src={product.image} alt={product.name} onError={() => setImgError(true)} />
            ) : (
              <div style={{ width: "100%", height: "100%", background: placeholderBg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontSize: "80px" }}>👕</span>
                <span style={{ fontSize: "16px", color: "#666", fontWeight: 600 }}>{product.brand}</span>
                <span style={{ fontSize: "14px", color: "#999" }}>{product.name}</span>
              </div>
            )}
          </div>
        </div>

        <div className="pd-info">
          <div className="pd-breadcrumb">
            <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <Link to={`/products?category=${product.category}`}>{product.category}</Link> / {product.subcategory}
          </div>

          <h1 className="pd-brand">{product.brand}</h1>
          <p className="pd-name">{product.name}</p>

          <div className="pd-rating-row">
            <span className="pd-rating-badge">
              <FiStar size={12} /> {product.rating}
            </span>
            <span className="pd-rating-text">{product.reviews.toLocaleString()} Ratings</span>
          </div>

          <div className="pd-price-section">
            <div className="pd-price-row">
              <span className="pd-current-price">₹{product.price.toLocaleString()}</span>
              <span className="pd-original-price">MRP ₹{product.originalPrice.toLocaleString()}</span>
              <span className="pd-discount">({product.discount}% OFF)</span>
            </div>
            <span className="pd-tax">inclusive of all taxes</span>
          </div>

          {product.sizes.length > 0 && product.sizes[0] !== "Free Size" && (
            <div className="pd-size-section">
              <div className="pd-size-header">
                <h4>Select Size</h4>
                <a href="#">Size Guide</a>
              </div>
              <div className="pd-sizes">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`pd-size-btn ${selectedSize === s ? "active" : ""}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pd-actions">
            <button className="pd-add-btn" onClick={handleAdd}>
              <FiShoppingBag />
              {added ? "✓ Added to Bag" : "Add to Bag"}
            </button>
            <button className="pd-wish-btn">
              <FiHeart /> Wishlist
            </button>
          </div>

          <div className="pd-features">
            <h4>Product Details</h4>
            <ul>
              <li>Brand: {product.brand}</li>
              <li>Category: {product.category} - {product.subcategory}</li>
              {product.colors.length > 0 && <li>Available Colors: {product.colors.join(", ")}</li>}
              <li>Rating: {product.rating}/5 ({product.reviews} reviews)</li>
              <li>Discount: {product.discount}% off</li>
            </ul>
          </div>

          <div className="pd-delivery">
            <div className="pd-delivery-item">
              <FiTruck className="d-icon" /> Free Delivery
            </div>
            <div className="pd-delivery-item">
              <FiRotateCcw className="d-icon" /> 14 Day Returns
            </div>
            <div className="pd-delivery-item">
              <FiShield className="d-icon" /> Authentic Product
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
