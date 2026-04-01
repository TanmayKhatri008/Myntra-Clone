import { FiTruck, FiRotateCcw, FiShield, FiCreditCard } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-guarantee">
        <div className="guarantee-item">
          <FiTruck className="g-icon" />
          <span>Free Shipping</span>
        </div>
        <div className="guarantee-item">
          <FiRotateCcw className="g-icon" />
          <span>Easy Returns</span>
        </div>
        <div className="guarantee-item">
          <FiShield className="g-icon" />
          <span>100% Authentic</span>
        </div>
        <div className="guarantee-item">
          <FiCreditCard className="g-icon" />
          <span>Secure Payments</span>
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <h4>Online Shopping</h4>
          <ul>
            <li><a href="#">Men</a></li>
            <li><a href="#">Women</a></li>
            <li><a href="#">Kids</a></li>
            <li><a href="#">Home & Living</a></li>
            <li><a href="#">Beauty</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Site Map</a></li>
            <li><a href="#">Corporate Info</a></li>
            <li><a href="#">Whitehat</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Customer Policies</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">T&C</a></li>
            <li><a href="#">Terms Of Use</a></li>
            <li><a href="#">Track Orders</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Cancellation</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Keep in Touch</h4>
          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
          <div className="footer-app">
            <p>Experience Myntra App</p>
            <div className="app-badges">
              <span className="app-badge">Google Play</span>
              <span className="app-badge">App Store</span>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 www.myntra.com. All rights reserved. A Flipkart company.</p>
      </div>
    </footer>
  );
}

export default Footer;
