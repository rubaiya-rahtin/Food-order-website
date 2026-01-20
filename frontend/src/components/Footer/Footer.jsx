import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We are dedicated to providing the best food delivery experience with fresh, 
            delicious meals delivered straight to your door.
          </p>
          <div className="footer-social">
            <img src={assets.facebook_icon} alt="Facebook" title="Facebook" />
            <img src={assets.twitter_icon} alt="Twitter" title="Twitter" />
            <img src={assets.linkedin_icon} alt="LinkedIn" title="LinkedIn" />
          </div>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#delivery">Delivery</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Get Help</h3>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#track">Track Order</a></li>
            <li><a href="#returns">Returns</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Download App</h3>
          <p className="app-text">Download our app for exclusive deals and faster checkout</p>
          <div className="app-links">
            <img src={assets.play_store} alt="Google Play" title="Download on Google Play" />
            <img src={assets.app_store} alt="App Store" title="Download on App Store" />
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>&copy; 2024 FoodHub. All rights reserved.</p>
        <div className="footer-links">
          <a href="#terms">Terms of Service</a>
          <span>|</span>
          <a href="#privacy">Privacy Policy</a>
          <span>|</span>
          <a href="#cookies">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
