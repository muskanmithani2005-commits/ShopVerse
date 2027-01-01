import "./Wishlist.css";
import { useCart } from "../../context/CartContext";

function Wishlist() {
  const {
    wishlist,
    addToCart,
    removeFromWishlist,
  } = useCart();

  return (
    <div className="wishlist-container">

      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2>Your wishlist is empty.</h2>
      ) : (
        wishlist.map((item) => (
          <div className="wishlist-card" key={item._id}>

            <img src={item.image} alt={item.name} />

            <div className="wishlist-info">
              <h2>{item.name}</h2>

              <p>{item.category}</p>

              <h3>
                ₹{item.price.toLocaleString("en-IN")}
              </h3>

              <button
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="remove"
                onClick={() =>
                  removeFromWishlist(item._id)
                }
              >
                Remove
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default Wishlist;