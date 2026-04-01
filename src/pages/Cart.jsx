import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { useState } from "react";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((s) => s.cart);
  const [imgErrors, setImgErrors] = useState({});

  const totalMrp = items.reduce((sum, i) => sum + i.originalPrice * i.quantity, 0);
  const totalDiscount = totalMrp - totalAmount;

  const handleImgError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="empty-icon">🛍️</div>
          <h2>Your bag is empty</h2>
          <p>Looks like you haven't added anything to your bag. Let's go find something amazing!</p>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Bag</h1>
      <p className="cart-count">{totalQuantity} item{totalQuantity > 1 ? "s" : ""} in your bag</p>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => {
            const key = `${item.id}-${item.selectedSize}`;
            const placeholderBg = `hsl(${(item.id * 47) % 360}, 60%, 85%)`;
            return (
              <div className="cart-item" key={key}>
                <div className="cart-item-image">
                  {!imgErrors[item.id] ? (
                    <img src={item.image} alt={item.name} onError={() => handleImgError(item.id)} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: placeholderBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "32px" }}>👕</span>
                    </div>
                  )}
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-brand">{item.brand}</div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-meta">Size: {item.selectedSize}</div>
                  <div className="cart-item-price">
                    <span className="current">₹{(item.price * item.quantity).toLocaleString()}</span>
                    <span className="original">₹{(item.originalPrice * item.quantity).toLocaleString()}</span>
                    <span className="off">{item.discount}% OFF</span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, selectedSize: item.selectedSize, quantity: item.quantity - 1 }))}>
                        <FiMinus />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, selectedSize: item.selectedSize, quantity: item.quantity + 1 }))}>
                        <FiPlus />
                      </button>
                    </div>
                    <button className="cart-remove" onClick={() => dispatch(removeFromCart({ id: item.id, selectedSize: item.selectedSize }))}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h3>Price Details ({totalQuantity} Item{totalQuantity > 1 ? "s" : ""})</h3>
          <div className="summary-row">
            <span className="label">Total MRP</span>
            <span className="value">₹{totalMrp.toLocaleString()}</span>
          </div>
          <div className="summary-row discount">
            <span className="label">Discount on MRP</span>
            <span className="value">-₹{totalDiscount.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span className="label">Convenience Fee</span>
            <span className="value" style={{ color: "var(--success)", fontWeight: 600 }}>FREE</span>
          </div>
          <div className="summary-row delivery">
            <span className="label">Delivery Charge</span>
            <span className="value">FREE</span>
          </div>
          <div className="summary-total">
            <span>Total Amount</span>
            <span>₹{totalAmount.toLocaleString()}</span>
          </div>

          <div className="cart-coupon">
            <input type="text" placeholder="Enter coupon code" />
            <button>Apply</button>
          </div>

          <button className="place-order-btn">
            <FiShoppingBag style={{ marginRight: "8px", verticalAlign: "middle" }} />
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
