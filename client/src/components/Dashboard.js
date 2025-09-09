import React, { useState } from "react";
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import Table from 'react-bootstrap/Table';
import Addproduct from "./Addproduct";
import Editproduct from "./Editproduct";
import { deleteproduct } from "../Redux/productSlice";
import { deleteuser, edituser } from "../Redux/userSlice";
import Edituser from "./Edituser";
import { deletecommande } from "../Redux/commandeSlice";
import Editcommande from "./Editcommande";



const Dashboard = ({el,ping,setping}) => {
  
    const user = useSelector((state) => state.user?.user);
const [edited, setedited] = useState({
    
      name:user?.name,
      img:user?.img,
      email:user?.eamil,
    age:user?.age,
    category:user?.category,
    
   
  })
  const dispatch=useDispatch()
const [text, settext] = useState("")
  const commandes=useSelector((state)=>state.commande.commandelist)
  console.log(commandes);

  const products=useSelector((state)=>state.product.productlist)
  console.log(products);

  const users=useSelector((state)=>state.user. userlist)
  console.log(users);
  const [category, setcategory] = useState("all")
  const [isOpen, setIsOpen] = useState(false);
  return (
    
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Cosmetica</h2>
        <nav className="menu">
          <a href="#" className="menu-item active" onClick={()=>setcategory("all")}>Dashboard</a>
      
          <a href="#" className="menu-item" onClick={()=>setcategory("products")}>Products</a>
          <a href="#" className="menu-item" onClick={()=>setcategory("users")}>Users</a>
          <a href="#" className="menu-item" onClick={()=>setcategory("orders")}>Orders</a>
        </nav>
      </aside>

      {/* Main Content */}
    { category=="all"? 
    <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <h1 className="title">Dashboard</h1>
          <div className="user-info">
            <span className="username">Admin</span>
            <img
              src="https://via.placeholder.com/40"
              alt="User"
              className="user-avatar"
            />
          </div>
        </header>

        {/* Stats Cards */}
        <section className="stats">
          <div className="card">

<img  style={{width:"1100px", height:"300px"}}
src="https://vivecosmetic.com/wp-content/uploads/2024/07/Top-10-Cosmetic-Companies-in-Kerala.jpeg"/>


            {/* <h3>Total Products</h3>
            <p>120</p> */}
          </div>
          {/* <div className="card">
            <h3>Total Orders</h3>
            <p>85</p>
          </div> */}
          {/* <div className="cardd">
            <h3>Revenue</h3>
            <p>$12,450</p>
          </div> */}
        </section>

        {/* Product Grid */}
        <section className="products">
          <h2>Popular Products</h2>
          <div className="product-grid">
            <div className="product-card">
              <img  style={{width:"60%"}}
              src="https://img-product.sephora.me/dw/image/v2/BKWK_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dw30c85e0b/images/hi-res/SKU/SKU_5718/721802_swatch.jpg?sw=1248&sh=1248&sm=fit&q=85" alt="Lipstick" />
              <h4>Matte Lipstick</h4>
              
            </div>
            <div className="product-card">
              <img style={{width:"60%"}}
              src="https://img-product.sephora.me/dw/image/v2/BKWK_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dwcaa3b4ad/images/hi-res/SKU/SKU_6532/787205_swatch.jpg?sw=1248&sh=1248&sm=fit&q=85" alt="Foundation" />
              <h4>Liquid Foundation</h4>
             
            </div>
            <div className="product-card">
              <img style={{width:"60%"}}
               src="https://img-product.sephora.me/dw/image/v2/BKWK_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dw3720a9ca/images/hi-res/SKU/SKU_6186/733549_swatch.jpg?sw=1248&sh=1248&sm=fit&q=85" alt="Eyeliner" />
              <h4>Face Illuminating Powder</h4>
              
            </div>
          </div>
        </section>
      </main>:

      // product dashbord
      category=="products"?
      
       <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <h1 className="title">List of products</h1>
<Addproduct ping={ping} setping={setping} />
          <div className="user-info">
            <span className="username">Admin</span>
            <img
              src="https://via.placeholder.com/40"
              alt="User"
              className="user-avatar"
            />

          </div>
         
        </header>

    
        <section className="stats">
    
    <Table striped bordered hover>
      <thead>
        <tr>
          <th> Product name</th>
          <th> Product image</th>
            <th>Price</th>
          <th>Category</th>
          <th>Description</th>
          <th>Delete </th>
            <th>Edit </th>
        </tr>
      </thead>
      <tbody>
      {products?.filter((el)=>el?.name.toLowerCase().includes(text.toLocaleLowerCase())).map((el)=><tr><td>{el?.name}</td><td><img style={{width:"20%"}} src={el?.img}/></td><td>{el?.price}</td><td>{el?.categorie}</td><td>{el?.description}</td><td><button style={{border:"none",backgroundColor:"transparent"}} onClick={()=>{dispatch(deleteproduct(el?._id));
          setping(!ping)

        }}>X</button></td><td><Editproduct el={el} ping={ping} setping={setping} /></td></tr>)}
      </tbody>
    
    </Table>
        </section>

     
      </main>
      
      
      :
        category=="users"?
      // users dashbord
      
         <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <h1 className="title">List of users</h1>
          <div className="user-info">
            <span className="username">Admin</span>
            <img
              src="https://via.placeholder.com/40"
              alt="User"
              className="user-avatar"
            />
          </div>
        </header>

        {/* Stats Cards */}
        <section className="stats">

            <Table striped bordered hover>
      <thead>
        <tr>
          <th>User name </th>
           <th>User email</th>
           <th> User age </th>
           <th> User category </th>
          
          <th>Delete user</th>
            <th>Edit user</th>
        </tr>
      </thead>
      <tbody>
      {users?.filter((el)=>el?.name.toLowerCase().includes(text.toLocaleLowerCase())).map((el)=><tr><td>{el?.name}{el?.lastname}</td><td>{el?.email}</td><td>{el?.age}</td>
      <td>
      {el?.category}
        
        </td>
        
        <td><button style={{border:"none",backgroundColor:"transparent"}} onClick={()=>{dispatch(deleteuser(el?._id));
          setping(!ping)

        }}>X</button></td><td><select onChange={(e)=>setedited({...edited, category:e.target.value})}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
        </select><button onClick={()=>{dispatch(edituser({id:el?._id, edited}));setping(!ping)}}   style={{border:"none",backgroundColor:"transparent"}}>edit</button></td></tr>)}
      </tbody>
    
    </Table>
    
        </section>

   
      </main>
      
      
      
      :
      
      category=="orders"?
 // orders dashbord
      
         <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <h1 className="title">List of orders</h1>
          <input  type="text" onChange={(e)=>settext(e.target.value)}/>
          <div className="user-info">
            <span className="username">Admin</span>
            <img
              src="https://via.placeholder.com/40"
              alt="User"
              className="user-avatar"
            />
          </div>

        </header>

        {/* Stats Cards */}
        <section className="stats">
     <Table striped bordered hover>
      <thead>
        <tr>
          <th> Name user</th>
           <th>Name product</th>
           <th > Product img</th>
            <th>Price</th>
          <th>Date</th>
          <th>Status</th>
          <th>Delete</th>
            <th>Edit</th>
        </tr>
      </thead>
      <tbody>
      {commandes?.filter((el)=>el?.nameuser.toLowerCase().includes(text.toLocaleLowerCase())).map((el)=><tr><td>{el?.nameuser}</td><td>{el?.productname}</td><td><img style={{width:"20%"}} src={el?.img}/></td><td>{el?.total_price}</td><td>{el?.date}</td><td>{el?.status}</td><td><button style={{border:"none",backgroundColor:"transparent"}} onClick={()=>{dispatch(deletecommande(el?._id));
          setping(!ping)

        }}>X</button></td><td><Editcommande el={el} ping={ping} setping={setping}/></td></tr>)}
      </tbody>
    
    </Table>


        </section>

   
      </main>
      
      :null}
    </div>
  );
};

export default Dashboard;
