import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../Redux/userSlice';


function Navbarr({settext}) {
    const user = useSelector((state) => state.user?.user);

    const navigate = useNavigate();
      const dispatch = useDispatch();
  return (
   <Navbar expand="lg" className="navii">
      <Container fluid>
        <Navbar.Brand href="#"style={{fontFamily:"cursive" , fontSize:"20px"}}>Cosmetica </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0 "
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link   href="#action1"><Link   to="/" style={{textDecoration:"none", color:"black", }}>Home</Link></Nav.Link>
            <Nav.Link href="#action1"><Link to="/product" style={{textDecoration:"none", color:"black"}}>Products</Link></Nav.Link>
            <Nav.Link href="#action1"><Link to="/about" style={{textDecoration:"none", color:"black"}}>About</Link></Nav.Link>
              <Nav.Link href="#action1"><Link to="/contact" style={{textDecoration:"none", color:"black"}}>Contact</Link></Nav.Link>
{          !user? <> <Nav.Link href="#action2"><Link to="/register" style={{textDecoration:"none", color:"black"}}>Register</Link></Nav.Link>
             <Nav.Link href="#action2"><Link to="/login" style={{textDecoration:"none", color:"black"}}></Link></Nav.Link></>:
             <>
             <Nav.Link href="#action2"><Link to="/profil" style={{textDecoration:"none", color:"black"}}>Profil</Link></Nav.Link>
       <Nav.Link href="#action2"><Link to="/basket" style={{textDecoration:"none", color:"black"}}>Basket</Link></Nav.Link>
       {user?.category=="admin"?   <Nav.Link href="#action2"><Link to="/Dashbord" style={{textDecoration:"none", color:"black"}}>Dashborad</Link></Nav.Link>:null}
       </>
}
          </Nav>
          <Form className="d-flex">
            <Form.Control
            style={{ fontSize:"15px", width:"400px"}}
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              onChange={(e)=>settext(e.target.value)}
            />
            <Button style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Search</Button>
          </Form>
        </Navbar.Collapse>

         <button 
         style={{backgroundColor:"transparent" , border:"none"}}
        onClick={() => {
          dispatch(logout());
          navigate("/login");
        }}
      >
       <img style={{width:"25px",height:"25px"}}
        src='https://cdn-icons-png.freepik.com/256/700/700310.png?semt=ais_white_label' alt='usericone'/>
      </button>
      </Container>
    </Navbar>
  )
}

export default Navbarr