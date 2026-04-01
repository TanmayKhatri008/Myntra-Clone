import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "../store/productsSlice";
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import "./Header.css";

function Header() {
  const location = useLocation();
  const dispatch = useDispatch();
  const totalQuantity = useSelector((s) => s.cart.totalQuantity);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    dispatch(setSearchQuery(e.target.value));
  };

  const navLinks = [
    { to: "/products?category=Men", label: "Men" },
    { to: "/products?category=Women", label: "Women" },
    { to: "/products?category=Kids", label: "Kids" },
    { to: "/products", label: "Shop" },
  ];

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-inner">
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(true)}>
            <FiMenu />
          </button>

          <Link to="/" className="header-logo">
            <span className="logo-text">MYNTRA</span>
          </Link>

          <nav className="header-nav">
            {navLinks.map((l) => (
              <Link key={l.label} to={l.to} className={location.search.includes(l.label) || (l.to === location.pathname && !location.search) ? "active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-search">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              value={search}
              onChange={handleSearch}
            />
          </div>

          <div className="header-actions">
            <div className="header-action-item">
              <FiUser className="action-icon" />
              <span className="action-label">Profile</span>
            </div>
            <div className="header-action-item">
              <FiHeart className="action-icon" />
              <span className="action-label">Wishlist</span>
            </div>
            <Link to="/cart" className="header-action-item">
              <FiShoppingBag className="action-icon" />
              <span className="action-label">Bag</span>
              {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && <div className="mobile-nav-overlay open" onClick={() => setMobileOpen(false)} />}
      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <h3>Menu</h3>
          <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}>
            <FiX />
          </button>
        </div>
        <div className="mobile-nav-links">
          {navLinks.map((l) => (
            <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/cart" onClick={() => setMobileOpen(false)}>Bag ({totalQuantity})</Link>
        </div>
      </nav>
    </>
  );
}

export default Header;
