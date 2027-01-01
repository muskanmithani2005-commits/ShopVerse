import "./Cart.css";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../../components/Modal/Modal";


function Cart() {


  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();



  const navigate = useNavigate();


  const [showModal, setShowModal] = useState(false);




  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );




  const handleCheckout = () => {


    const token = localStorage.getItem("token");


    if(token){

      navigate("/checkout");

    }

    else{

      setShowModal(true);

    }


  };




return (

<div className="cart-container">


<h1 className="cart-title">

<FaShoppingCart /> Shopping Cart

</h1>



{

cart.length === 0 ?


(

<h2 className="empty-cart">

Your cart is empty.

</h2>

)



:

(


<div className="cart-layout">



<div className="cart-products">


{

cart.map((item)=>(


<div 
className="cart-card"
key={item._id || item.id}
>


<img

src={item.image}

alt={item.name}

className="cart-image"

/>




<div className="cart-info">


<h2>

{item.name}

</h2>



<p className="category">

{item.category}

</p>




<h3 className="cart-price">

₹{item.price.toLocaleString("en-IN")}

</h3>




<div className="qty-box">


<button

onClick={()=>decreaseQuantity(item._id)}

>

−

</button>



<span>

{item.quantity}

</span>




<button

onClick={()=>increaseQuantity(item._id)}

>

+

</button>


</div>





<button

className="remove-btn"

onClick={()=>removeFromCart(item._id)}

>


<FaTrash/>

Remove


</button>




</div>



</div>


))


}


</div>







<div className="order-summary">


<h2>

Order Summary

</h2>




<div className="summary-row">

<span>
Items
</span>


<span>

{
cart.reduce(
(total,item)=>total+item.quantity,
0
)

}

</span>

</div>





<div className="summary-row">

<span>
Delivery
</span>


<span className="free">

FREE

</span>


</div>






<div className="summary-row total">


<span>
Total
</span>


<span>

₹{total.toLocaleString("en-IN")}

</span>


</div>






<button

className="checkout-btn"

onClick={handleCheckout}

>

Proceed to Checkout

</button>




</div>




</div>


)


}




{

showModal &&

<Modal

closeModal={()=>{

setShowModal(false);

}}

/>

}




</div>


);


}


export default Cart;