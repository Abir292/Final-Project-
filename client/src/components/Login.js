import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userlogin } from "../Redux/userSlice";

function Login() {
  const navigate = useNavigate();
  const [login, setlogin] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  return (
    <div  style={{display:"flex", justifyContent:"space-around" , alignItems:"center" }}>
      <div className="wrapper">
        <form onSubmit={(e) => e.preventDefault()} className="form-signin">
          <h2 className="form-signin-heading">Welcome back</h2>
          <h6>Sign in using your email address and password</h6>
          <input
            type="text"
            class="form-control"
            name="username"
            placeholder="Email Address"
            required=""
            autofocus=""
            onChange={(e) => setlogin({ ...login, email: e.target.value })}
          />
          <br/>
          <input
            type="text"
            class="form-control"
            name="Password"
            placeholder="Password"
            required=""
            autofocus=""
            onChange={(e) => setlogin({ ...login, password: e.target.value })}
          />

          <label class="checkbox">
            <input
              type="checkbox"
              value="remember-me"
              id="rememberMe"
              name="rememberMe"
            />{" "}
            Remember me
          </label>
          <button
          style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"200px"}}
            className="btn btn-lg btn-primary btn-block"
            onClick={() => {
              setTimeout(() => {
                dispatch(userlogin(login));
                navigate("/profil");
              }, 1000);
            }}
          >
            login
          </button>
          <h5 style={{marginTop:"30px"}}>
            u already have account <Link to="/register">Register now</Link>{" "}
          </h5>
        </form>
      </div>


  <br />
<hr  className="vertical-line"/>
<br/>
 <div style={{width:"600px", height:"400px" }}>
          <br />
          <br />
          <div>
            <img style={{width:"600px"}}
            src="https://www.sephora.me/_next/image?url=%2Fsign-in.jpg&w=1440&q=85" 
            alt="PersonalizeYourExperience"
            />
          </div>
           <br />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '25px', height: '25px' }}
              src="https://cdn-icons-png.flaticon.com/512/2344/2344228.png"
              alt="deliveryicone"
            />
            <div>
              <h1 style={{ fontSize: '12px' }}>Track orders, manage preferences, and checkout faster</h1>
             
            </div>
          </div>
          <br />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '25px', height: '25px' }}
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ9NHbwmC8rSbk_oBttVgdxTRcd1O5F00QIKtqkghv_HYRnt49qzQSRTCmcAsEDtuzbC4&usqp=CAU"
              alt="deliveryicone"
            />

            <div>
              <h1 style={{ fontSize: '12px' }}>
                Receive personalised beauty offers and recommendations
              </h1>
              
            </div>
          </div>
          <br />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '25px', height: '25px' }}
              src="https://cdn-icons-png.flaticon.com/512/241/241509.png"
              alt="deliveryicone"
            />

            <div>
              <h1 style={{ fontSize: '12px' }}>Join Beauty Pass to earn points, receive exclusive offers and free gifts</h1>
              
            </div>
          </div>
        </div>



      </div>




   
  );
}

export default Login;
