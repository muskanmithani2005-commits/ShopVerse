import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login(){

  const navigate = useNavigate();


  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");



  const handleLogin = async()=>{


    try{


      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },

          body:JSON.stringify({
            email,
            password
          })
        }
      );


      const data = await response.json();


      if(data.token){


        localStorage.setItem(
          "token",
          data.token
        );


        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );


        navigate("/checkout");


      }
      else{

        alert(data.message);

      }


    }
    catch(error){

      console.log(error);

    }


  };



return(

<div className="login-container">


<div className="login-card">


<h1>
Login
</h1>


<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>



<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>



<button onClick={handleLogin}>
Login
</button>



</div>


</div>

);


}


export default Login;