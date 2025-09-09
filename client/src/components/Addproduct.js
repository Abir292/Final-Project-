import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import Form from 'react-bootstrap/Form';
import { addproduct } from '../Redux/productSlice';
import { useDispatch } from 'react-redux';


function Addproduct({ping,setping}) {
const dispatch=useDispatch();
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
const [isOpen, setIsOpen] = useState(false);
  const [nweproduct, setnweproduct] = useState({
    
      name:"",
     
    price:"",
     img:"",
    categorie:"",
    description:"",
   
  })
  return (
    <>
     <div 
     className="flex h-screen items-center justify-center bg-gray-100  " >
      {/* Button to open modal */}
      <button style={{backgroundColor:"transparent", border:"2px solid black" , width:"150px"}}
        onClick={() => setIsOpen(true)}
        className="rounded-2xl bg-blue-600 px-4 py-2 text-black shadow-md hover:bg-blue-700"
      >
        Add product
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
        className="fixed inset-0 flex items-center justify-center bg-black/60 addmodall">
          {/* Modal Content */}
          <div className="w-96 rounded-2xl bg-white p-6 shadow-lg" style={{padding:"50px"}}>
            <h2 className="text-xl font-semibold mb-4">Add a new product</h2>
            <Form>
                {/* name */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product name</Form.Label>
        <Form.Control  style={{width:"350px"}}
        type="text" placeholder="Enter name product" onChange={(e)=>setnweproduct({...nweproduct, name:e.target.value})}/>
              
      </Form.Group>

      {/* price */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Price</Form.Label>
        <Form.Control type="text" placeholder="Enter price product" onChange={(e)=>setnweproduct({...nweproduct, price:e.target.value})}/>
              
      </Form.Group>
    
           {/* img */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Img</Form.Label>
        <Form.Control type="text" placeholder="Enter img product" onChange={(e)=>setnweproduct({...nweproduct, img:e.target.value})}/>
              
      </Form.Group>

          {/* categorie*/}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Category</Form.Label>
        <Form.Control type="text" placeholder="Enter category product" onChange={(e)=>setnweproduct({...nweproduct, categorie:e.target.value})}/>
              
      </Form.Group>
          {/* description */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Description</Form.Label>
        <Form.Control type="text" placeholder="Enter description product" onChange={(e)=>setnweproduct({...nweproduct, description:e.target.value})}/>
              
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
               onClick={()=>{dispatch(addproduct(nweproduct));
            setping(!ping);
            handleClose();
           }}
                // onClick={() => {
                //   alert("Confirmed!");
                //   setIsOpen(false);
                // }}
                className="rounded-xl bg-blue-600 px-4 py-2 text-black hover:bg-blue-700"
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

export default Addproduct