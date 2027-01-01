import "./OrderSuccess.css";
import { useNavigate, useLocation } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  const orderId =
    order?.orderId || order?._id || "#SV377890";

  const items = order?.items || [
    {
      name: "Running Shoes",
      quantity: 1,
    },
  ];

  return (
    <div className="success-page">
      <div className="success-card">
        {/* Success Icon */}
        <div className="success-icon">
          ✓
        </div>

        {/* Heading */}
        <h1>Order Confirmed!</h1>

        <p className="success-message">
          Thank you for shopping with <b>ShopVerse</b>.
        </p>

        <p className="success-subtitle">
          Your order has been placed successfully.
        </p>

        {/* Order ID */}
        <div className="order-id-box">
          <span>Order ID</span>
          <strong>{orderId}</strong>
        </div>

        {/* Order Items */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          {items.map((item, index) => (
            <div className="order-item" key={item._id || index}>
              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity || 1}</p>
              </div>

              <span>✓</span>
            </div>
          ))}
        </div>

        {/* Delivery Message */}
        <div className="delivery-message">
          <span>🚚</span>

          <div>
            <strong>Thank you for your purchase!</strong>
            <p>Your order will be processed shortly.</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="success-buttons">
          <button
            className="continue-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>

          <button
            className="orders-btn"
            onClick={() => navigate("/my-orders")}
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;