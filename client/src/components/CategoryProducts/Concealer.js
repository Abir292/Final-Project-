import React from 'react'
import { useSelector } from 'react-redux';
import Productcard from '../Productcard';
function Concealer({ping, setping}) {
const products=useSelector((state)=>state.product.productlist);
  return (
    <div>
        <img style={{width:"100%", height:"400px",objectFit: "cover" }}
        src='https://cdn.shopify.com/s/files/1/0020/3744/8756/files/woman_concealing_dark_circles.webp?v=1705374851' alt='concealerCover'/>

         <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
        {products?.filter((el)=>el?.categorie=="Concealers").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
        </div>
    </div>
  )
}

export default Concealer