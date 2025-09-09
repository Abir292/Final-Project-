import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Profil from "./components/Profil";
import Register from "./components/Register";
import { getuser, userCurrent } from "./Redux/userSlice";
import PrivateRoute from "./Routes/PrivateRouter";
import Login from "./components/Login";
import Home from "./components/Home";
import Navbarr from "./components/Navbarr";
import 'bootstrap/dist/css/bootstrap.min.css';
import Product from "./components/Product";
import About from "./components/About";
import { getproduct } from "./Redux/productSlice";
import DescriptionProduct from "./components/DescriptionProduct";

import Foundation from "./components/CategoryProducts/Foundation";
import Concealer from "./components/CategoryProducts/Concealer";
import Mascara from "./components/CategoryProducts/Mascara";
import Eyepalette from "./components/CategoryProducts/Eyepalette";
import Lipstic from "./components/CategoryProducts/Lipstic";
import Highlighters from "./components/CategoryProducts/Highlighters";
import { getcommande } from "./Redux/commandeSlice";
import Basket from "./components/Basket";
import Navi from "./components/Navi";
import Footeer from "./components/Footeer";
import Dashboard from "./components/Dashboard";
import Contact from "./components/Contact";




function App() {


  const isAuth = localStorage.getItem("token");
    const [ping, setping] = useState(false)
    const [text, settext] = useState("")
  const dispatch = useDispatch();
  useEffect(() => {
        dispatch(userCurrent());
   dispatch(getproduct())
   dispatch(getcommande())
   dispatch(getuser());
  }, [ping])



  return (
    <div className="App">
      <Navi />
<Navbarr settext={settext}/>

      <Routes>

         <Route path="/" element={<Home />} />
          <Route path="/Product" element={<Product ping={ping} setping={setping} text={text}/>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
       <Route path="/profil" element={<Profil  ping={ping} setping={setping}/>} />
        <Route path="/basket" element={<Basket ping={ping} setping={setping}  />} />
         <Route path="/foundation" element={<Foundation  ping={ping} setping={setping}/>} />
                  <Route path="/concealer" element={<Concealer  ping={ping} setping={setping}/>} />
             <Route path="/Mascara" element={<Mascara  ping={ping} setping={setping}/>} />
       <Route path="/EyePalette" element={<Eyepalette  ping={ping} setping={setping}/>} />
        <Route path="/Lipsticks" element={<Lipstic  ping={ping} setping={setping}/>} />
        <Route path="/Highlighters" element={<Highlighters  ping={ping} setping={setping}/>} />

        <Route path="/descriptionProdut/:id" element={ <DescriptionProduct ping={ping} setping={setping} /> } />
       
       <Route path="/Dashbord" element={ <Dashboard  ping={ping} setping={setping}/> } />
       
       
      </Routes>
     
      <Footeer />
    </div>
  );
}

export default App;
