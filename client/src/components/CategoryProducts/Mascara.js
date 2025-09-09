import React from 'react'
import { useSelector } from 'react-redux';
import Productcard from '../Productcard';

function Mascara({ping, setping}) {
const products=useSelector((state)=>state.product.productlist);
  return (
    <div>
        <img  style={{width:"100%", height:"400px",objectFit: "cover" }}
        src='https://cdn1.costatic.com/assets/img/guide_achat/articles/yeux-sensibles-comment-choisir-des-produits-de-maquillage-adaptes_29753c4bd2b0829f.jpg' alt='mascaracover'/>
         <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
        {products?.filter((el)=>el?.categorie=="Mascara").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
        </div>
    </div>
  )
}

export default Mascara