import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import { useDispatch } from 'react-redux';
import { deleteproduct } from '../Redux/productSlice';
import { Link } from 'react-router-dom';


function Productcard({el,ping,setping}) {
  const dispatch=useDispatch()
  return (
    <Link to={`/descriptionProdut/${el._id}`}  style={{textDecoration:'none' , color:'white'}}> 
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el?.img}  alt='product image'/>
      <Card.Body>
        <Card.Title>{el?.name}</Card.Title>
        <Card.Text>
         {el?.description}
        </Card.Text>
        <Card.Text>
         {el?.price}
        </Card.Text>
        <Button   variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}
       
 
        >Add to Basket</Button>
<br/>
<br/>

      </Card.Body>
    </Card>
    </Link>
  )
}

export default Productcard