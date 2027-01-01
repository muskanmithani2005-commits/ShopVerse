import "./ProductDetails.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../../context/CartContext";

import ProductCard from "../../components/ProductCard/ProductCard";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const {
    wishlist,
    toggleWishlist,
    addToCart,
    cart,
  } = useCart();

  // Fetch selected product
  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        console.log("Product fetch error:", err);
      });
  }, [id]);

  // Fetch related products
  useEffect(() => {
    if (!product) return;

    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const related = data
          .filter(
            (item) =>
              item.category === product.category &&
              item._id !== product._id
          )
          .slice(0, 4);

        setRelatedProducts(related);
      })
      .catch((err) => {
        console.log("Related products error:", err);
      });
  }, [product]);

  // Loading condition must come after all hooks
  if (!product) {
    return <h2>Loading...</h2>;
  }

  const liked = wishlist.some(
    (item) => item._id === product._id
  );

  // Add product to cart
  const handleAddToCart = () => {
    const alreadyInCart = cart.some(
      (item) => item._id === product._id
    );

    if (alreadyInCart) {
      toast.info("Product already in cart");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    toast.success("Product added to cart");
  };

  // Buy product now
  const handleBuyNow = () => {
    const alreadyInCart = cart.some(
      (item) => item._id === product._id
    );

    if (!alreadyInCart) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
    }

    navigate("/checkout");
  };

  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      comment:
        "Excellent product. Camera quality is amazing and delivery was very fast.",
    },
    {
      id: 2,
      name: "Priya Patel",
      rating: 4,
      comment:
        "Very good quality. Battery backup is impressive.",
    },
    {
      id: 3,
      name: "Amit Kumar",
      rating: 5,
      comment:
        "Worth every rupee. Highly recommended.",
    },
    {
      id: 4,
      name: "Neha Shah",
      rating: 4,
      comment:
        "Premium quality and smooth performance.",
    },
  ];

  return (
    <>
      {/* Product Details */}
      <div className="product-details">
        {/* Product Image */}
        <div className="product-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* Product Information */}
        <div className="product-info">
          {/* Title */}
          <div className="title-row">
            <h1>{product.name}</h1>

            <div
              className={`wishlist-icon ${
                liked ? "active" : ""
              }`}
              onClick={() => toggleWishlist(product)}
            >
              <FaHeart />
            </div>
          </div>

          {/* Category */}
          <p className="category">
            {product.category}
          </p>

          {/* Rating */}
          <p className="rating">
            ⭐⭐⭐⭐⭐ (128 Reviews)
          </p>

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
                ₹
                {product.originalPrice.toLocaleString(
                  "en-IN"
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <p className="description">
            This is a premium quality{" "}
            <b>{product.name}</b>. It offers excellent
            performance, premium build quality, stylish
            design and long-lasting durability.
          </p>

          {/* Quantity */}
          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-box">
              <button
                onClick={() =>
                  quantity > 1 &&
                  setQuantity(quantity - 1)
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity(quantity + 1)
                }
              >
                +
              </button>
            </div>
          </div>

          {/* Specifications */}
          <div className="specifications">
            <h3>Product Specifications</h3>

            <table>
              <tbody>
                <tr>
                  <td>Brand</td>
                  <td>
                    {product.name.split(" ")[0]}
                  </td>
                </tr>

                <tr>
                  <td>Category</td>
                  <td>{product.category}</td>
                </tr>

                <tr>
                  <td>Warranty</td>
                  <td>1 Year Manufacturer Warranty</td>
                </tr>

                <tr>
  <td>Color</td>
  <td>
    {product.name.toLowerCase().includes("iphone")
      ? "Pink"
      : product.name.toLowerCase().includes("shoes")
      ? "Red"
      : "Black"}
  </td>
</tr>

                <tr>
                  <td>Delivery</td>
                  <td>Free Delivery</td>
                </tr>

                <tr>
                  <td>Replacement</td>
                  <td>7 Days Replacement</td>
                </tr>

                <tr>
                  <td>Payment</td>
                  <td>Cash on Delivery Available</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Buttons */}
          <div className="details-buttons">
            <button
              className="cart-btn"
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>

            <button
              className="buy-btn"
              onClick={handleBuyNow}
            >
              ⚡ Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="related-products">
        <h2>Related Products</h2>

        <div className="related-grid">
          {relatedProducts.map((item) => (
            <Link
              key={item._id}
              to={`/product/${item._id}`}
              className="related-link"
            >
              <ProductCard product={item} />
            </Link>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews">
        <h2>Customer Reviews</h2>

        {reviews.map((review) => (
          <div
            className="review-card"
            key={review.id}
          >
            <div className="review-header">
              <h4>{review.name}</h4>

              <span>
                {"⭐".repeat(review.rating)}
              </span>
            </div>

            <p>{review.comment}</p>
          </div>
        ))}
      </section>
    </>
  );
}

export default ProductDetails;