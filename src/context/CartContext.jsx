import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Add Product
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item._id === product._id);

      if (exist) {
        return prevCart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Product
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item._id !== id)
    );
  };

  // Add to Wishlist
const addToWishlist = (product) => {
  const exists = wishlist.find((item) => item._id === product._id);

  if (!exists) {
    setWishlist([...wishlist, product]);
  }
};

// Remove from Wishlist
const removeFromWishlist = (id) => {
  setWishlist(
    wishlist.filter((item) => item._id !== id)
  );
};

// Toggle Wishlist
const toggleWishlist = (product) => {
  const exists = wishlist.find(
    (item) => item._id === product._id
  );

  if (exists) {
    removeFromWishlist(product._id);
  } else {
    addToWishlist(product);
  }
};

// Clear Cart After Order
const clearCart = () => {
  setCart([]);
};


  return (
   <CartContext.Provider
  value={{
    cart,
    wishlist,

    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,

    addToWishlist,
    removeFromWishlist,
    toggleWishlist,

    clearCart,
  }}
>
  {children}
</CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);