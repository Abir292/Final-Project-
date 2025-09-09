import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Productcard from './Productcard';


function Product({ping,setping, text}) {


  const [categorie, setcategorie] = useState("all");
  const products=useSelector((state)=>state.product.productlist);
  console.log(products);
   
  return (

    
    <div className='ALLproducts'>
           
            <div className="filtre" style={{display:""}}>

        <button onClick={()=>setcategorie("all")} 
          className="btn-transparent"
          >All products</button>
 <br/>
  <br/>
              <button className="btn-transparent" onClick={()=>setcategorie("Foundation")}>Foundation</button>
              
               <br/>
                <br/>
               <button className="btn-transparent" onClick={()=>setcategorie("Concealers")}>Concealer</button>
               <br/>
                <br/>
               <button className="btn-transparent" onClick={()=>setcategorie("Mascara")}>Mascara</button>
                <br/>
                 <br/>
               <button className="btn-transparent" onClick={()=>setcategorie("Eye Palette")}>Eye Palette</button>
                <br/>
                 <br/>
               <button className="btn-transparent" onClick={()=>setcategorie("Lipsticks")}>Lipstic</button>
                <br/>
                 <br/>
               <button className="btn-transparent" onClick={()=>setcategorie("Highlighters")}>Highlighters</button>
               </div>
      
      
            
           
             
       
      <div style={{display:"flex", justifyContent:"space-around" , flexWrap:"wrap", gap:"1rem"}}>

          {categorie==="all"?products.filter((el)=>el.name.toLowerCase().includes(text.toLowerCase())).map((el)=> <Productcard  el={el} ping={ping} setping={setping}/>):
          products?.filter((el)=>el.categorie===categorie).map((el)=><Productcard  el={el} ping={ping} setping={setping}/>)}

    </div>
    </div>
  )
}

export default Product