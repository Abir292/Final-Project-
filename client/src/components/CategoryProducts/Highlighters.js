import React from 'react'
import Productcard from '../Productcard';
import { useSelector } from 'react-redux';

function Highlighters({ping, setping}) {
   const products=useSelector((state)=>state.product.productlist);
  return (
    <div>
         <img style={{width:"100%", height:"400px",objectFit: "cover" }}
        src='https://lessons.prevailbeauty.com/wp-content/uploads/2021/01/tashsbeautyspace.png' alt='highlightersCover'/>
         <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
        {products?.filter((el)=>el?.categorie=="Highlighters").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
        </div>
    </div>
  )
}

export default Highlighters