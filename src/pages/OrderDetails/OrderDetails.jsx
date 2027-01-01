import "./OrderDetails.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected order from My Orders page
  const order = location.state?.order;

  // Display short order ID
  const displayOrderId = id
    ? id.slice(-6).toUpperCase()
    : "UNKNOWN";

  // Customer details
  const customerName = order?.customerName || "Customer";

  // Payment details
  const paymentMethod =
    order?.paymentMethod || "Cash on Delivery";

  // Order details
  const totalAmount = order?.totalAmount || 0;
  const orderStatus = order?.status || "Confirmed";

  // Products
  const products = order?.products || [];

  // Order date
  const orderDate = order?.createdAt
    ? new Date(order.createdAt)
    : new Date();

  const createdDate = orderDate.toLocaleDateString("en-IN");

  // Delivery date = 5 days after order date
  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  const estimatedDeliveryDate =
    deliveryDate.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  // Address details
  const address =
    order?.address ||
    order?.deliveryAddress ||
    "Address not available";

  const city = order?.city || "";
  const pincode = order?.pincode || "";

  return (
    <div className="order-details-page">
      {/* Header */}
      <div className="details-header">
        <button
          className="back-btn"
          onClick={() => navigate("/my-orders")}
        >
          ← Back to My Orders
        </button>

        <h1>Order Details</h1>

        <p>
          Track your order and view delivery information
        </p>
      </div>

      <div className="details-layout">
        {/* Order Information */}
        <div className="details-card order-id-card">
          <div className="order-main-info">
            <span className="small-label">
              Order ID
            </span>

            <h2>
              Order #{displayOrderId}
            </h2>

            <p className="order-date">
              Order Date: {createdDate}
            </p>

            <p className="delivery-date">
              🚚 Delivery by{" "}
              <strong>{estimatedDeliveryDate}</strong>
            </p>
          </div>

          <div className="order-total-box">
            <h3>
              ₹{totalAmount.toLocaleString("en-IN")}
            </h3>

            <span
              className={`confirmed-badge ${
                orderStatus.toLowerCase() === "cancelled"
                  ? "cancelled-badge"
                  : ""
              }`}
            >
              {orderStatus}
            </span>
          </div>
        </div>

        {/* Customer Details */}
        <div className="details-card">
          <div className="card-heading">
            <span className="card-icon">👤</span>
            <h3>Customer Details</h3>
          </div>

          <div className="info-box">
            <strong>{customerName}</strong>
            <p>Customer name</p>
          </div>
        </div>

        {/* Payment Method */}
        <div className="details-card">
          <div className="card-heading">
            <span className="card-icon">💳</span>
            <h3>Payment Method</h3>
          </div>

          <div className="payment-box">
            <span className="payment-icon">💵</span>

            <div>
              <strong>{paymentMethod}</strong>

              <p>
                {paymentMethod === "Cash on Delivery"
                  ? "Pay when your order is delivered"
                  : "Payment information"}
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="details-card">
          <div className="card-heading">
            <span className="card-icon">📍</span>
            <h3>Delivery Address</h3>
          </div>

          <div className="address-box">
            <strong>{customerName}</strong>

            <p>{address}</p>

            {city && <p>{city}</p>}

            {pincode && <p>{pincode}</p>}

            <p>India</p>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="details-card">
          <div className="card-heading">
            <span className="card-icon">📦</span>
            <h3>Ordered Products</h3>
          </div>

          {products.length === 0 ? (
            <p className="no-products">
              Product information not available.
            </p>
          ) : (
            products.map((item, index) => (
              <div
                className="detail-product-row"
                key={item._id || index}
              >
                <div>
                  <h4>{item.name}</h4>

                  <p>
                    Quantity: {item.quantity || 1}
                  </p>
                </div>

                <strong>
                  ₹
                  {(item.price || 0).toLocaleString(
                    "en-IN"
                  )}
                </strong>
              </div>
            ))
          )}

          <div className="total-row">
            <span>Total Amount</span>

            <strong>
              ₹{totalAmount.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        {/* Order Status */}
        <div className="details-card status-card">
          <div className="card-heading">
            <span className="card-icon">🚚</span>
            <h3>Order Status</h3>
          </div>

          <div className="timeline">
            <div className="timeline-item completed">
              <div className="timeline-icon">✓</div>

              <div>
                <h4>Order Placed</h4>
                <p>
                  Your order has been placed successfully.
                </p>
              </div>
            </div>

            <div className="timeline-item completed">
              <div className="timeline-icon">✓</div>

              <div>
                <h4>Packed</h4>
                <p>Your order has been packed.</p>
              </div>
            </div>

            <div className="timeline-item active">
              <div className="timeline-icon">🚚</div>

              <div>
                <h4>Shipped</h4>
                <p>Your order is on the way.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-icon">📦</div>

              <div>
                <h4>Delivered</h4>
                <p>
                  Your order will be delivered soon.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="details-card help-card">
          <h3>Thank you for shopping with ShopVerse!</h3>

          <p>
            We hope you enjoy your purchase. Continue
            shopping to discover more amazing products.
          </p>

          <button
            className="shopping-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;