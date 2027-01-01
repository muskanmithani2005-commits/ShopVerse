import "./Navbar.css";
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../Modal/Modal";


function Navbar({ search, setSearch }) {

  const { cart, wishlist } = useCart();

  const navigate = useNavigate();


  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );


  const [showModal, setShowModal] = useState(false);



  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setUser(null);

    navigate("/");

  };



  return (

    <nav className="navbar">


      {/* Logo */}

      <div className="logo">

        🛍️ <span>ShopVerse</span>

      </div>




      {/* Search Box */}

      <div className="search-box">
  <FaSearch className="search-icon" />

  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>




      {/* Navigation Links */}

      <ul className="nav-links">


        <li>

          <Link to="/">
            Home
          </Link>

        </li>



        <li>

          <Link to="/">
            Products
          </Link>

        </li>



        <li>

          <Link to="/">
            Categories
          </Link>

        </li>



        <li>

          <Link to="/my-orders">
            My Orders
          </Link>

        </li>



      </ul>






      {/* Right Side */}

      <div className="nav-icons">


        <Link to="/wishlist" className="wishlist-link">

          <FaHeart />

          Wishlist ({wishlist.length})

        </Link>





        <Link to="/cart" className="cart-link">


          <FaShoppingCart />

          Cart ({cart.length})


        </Link>






        {

          user ?


          (

            <>

              <span className="user-name">

                <FaUser />

                {user.name}

              </span>



              <button

                className="login-btn"

                onClick={handleLogout}

              >

                Logout

              </button>


            </>


          )


          :


          (

            <button

              className="login-btn"

              onClick={()=>setShowModal(true)}

            >

              <FaUser />

              Login

            </button>


          )


        }



      </div>






      {/* Login Signup Modal */}

      {

        showModal &&

        (

          <Modal

          closeModal={()=>{

            setShowModal(false);

            setUser(
              JSON.parse(localStorage.getItem("user"))
            );

          }}

          />

        )

      }



    </nav>

  );

}


export default Navbar;