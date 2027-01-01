import { useEffect, useState } from "react";
import "./MyOrders.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => {
        // Show newest orders first
        const sortedOrders = [...data].sort(
          (a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );

        setOrders(sortedOrders);
      })
      .catch((error) => {
        console.log("Orders fetch error:", error);
        toast.error("Unable to load orders");
      });
  }, []);

 const cancelOrder = async (id) => {
  const confirmCancel = window.confirm(
    "Are you sure you want to cancel this order?"
  );

  if (!confirmCancel) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/orders/${id}/cancel`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    console.log("Cancel API response:", response.status, data);

    if (!response.ok) {
      toast.error(data.message || "Unable to cancel order");
      return;
    }

    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order._id === id
          ? {
              ...order,
              status: "Cancelled",
            }
          : order
      )
    );

    toast.success("Order Cancelled Successfully");
  } catch (error) {
    console.log("Cancel API error:", error);
    toast.error("Unable to cancel order");
  }
};
  return (
    <div className="orders-container">
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Found</h2>
          <p>Start shopping to see your orders here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div
            className="order-card"
            key={order._id}
          >
            <div className="order-top">
              <div>
                <h2>
                  Order #
                  {order._id.slice(-6).toUpperCase()}
                </h2>

                <p>
                  <strong>Customer :</strong>{" "}
                  {order.customerName}
                </p>

                <p>
                  <strong>Payment :</strong>{" "}
                  {order.paymentMethod}
                </p>

                <p>
                  <strong>Date :</strong>{" "}
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString("en-IN")}
                </p>
              </div>

              <div className="order-price">
                <h2>
                  ₹
                  {order.totalAmount.toLocaleString(
                    "en-IN"
                  )}
                </h2>

                <span
                  className={`status ${
                    order.status
                      ? order.status.toLowerCase()
                      : "confirmed"
                  }`}
                >
                  {order.status || "Confirmed"}
                </span>
              </div>
            </div>

            <hr />

            <h3>Products</h3>

            {order.products.map((item, index) => (
              <div
                className="product-row"
                key={index}
              >
                <div>
                  <h4>{item.name}</h4>

                  <p>
                    Qty : {item.quantity}
                  </p>
                </div>

                <strong>
                  ₹
                  {item.price.toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <div className="order-buttons">
             <button
  className="details-btn"
  onClick={() =>
    navigate(`/order/${order._id}`, {
      state: { order: order },
    })
  }
>
  View Details
</button>

              {order.status !== "Cancelled" && (
                <button
                  className="cancel-btn"
                  onClick={() =>
                    cancelOrder(order._id)
                  }
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;