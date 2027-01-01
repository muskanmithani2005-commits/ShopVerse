import "./Checkout.css";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Checkout() {

  const { cart } = useCart();
  const navigate = useNavigate();


  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));



  // Protect Checkout
  useEffect(() => {

    if (!token) {

      alert("Please login to continue shopping.");

      navigate("/");

    }

  }, [token, navigate]);




  const [formData, setFormData] = useState({

    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: ""

  });



  const [errors, setErrors] = useState({});



  const total = cart.reduce(

    (sum, item) => sum + item.price * item.quantity,

    0

  );




  const handleChange = (e) => {


    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });



    setErrors({

      ...errors,

      [e.target.name]: ""

    });


  };





  const handlePlaceOrder = async () => {



    const newErrors = {};



    if (!formData.customerName.trim()) {

      newErrors.customerName = "Please enter your full name";

    }



    if (!formData.email.trim()) {

      newErrors.email = "Please enter your email";

    }



    if (!formData.phone.trim()) {

      newErrors.phone = "Please enter your phone number";

    }

    else if (!/^[0-9]{10}$/.test(formData.phone)) {

      newErrors.phone = "Phone number must be 10 digits";

    }




    if (!formData.address.trim()) {

      newErrors.address = "Please enter your address";

    }



    if (!formData.city.trim()) {

      newErrors.city = "Please enter your city";

    }



    if (!formData.pincode.trim()) {

      newErrors.pincode = "Please enter your pincode";

    }

    else if (!/^[0-9]{6}$/.test(formData.pincode)) {

      newErrors.pincode = "Pincode must be 6 digits";

    }




    if (!formData.paymentMethod) {

      newErrors.paymentMethod = "Please select payment method";

    }




    setErrors(newErrors);



    if (Object.keys(newErrors).length > 0) {

      return;

    }





    // Save Address in User Profile

    try {


      await fetch(

        `http://localhost:5000/api/users/address/${user.id}`,

        {

          method:"PUT",

          headers:{

            "Content-Type":"application/json"

          },


          body:JSON.stringify({

            fullName:formData.customerName,

            mobile:formData.phone,

            street:formData.address,

            city:formData.city,

            state:"",

            pincode:formData.pincode

          })

        }

      );



    }

    catch(error){

      console.log("Address save error",error);

    }





    const orderData = {


      customerName:formData.customerName,

      email:formData.email,

      phone:formData.phone,

      address:formData.address,

      city:formData.city,

      pincode:formData.pincode,

      paymentMethod:formData.paymentMethod,



      products:cart.map((item)=>({

        productId:item._id || item.id,

        name:item.name,

        price:item.price,

        quantity:item.quantity

      })),



      totalAmount:total


    };





    try {


      const response = await fetch(

        "http://localhost:5000/api/orders",

        {

          method:"POST",


          headers:{

            "Content-Type":"application/json"

          },


          body:JSON.stringify(orderData)


        }

      );



      await response.json();



      navigate("/order-success");



    }


    catch(error){

      console.log(error);

    }



  };






  return (

    <div className="checkout-container">


      <div className="checkout-form">



        <div className="steps">


          <div className="step active">

            <span></span>

            Cart

          </div>


          <div className="line"></div>


          <div className="step active">

            <span></span>

            Delivery

          </div>


          <div className="line"></div>


          <div className="step">

            <span></span>

            Confirm

          </div>



        </div>





        <h1>Checkout</h1>



        <input
        name="customerName"
        placeholder="Full Name"
        value={formData.customerName}
        onChange={handleChange}
        />

        <p className="error">{errors.customerName}</p>




        <input
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        />

        <p className="error">{errors.email}</p>




        <input
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        />

        <p className="error">{errors.phone}</p>




        <textarea
        name="address"
        placeholder="Delivery Address"
        value={formData.address}
        onChange={handleChange}
        />

        <p className="error">{errors.address}</p>




        <input
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={handleChange}
        />

        <p className="error">{errors.city}</p>




        <input
        name="pincode"
        placeholder="Pincode"
        value={formData.pincode}
        onChange={handleChange}
        />

        <p className="error">{errors.pincode}</p>





        <div className="payment">


        <h3>Payment Method</h3>


        <label>

        <input
        type="radio"
        name="paymentMethod"
        value="Cash on Delivery"
        onChange={handleChange}
        />

        Cash on Delivery

        </label>



        <label>

        <input
        type="radio"
        name="paymentMethod"
        value="UPI"
        onChange={handleChange}
        />

        UPI

        </label>




        <label>

        <input
        type="radio"
        name="paymentMethod"
        value="Credit / Debit Card"
        onChange={handleChange}
        />

        Credit / Debit Card

        </label>


        <p className="error">{errors.paymentMethod}</p>


        </div>



      </div>







      <div className="right-section">


        <div className="order-summary">


        <h2>Order Summary</h2>



        {
          cart.map((item)=>(

          <div className="summary-item" key={item._id || item.id}>


          <span>

          {item.name} × {item.quantity}

          </span>



          <span>

          ₹{(item.price*item.quantity).toLocaleString()}

          </span>



          </div>


          ))

        }




        <hr/>



        <div className="total">


        <h3>Total</h3>


        <h3>

        ₹{total.toLocaleString()}

        </h3>


        </div>



        </div>




        <button

        className="place-order-btn"

        onClick={handlePlaceOrder}

        >

        Place Order

        </button>



      </div>



    </div>

  );

}


export default Checkout;