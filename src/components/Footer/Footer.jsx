import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaGooglePay,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* About */}
        <div className="footer-column">
          <h3>ABOUT</h3>

          <a href="/">About Us</a>
          <a href="/">Contact Us</a>
          <a href="/">Careers</a>
          <a href="/">Blog</a>
        </div>

        {/* Shop */}
        <div className="footer-column">
          <h3>SHOP</h3>

          <a href="/">Mobiles</a>
          <a href="/">Fashion</a>
          <a href="/">Electronics</a>
          <a href="/">Beauty</a>
          <a href="/">Home & Kitchen</a>
        </div>

        {/* Customer Care */}
        <div className="footer-column">
          <h3>CUSTOMER CARE</h3>

          <a href="/">Help Center</a>
          <a href="/">Shipping</a>
          <a href="/">Returns</a>
          <a href="/">Track Order</a>
          <a href="/">FAQs</a>
        </div>

        {/* Policies */}
        <div className="footer-column">
          <h3>POLICIES</h3>

          <a href="/">Privacy Policy</a>
          <a href="/">Terms & Conditions</a>
          <a href="/">Refund Policy</a>
          <a href="/">Cookie Policy</a>
        </div>

        {/* Contact */}
        <div className="footer-column contact">

          <h3>CONTACT</h3>

          <p>
            📍 Ahmedabad, Gujarat, India
          </p>

          <p>
            📞 +91 98765 43210
          </p>

          <p>
            ✉ support@shopverse.com
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedinIn />
          </div>

        </div>

      </div>

      <hr />

      <div className="footer-middle">

        <div>
          <h4>Accepted Payments</h4>

          <div className="payments">

            <FaCcVisa />

            <FaCcMastercard />

            <FaGooglePay />

          </div>
        </div>

        <div className="secure-payment">
  <h4>Why Shop With ShopVerse?</h4>

  <p>✔ 100% Secure Payments</p>
  <p>✔ Fast Delivery Across India</p>
  <p>✔ Easy 7-Day Returns</p>
</div>

      </div>

      <div className="footer-bottom">

        © 2026 ShopVerse | Designed by Muskan Mithani

      </div>

    </footer>
  );
}

export default Footer;