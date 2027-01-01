import "./ProductCard.css";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const {
    addToCart,
    wishlist,
    toggleWishlist,
  } = useCart();

  const liked = wishlist.some(
    (item) => item._id === product._id
  );

  return (
    <div
  className="product-card"
  onClick={() => navigate(`/product/${product._id}`)}
>
      {/* Wishlist */}
      <div
        className={`wishlist ${liked ? "active" : ""}`}
        onClick={(e) => {
  e.stopPropagation();
  toggleWishlist(product);
}}
      >
        <FaHeart />
      </div>

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
      />

      {/* Product Name */}
      <h3>{product.name}</h3>

      {/* Category */}
      <p className="category">
        {product.category}
      </p>

      {/* Rating */}
      <div className="rating">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>

      {/* Price */}
<div className="price-section">
  {product.originalPrice && (
    <span className="discount">
      {Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )}
      % OFF
    </span>
  )}

  <div className="selling-price">
    ₹{product.price.toLocaleString("en-IN")}
  </div>

  {product.originalPrice && (
    <div className="original-price">
      ₹{product.originalPrice.toLocaleString("en-IN")}
    </div>
  )}
</div>

      {/* Add to Cart */}
   <button
  onClick={(e) => {
    e.stopPropagation();

    addToCart(product);

    toast.success("🛒 Product added to cart", {
      position: "top-right",
      autoClose: 1500,
    });
  }}
>
  <FaShoppingCart />
  Add to Cart
</button>
    </div>
  );
}

export default ProductCard;