import React from 'react'
import { useSelector } from 'react-redux';
import Productcard from '../Productcard';

function Foundation({ping, setping}) {
      const products=useSelector((state)=>state.product.productlist);
  return (
    
<div>
        <img style={{width:"100%", height:"300px",objectFit: "cover" }}
        src='https://sigmabeauty.com/cdn/shop/files/Foundation_Makeup_Brush_Application_Soft_Coverage_1.png?v=1715289479&width=2000' alt='coverFoundation'/>
       <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
       
        {products?.filter((el)=>el?.categorie=="Foundation").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
   </div>
   
    </div>
  )
}

export default Foundation