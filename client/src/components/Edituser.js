import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import Form from 'react-bootstrap/Form';
// import { edituser } from '../Redux/productSlice';
import { useDispatch, useSelector } from 'react-redux';
import { edituser } from '../Redux/userSlice';


function Edituser({el,ping,setping}) {
const dispatch=useDispatch();
    const [show, setShow] = useState(false);
const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const user = useSelector((state) => state.user?.user);
    console.log(user);
const [edited, setedited] = useState({
    
      name:user?.name,
      img:user?.img,
      email:user?.eamil,
    age:user?.age,
    category:user?.category,
    
   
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
        Edit user
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
        className="fixed inset-0 flex items-center justify-center bg-black/50">
          {/* Modal Content */}
          <div className="w-96 rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Edit user</h2>
            <Form>
                {/* name */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User name</Form.Label>
        <Form.Control  style={{width:"350px"}}
        type="text" placeholder={user?.name} onChange={(e)=>setedited({...edited, name:e.target.value})}/>
              
      </Form.Group>

    
    
           {/* img */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Img</Form.Label>
        <Form.Control type="text" placeholder={user?.img} onChange={(e)=>setedited({...edited, img:e.target.value})}/>
              
      </Form.Group>

         {/* email */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User email</Form.Label>
        <Form.Control type="text" placeholder={user?.eamil} onChange={(e)=>setedited({...edited, email:e.target.value})}/>
              
      </Form.Group>
  {/* age */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User age</Form.Label>
        <Form.Control type="text" placeholder={user?.age} onChange={(e)=>setedited({...edited, age:e.target.value})}/>
              
      </Form.Group>
          {/* categorie*/}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Category</Form.Label>
        <Form.Control type="text" placeholder={user?.category}  onChange={(e)=>setedited({...edited, category:e.target.value})}/>
              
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
           onClick={()=>{dispatch(edituser({id:user?._id, edited}));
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

export default Edituser
