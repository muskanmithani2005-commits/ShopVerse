import "./LoginAlert.css";

function LoginAlert({openLogin, close}){

return(

<div className="login-alert-overlay">

<div className="login-alert-box">


<h2>
Login Required
</h2>


<p>
Please login first to continue shopping.
</p>



<div className="login-alert-buttons">


<button
className="login-now-btn"
onClick={openLogin}
>
Login
</button>


<button
className="cancel-btn"
onClick={close}
>
Cancel
</button>


</div>


</div>

</div>

)

}


export default LoginAlert;