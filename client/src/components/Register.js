import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { userRegister } from "../Redux/userSlice";
import { Link, useNavigate } from "react-router-dom";
function Register() {
  const [register, setregister] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <div   style={{display:"flex", justifyContent:"space-around" , alignItems:"center" }}>
      <div className="wrapper"   style={{display:"flex", justifyContent:"space-around" , gap:"6rem"  }}>
        <form  style={{width:"500px"}}
        onSubmit={(e) => e.preventDefault()} className="form-signin">
          <h2 className="form-signin-heading">Please Register</h2>
          <h6 style={{fontSize:"12px"}}> Create a Cosmetica account to enjoy a more personalized experience</h6>
          <input
            type="text"
            class="form-control"
            name="name"
            placeholder="name"
            required=""
            autofocus=""
            onChange={(e) => setregister({ ...register, name: e.target.value })}
          />
          <br/>
          <input
            type="text"
            class="form-control"
            name="LastName"
            placeholder="LastName"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, lastname: e.target.value })
            }
          />
          <br/>
          <input
            type="text"
            class="form-control"
            name="username"
            placeholder="Email Address"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, email: e.target.value })
            }
          />
          <br/>
          <input
            type="text"
            class="form-control"
            name="Password"
            placeholder="Password"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, password: e.target.value })
            }
          />
<br/>
          <button
          style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"300px"}}
            className="btn btn-lg btn-primary btn-block"
            onClick={() => {
              dispatch(userRegister(register));
              navigate("/profil");
            }}
          >
            Register
          </button>

          <h5 style={{marginTop:"30px"}}>
           Already have a Cosmetica account? <Link to="/login">sign in </Link>{" "}
          </h5>
        </form>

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
    </div>
  );
}

export default Register;
