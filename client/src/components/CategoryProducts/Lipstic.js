import React from 'react'
import { useSelector } from 'react-redux';
import Productcard from '../Productcard';


function Lipstic({ping, setping}) {
const products=useSelector((state)=>state.product.productlist);
  return (
    <div>
         <img style={{width:"100%", height:"400px",objectFit: "cover" }}
        src='https://hips.hearstapps.com/hmg-prod/images/huda-lede-1642007636.jpg?crop=0.8894661644369398xw:1xh;center,top&resize=1200:*' alt='lipsticsCover'/>
         <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem" , padding:"40px"}}>
        {products?.filter((el)=>el?.categorie=="Lipsticks").map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}
        </div>
    </div>
  )
}

export default Lipstic