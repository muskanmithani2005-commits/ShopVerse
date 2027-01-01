import { useState } from "react";
import "./Address.css";


function Address(){

    const user = JSON.parse(localStorage.getItem("user"));


    const [address,setAddress] = useState({

        fullName:"",
        mobile:"",
        street:"",
        city:"",
        state:"",
        pincode:""

    });



    const handleChange=(e)=>{

        setAddress({

            ...address,

            [e.target.name]:e.target.value

        });

    };




    const saveAddress = async()=>{


        try{


            const response = await fetch(

                `http://localhost:5000/api/users/address/${user.id}`,

                {

                    method:"PUT",

                    headers:{

                        "Content-Type":"application/json"

                    },

                    body:JSON.stringify(address)

                }

            );



            const data = await response.json();


            alert(data.message);


            localStorage.setItem(
                "address",
                JSON.stringify(address)
            );


        }

        catch(error){

            console.log(error);

        }


    };





    return(

        <div className="address-box">


            <h2>
                Delivery Address
            </h2>



            <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            />


            <input
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            />


            <input
            name="street"
            placeholder="House / Street Address"
            onChange={handleChange}
            />


            <input
            name="city"
            placeholder="City"
            onChange={handleChange}
            />


            <input
            name="state"
            placeholder="State"
            onChange={handleChange}
            />


            <input
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
            />



            <button onClick={saveAddress}>

                Save Address

            </button>



        </div>

    );

}


export default Address;