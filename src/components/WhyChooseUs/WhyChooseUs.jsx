import "./WhyChooseUs.css";
import { FaTruck, FaUndo, FaLock, FaHeadset } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="why">
      <h2>Why Shop With Us?</h2>

      <div className="why-container">

        <div className="why-card">
          <FaTruck className="icon" />
          <h3>Free Delivery</h3>
          <p>Free delivery on orders above ₹499.</p>
        </div>

        <div className="why-card">
          <FaUndo className="icon" />
          <h3>Easy Returns</h3>
          <p>7-day hassle-free return policy.</p>
        </div>

        <div className="why-card">
          <FaLock className="icon" />
          <h3>Secure Payment</h3>
          <p>100% secure online payments.</p>
        </div>

        <div className="why-card">
          <FaHeadset className="icon" />
          <h3>24/7 Support</h3>
          <p>Customer support whenever you need it.</p>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;