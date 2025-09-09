import React from 'react'
import { useSelector } from 'react-redux';
import Productcard from '../Productcard';

function Eyepalette({ping, setping}) {
   const products=useSelector((state)=>state.product.productlist);
  return (
    <div>


         <img  style={{width:"100%", height:"400px",objectFit: "cover" }}
        src='https://www.evpctcosmetics.com/cdn/shop/files/65cae23d-2cfb-4959-aea8-ea0d6bed240b_500x500.jpg?v=1715842255' alt='eyepalettecover'/>
         <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
        {products?.filter((el)=>el?.categorie=="Eye Palette").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
        </div>
    </div>
  )
}

export default Eyepalette