import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Carrousel() {

  const [categorie, setcategorie] = useState("all");
const products=useSelector((state)=>state.product.productlist);
  console.log(products);
  return (

//     <div className='background'>
//      <h4 style={{padding:"100px", fontSize:"70px"}}>Back To Beauty</h4>
//      <p style={{padding:"20px", fontSize:"20px"}}>Reset, refresh, and return to what makes you feel your best.
//       <br/>
//        Discover must-haves to kickstart your beauty routine with a fresh perspective.</p>
// <br/>

// <Link to="/all"> 
// <button className='btn-shop' ouonClick={()=>setcategorie("all")}>Shop Now</button>
// </Link>
//     </div>



<div style={{display:"flex" , justifyContent:"space-around"}}>
  <img  style={{width:"550px", height:"530px"}}
  src='https://i.pinimg.com/736x/f4/49/5b/f4495b5bb9c6d84745a6f26b1fbf6187.jpg' alt='lookmakup'/>
  <div style={{backgroundColor:"#f8e9e5ff "}}>
    <h1 className="fade-h1" style={{textAlign:"center", padding:"80px"}}> The finest and most <br/>Exclusive cosmetic products  </h1>
    <h5 className="fade-h5" style={{textAlign:"center", fontSize:"15px"}}>Indulge in luxury with our carefully curated selection of the finest and most exclusive cosmetic products </h5>
  <button  className='fade-btn'
   style={{backgroundColor:"transparent" , border:"2px solid" , borderColor:"black", width:"120px", fontSize:"15px", padding:"9px", cursor: "pointer"}}>Discover More</button>
  
  </div>
  <img style={{width:"480px", height:"530px"}}
  src='https://i0.wp.com/beautyandmore.blog/wp-content/uploads/2025/03/Beautiful-makeup-packaging-2a.jpg?resize=750%2C565&ssl=1'/>



</div>
  )
}

export default Carrousel