import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../store/cartSlice";
import { FiHeart, FiStar } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import "./ProductCard.css";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ ...product, selectedSize: product.sizes[0] }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
  };

  const placeholderBg = `hsl(${(product.id * 47) % 360}, 60%, 85%)`;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-image">
        {!imgError ? (
          <img src={product.image} alt={product.name} onError={() => setImgError(true)} loading="lazy" />
        ) : (
          <div style={{ width: "100%", height: "100%", background: placeholderBg, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "8px", padding: "20px" }}>
            <span style={{ fontSize: "40px" }}>👕</span>
            <span style={{ fontSize: "12px", color: "#666", textAlign: "center", fontWeight: 500 }}>{product.brand}</span>
          </div>
        )}
        <button className={`product-card-wishlist ${wishlisted ? "active" : ""}`} onClick={handleWishlist}>
          {wishlisted ? <FaHeart /> : <FiHeart />}
        </button>
        {product.discount > 0 && <span className="product-card-discount">{product.discount}% OFF</span>}
        <div className="product-card-rating">
          <FiStar className="star" size={12} />
          {product.rating}
          <span>| {product.reviews}</span>
        </div>
      </div>
      <div className="product-card-info">
        <div className="product-card-brand">{product.brand}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-price">
          <span className="current">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="original">₹{product.originalPrice.toLocaleString()}</span>
              <span className="off">({product.discount}% OFF)</span>
            </>
          )}
        </div>
        <button className={`product-card-add ${added ? "added" : ""}`} onClick={handleAdd}>
          {added ? "✓ Added" : "Add to Bag"}
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;
