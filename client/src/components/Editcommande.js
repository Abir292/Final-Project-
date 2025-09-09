import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import Form from 'react-bootstrap/Form';

import { useDispatch } from 'react-redux';
import { editcommande } from '../Redux/commandeSlice';


function Editcommande({el,ping,setping}) {
const dispatch=useDispatch();
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [isOpen, setIsOpen] = useState(false);

  const [edited, setedited] = useState({
    
      nameuser:el?.nameuser,
      productname:el?.productname,
      img:el?.img,
      qte:el?.qte,
      total_price:el?.total_price,
     
      status:el?.status,
    
   
  })
  return (
    <>
      <div className="flex h-screen items-center justify-center bg-gray-100">
      {/* Button to open modal */}
      <button
      style={{border:"none",backgroundColor:"transparent"}}
        onClick={() => setIsOpen(true)}
        className="rounded-2xl bg-blue-600 px-4 py-2 text-black shadow-md hover:bg-blue-700"
      >
        Edit order
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
        className="fixed inset-0 flex items-center justify-center bg-black/50 addmodall">
          {/* Modal Content */}
          <div className="w-96 rounded-2xl bg-white p-6 shadow-lg" style={{padding:"50px"}}>
            <h2 className="text-xl font-semibold mb-4">Edit orders</h2>
            <Form>
                {/* name */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User name</Form.Label>
        <Form.Control  style={{width:"350px"}}
        type="text" placeholder={el?.nameuser} onChange={(e)=>setedited({...edited, nameuser:e.target.value})}/>
              
      </Form.Group>

    
    
           {/* img */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Img</Form.Label>
        <Form.Control type="text" placeholder={el?.img} onChange={(e)=>setedited({...edited, img:e.target.value})}/>
              
      </Form.Group>

  {/* qte */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product qte </Form.Label>
        <Form.Control type="text" placeholder={el?.qte} onChange={(e)=>setedited({...edited, qte:e.target.value})}/>
              
      </Form.Group>
          {/* Total price*/}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Total price</Form.Label>
        <Form.Control type="text" placeholder={el?.total_price}  onChange={(e)=>setedited({...edited, total_price:e.target.value})}/>
              
      </Form.Group>
          {/* status */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Status</Form.Label>
        <Form.Control type="text" placeholder={el?.status} onChange={(e)=>setedited({...edited, status:e.target.value})}/>
              
      </Form.Group>
       </Form>

            <div className="flex justify-end gap-2">
              <button
            //   onClick={handleClose}
                onClick={() => setIsOpen(false)}
                className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
           onClick={()=>{dispatch(editcommande({id:el?._id, edited}));
            setping(!ping);
            handleClose();
           }}
                // onClick={() => {
                //   alert("Confirmed!");
                //   setIsOpen(false);
                // }}
                className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  )
}

export default Editcommande