import React from 'react'

import { useDispatch, useSelector } from 'react-redux';

import "./basket.css"
import { deletecommande } from '../Redux/commandeSlice';


function Basket({ping, setping}) {
  const user = useSelector((state) => state.user?.user);
    
     const commandes=useSelector((state)=>state.commande.commandelist);
  const dispatch=useDispatch();
   let fullname=user?.name +" "+user?.lastname;

  return (
    <div className='basket'>

    <div className="card">
  <div className="row">
    <div className="col-md-8 cart">
      <div className="title">
        <div className="row">
          <div className="col">
            <h4>
              <b>Shopping Cart</b>
            </h4>
          </div>
          {/* <div className="col align-self-center text-right text-muted">
            3 items
          </div> */}
        </div>
      </div>
   
     {commandes?.filter((el)=>el?.nameuser==fullname).map((el)=><div className="row">
        <div className="row main2 align-items-center" >
          <div className="col-2">
            <img className="img-fluid" src={el?.img} />
          </div>
          <div className="col">
          
            <div className="row" style={{fontSize:"10px"}}>{el?.productname}</div>
          </div>
          <div className="col" style={{fontSize:"10px"}}>
          
            <a href="#" className="border">
              {el?.qte}
            </a>
          
          </div>
              <div className="col" style={{fontSize:"10px"}}>
          
            <a href="#" className="border">
              {el?.total_price} DT
            </a>
          
          </div>
               <div className="col" style={{fontSize:"10px"}}>
          
            <a href="#" className="border">
              {el?.status}
            </a>
          
          </div>

    <div className="col">
           <a href="#" className="border">
          <button style={{border:"none" }}
          onClick={()=>{dispatch(deletecommande(el?._id));setping(!ping)}}>
              x
           </button>
          </a>
          </div>



      </div>
          
          
        </div>
      ) }
  
      <div className="back-to-shop">
        <a href="#">←</a>
        <span className="text-muted">Back to shop</span>
      </div>
    </div>
    {/* <div className="col-md-4 summary">
    
    </div> */}
  </div>
</div>
</div>
  )
}

export default Basket