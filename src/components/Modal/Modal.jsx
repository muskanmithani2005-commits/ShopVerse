import { useState } from "react";
import "./Modal.css";


function Modal({closeModal}) {

    const [isLogin, setIsLogin] = useState(true);

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");


    const handleSubmit = async()=>{

        try{

            const url = isLogin
            ? "http://localhost:5000/api/auth/login"
            : "http://localhost:5000/api/auth/signup";


            const body = isLogin
            ? {
                email,
                password
            }
            :
            {
                name,
                email,
                password
            };


            const response = await fetch(url,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(body)
            });


            const data = await response.json();


            if(response.ok){

                alert(data.message);


                if(isLogin){

                    localStorage.setItem(
                        "token",
                        data.token
                    );


                    localStorage.setItem(
                        "user",
                        JSON.stringify(data.user)
                    );

                }


                closeModal();

            }
            else{

                alert(data.message);

            }


        }
        catch(error){

            console.log(error);

        }

    };



    return (

        <div className="modal-overlay">

            <div className="modal-box">


                <h2>
                    {isLogin ? "Login" : "Signup"}
                </h2>


                {!isLogin &&

                <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                />

                }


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


                <button onClick={handleSubmit}>
                    {isLogin ? "Login" : "Signup"}
                </button>


                <p
                onClick={()=>setIsLogin(!isLogin)}
                >

                {isLogin
                ? "Don't have an account? Signup"
                : "Already have an account? Login"}

                </p>


                <span onClick={closeModal}>
                    ❌
                </span>


            </div>

        </div>

    );
}


export default Modal;